// Drives the 3D character from a clip's timing tables (shared by every v2 clip).
// const pose = animateCharacter(me, { poseKeys, placeKeys, quiet, talk: [start, end], end, blinks, waves, bounce, nods, hostProp });
// pose(t) sets every joint for time t; the clip then calls renderer.render(). Deterministic: springs are
// simulated once at load from t = 0, so any seek lands on the same frame.

// [yaw, headX, headY, headZ, rSx, rSz, rEx, rEz, lSx, lSz, lEx, lEz] (R = viewer's left arm)
export const POSES = {
  idle:      [0, 0, 0, 0, 0, -0.25, -0.2, 0, 0, 0.25, -0.2, 0],
  wave:      [0, -0.04, 0.08, -0.05, 0, -0.25, -0.2, 0, -0.3, 2.75, 0, -0.15],
  // hand to the temple, outside the body's outline: the arm is too short to reach the chin in front of the pill body
  think:     [0.1, -0.06, 0.15, 0.1, 0, -2.0, 0, -1.5, 0, 0.25, -0.2, 0],
  pointUp:   [0.25, -0.12, 0.3, 0, 0, -0.25, -0.2, 0, -0.2, 2.35, 0, 0.2],
  pointIn:   [0.3, 0, 0.35, 0, 0, -0.25, -0.2, 0, -0.25, 1.55, 0, 0],
  pointLeft: [-0.3, 0, -0.35, 0, -0.25, -1.55, 0, 0, 0, 0.25, -0.2, 0],
  thumb:     [0, 0.03, 0, 0, -1.3, -0.1, -1.0, 0, 0, 0.25, -0.2, 0],
  shock:     [0, -0.08, 0, 0, 0, -2.3, 0, -0.9, 0, 2.3, 0, 0.9],
  // host with a handheld mic: arm forward so the hand sits in front of the shoulder, outside the body outline (setProp("mic", true))
  micTalk:   [0.05, 0.04, 0.1, 0, -0.5, -0.45, -0.9, 0, -1.3, 0.3, -0.9, 0.3],
  // seated at the mic desk: both forearms forward so the hands rest on the tabletop, head leaning to the mic
  deskTalk:  [0, 0.06, 0.12, 0.04, -0.9, -0.2, -0.6, 0, -0.9, 0.2, -0.6, 0],
};

const ease = (x) => x * x * (3 - 2 * x);
const clamp01 = (x) => Math.min(Math.max(x, 0), 1);
// 0→1→0 envelope over [a, b] with soft edges
export const windowed = (t, a, b, f = 0.35) => Math.min(ease(clamp01((t - a) / f)), ease(clamp01((b - t) / f)));
const track = (keys, t) => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const [t0, a] = keys[i], [t1, b] = keys[i + 1];
  const k = ease(clamp01((t - t0) / (t1 - t0)));
  return a.map((v, j) => v + (b[j] - v) * k);
};

/**
 * poseKeys: [[t, "poseName" | number[]], ...]   placeKeys: [[t, [screenX, feetY, pxPerUnit]], ...]
 * quiet: voice pauses [[a, b], ...] (ffmpeg silencedetect) · talk: [first word, last word] in seconds
 * waves / bounce / nods: [[a, b], ...] windows for the left-arm wave, a happy hop and quick nods
 * grinFrom: time after which the mouth stays in a big grin
 * hostProp: the pointer follows the left arm: it grows in as the arm points out (pointUp / pointIn) and shrinks
 *   away when the hand comes back in (deskTalk, idle). Do not setProp("pointer") yourself.
 */
export function animateCharacter(me, { poseKeys, placeKeys, quiet = [], talk = [0, 0], end, blinks = [], waves = [], bounce = [], nods = [], grinFrom = Infinity, hostProp = false }) {
  const keys = poseKeys.map(([t, p]) => [t, typeof p === "string" ? POSES[p] : p]);

  // springs: every channel chases its eased target, so moves overshoot a touch and settle;
  // elbows use a softer spring than shoulders so forearms trail behind
  const RATE = 240;
  const W = [9, 10, 10, 10, 13, 13, 9.5, 9.5, 13, 13, 9.5, 9.5, 7, 7, 7]; // stiffness per channel (rad/s)
  const ZETA = 0.72;
  const targetAt = (t) => [...track(keys, t), ...track(placeKeys, t)];
  const table = [];
  let x = targetAt(0), v = x.map(() => 0);
  for (let i = 0; i <= end * RATE; i++) {
    const goal = targetAt(i / RATE), dt = 1 / RATE;
    v = v.map((vi, j) => vi + (W[j] * W[j] * (goal[j] - x[j]) - 2 * ZETA * W[j] * vi) * dt);
    x = x.map((xi, j) => xi + v[j] * dt);
    table.push(x);
  }
  const sampled = (t) => {
    const f = clamp01(t / end) * end * RATE, i = Math.min(Math.floor(f), table.length - 2), k = f - i;
    return table[i].map((a, j) => a + (table[i + 1][j] - a) * k);
  };
  // talk envelope: fades in/out over 80 ms at every pause edge instead of snapping
  const talkEnv = (t) => {
    if (t < talk[0] || t > talk[1]) return 0;
    let d = Math.min(t - talk[0], talk[1] - t);
    for (const [a, b] of quiet) { if (t > a && t < b) return 0; d = Math.min(d, Math.abs(t - a), Math.abs(t - b)); }
    return ease(clamp01(d / 0.08));
  };
  const any = (list, t, f) => Math.max(0, ...list.map(([a, b]) => windowed(t, a, b, f)));
  const grinBase = me.grin.scale.clone();

  return (t) => {
    const [yaw, hx, hy, hz, rSx, rSz, rEx, rEz, lSx, lSz, lEx, lEz, px, feet, s] = sampled(t);
    me.root.position.set(px, -feet, 0);
    me.root.scale.setScalar(s);

    // idle life: breathing, a slow weight shift, a little head drift; nods ride on speech
    const tk = talkEnv(t);
    const breath = Math.sin(t * Math.PI * 2 * 0.32);
    me.body.rotation.set(0, yaw, Math.sin(t * Math.PI * 2 * 0.17) * 0.018);
    me.body.scale.set(1 - breath * 0.006, 1 + breath * 0.012, 1 - breath * 0.006);
    me.body.position.y = Math.abs(Math.sin(t * 3.4)) * 0.06 * any(bounce, t);
    me.head.rotation.set(
      hx + Math.sin(t * Math.PI * 2 * 2.1) * 0.022 * tk + Math.sin(t * 9) * 0.06 * any(nods, t, 0.2),
      hy + Math.sin(t * Math.PI * 2 * 0.21) * 0.03,
      hz + Math.sin(t * Math.PI * 2 * 0.13 + 1) * 0.025
    );

    const wave = any(waves, t);
    me.armR.shoulder.rotation.set(rSx, 0, rSz);
    me.armR.elbow.rotation.set(rEx, 0, rEz);
    me.armL.shoulder.rotation.set(lSx, 0, lSz + Math.sin(t * 12 - 0.6) * 0.07 * wave);
    me.armL.elbow.rotation.set(lEx, 0, lEz + Math.sin(t * 12) * 0.4 * wave);

    // blink: a quick ease down and back over ~180 ms
    const lid = Math.max(0, ...blinks.map((b) => 1 - Math.abs(t - b) / 0.09));
    me.eyes.scale.y = 1 - 0.85 * ease(lid);

    // mouth opens with the voice: smooth jaw amplitude, smile back during pauses
    const jaw = tk * (0.55 + 0.45 * Math.sin(t * Math.PI * 2 * 5.2));
    const grin = t > grinFrom;
    me.grin.visible = tk > 0.03 || grin;
    me.smile.visible = !me.grin.visible;
    me.grin.scale.set(grinBase.x, grinBase.y * (grin ? 1 : 0.2 + 0.8 * jaw), grinBase.z);

    if (hostProp) {
      const k = ease(clamp01((lSz - 0.8) / 0.6)); // arm out → pointer at full size, arm in → gone
      me.props.pointer.visible = k > 0.02;
      me.props.pointer.scale.setScalar(Math.max(k, 0.02));
    }
  };
}
