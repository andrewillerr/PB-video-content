// The channel's chunky 3D self-portrait, shared by every v2 clip (clips import it as ./shared/character/character.js).
// buildCharacter(THREE, outfit) → { root, body, head, eyes, smile, grin, armR, armL, props, setOutfit, setProp, setSeated }; feet at y = 0, about 3.9 units tall.
// Outfits (OUTFITS below) only recolour shared materials and toggle extras, so switching mid-shot is free.
export function buildCharacter(THREE, outfit = "uniform") {
  const root = new THREE.Group();
  // --- toon look: 3-step shading + inverted-hull outline to match the channel's line art
  const ramp = new THREE.DataTexture(new Uint8Array([110, 110, 110, 255, 190, 190, 190, 255, 255, 255, 255, 255]), 3, 1);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  const toon = (color) => new THREE.MeshToonMaterial({ color, gradientMap: ramp });
  const outlineMat = (t) => new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { t: { value: t } },
    vertexShader: "uniform float t; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * t, 1.0); }",
    fragmentShader: "void main() { gl_FragColor = vec4(0.07, 0.07, 0.07, 1.0); }",
  });
  const part = (geo, color, { line = 0.022, at = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0], parent } = {}) => {
    const m = new THREE.Mesh(geo, color.isMaterial ? color : toon(color));
    if (line) m.add(new THREE.Mesh(geo, outlineMat(line)));
    m.position.set(...at); m.scale.set(...scale); m.rotation.set(...rot);
    (parent || root).add(m);
    return m;
  };
  const joint = (parent, at) => { const g = new THREE.Group(); g.position.set(...at); parent.add(g); return g; };

  const SKIN = "#f2d3bd", HAIR = "#1d1712", HAIR2 = "#2e241d", BUZZ = "#3b302b", SHIRT = "#ffffff", PANTS = "#2b2e37", TIE = "#1f4d36", SHOE = "#222222", PACK = "#34466b", FRAME = "#151515";

  // --- one chunky capsule: head and body in a single pill (bottom 0.45, top 3.65)
  const B = 0.9, MID = 2.05, TOP = MID + 0.7, LOW = MID - 0.7;
  const body = joint(root, [0, 0, 0]);
  // one material per clothing role; setOutfit recolours these
  const M = Object.fromEntries(["torso", "sleeve", "forearm", "cuff", "collar", "tie", "pants", "leg", "hem"].map((k) => [k, toon("#ffffff")]));
  // outfit-only pieces, shown per outfit
  const X = Object.fromEntries(["tie", "belt", "collar", "buttons", "suit", "patch", "hood", "pack", "overalls"].map((k) => [k, joint(body, [0, 0, 0])]));
  // legs with rolled cuffs, two-tone sneakers (dark upper, white sole, laces); each foot is its own group so
  // setSeated() can drop the feet and stretch the shins down to the chair base
  const legs = [];
  for (const x of [-0.33, 0.33]) {
    const shin = part(new THREE.CylinderGeometry(0.2, 0.18, 0.5, 20), M.leg, { at: [x, 0.5, 0], parent: body });
    const foot = joint(body, [x, 0, 0]);
    part(new THREE.CylinderGeometry(0.205, 0.205, 0.08, 20), M.hem, { at: [0, 0.29, 0], line: 0.014, parent: foot });
    part(new THREE.SphereGeometry(0.22, 24, 16), SHOE, { at: [0, 0.17, 0.08], scale: [1, 0.62, 1.45], parent: foot });
    part(new THREE.CylinderGeometry(0.235, 0.235, 0.07, 24), "#f4f4f4", { at: [0, 0.05, 0.08], scale: [1, 1, 1.45], line: 0.014, parent: foot });
    part(new THREE.BoxGeometry(0.16, 0.02, 0.02), "#f4f4f4", { at: [0, 0.25, 0.27], rot: [-0.6, 0, 0], line: 0, parent: foot });
    part(new THREE.BoxGeometry(0.14, 0.02, 0.02), "#f4f4f4", { at: [0, 0.22, 0.32], rot: [-0.6, 0, 0], line: 0, parent: foot });
    legs.push({ shin, foot });
  }
  // seated: feet go down by drop (units), shins stretch from under the seat to the hem; 0 = standing
  const setSeated = (drop = 0) => {
    for (const { shin, foot } of legs) {
      foot.position.y = -drop;
      shin.scale.y = (0.5 + drop) / 0.5;
      shin.position.y = 0.5 - drop / 2;
    }
  };
  part(new THREE.CapsuleGeometry(B, 1.4, 12, 40), SKIN, { at: [0, MID, 0], line: 0.026, parent: body });
  // pants on the bottom dome, shirt around the middle, belt between
  part(new THREE.SphereGeometry(B + 0.02, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.pants, { at: [0, LOW, 0], parent: body });
  part(new THREE.CylinderGeometry(B + 0.025, B + 0.025, 0.5, 40, 1, true), M.torso, { at: [0, LOW + 0.25, 0], line: 0, parent: body });
  part(new THREE.TorusGeometry(B + 0.02, 0.05, 8, 48), "#1f2128", { at: [0, LOW, 0], rot: [Math.PI / 2, 0, 0], line: 0, parent: X.belt });
  part(new THREE.BoxGeometry(0.2, 0.13, 0.05), "#b9bcc2", { at: [0, LOW, B + 0.05], line: 0.012, parent: X.belt });
  part(new THREE.BoxGeometry(0.11, 0.05, 0.02), "#7d8088", { at: [0, LOW, B + 0.08], line: 0, parent: X.belt });
  // fly seam and back pockets so the bottom reads as trousers, not a ball
  part(new THREE.BoxGeometry(0.012, 0.24, 0.012), "#000000", { at: [0.06, LOW - 0.17, 0.915], rot: [0.19, 0, 0], line: 0, parent: body });
  for (const s of [-1, 1]) part(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45), "#25252b", { at: [0.38 * s, LOW - 0.28, -0.74], scale: [0.18, 0.2, 0.06], rot: [0.5, 0.45 * s, 0], line: 0.01, parent: body });
  part(new THREE.TorusGeometry(B + 0.025, 0.012, 6, 48), "#111111", { at: [0, LOW + 0.5, 0], rot: [Math.PI / 2, 0, 0], line: 0, parent: body });
  // collar and tie on the flat-ish front
  const FZ = B + 0.03;
  part(new THREE.BoxGeometry(0.24, 0.1, 0.05), M.collar, { at: [-0.13, LOW + 0.51, FZ - 0.02], rot: [0.2, -0.15, -0.5], line: 0.012, parent: X.collar });
  part(new THREE.BoxGeometry(0.24, 0.1, 0.05), M.collar, { at: [0.13, LOW + 0.51, FZ - 0.02], rot: [0.2, 0.15, 0.5], line: 0.012, parent: X.collar });
  part(new THREE.BoxGeometry(0.12, 0.1, 0.06), M.tie, { at: [0, LOW + 0.45, FZ + 0.01], line: 0.012, parent: X.tie });
  const tieShape = new THREE.Shape([[-0.045, 0], [0.045, 0], [0.08, -0.34], [0, -0.42], [-0.08, -0.34]].map(([x, y]) => new THREE.Vector2(x, y)));
  part(new THREE.ExtrudeGeometry(tieShape, { depth: 0.03, bevelEnabled: false }), M.tie, { at: [0, LOW + 0.41, FZ - 0.01], line: 0.012, parent: X.tie });

  // suit: white shirt V under the jacket, lapels, one jacket button
  const vee = new THREE.Shape([[-0.19, 0], [0.19, 0], [0, -0.42]].map(([x, y]) => new THREE.Vector2(x, y)));
  part(new THREE.ExtrudeGeometry(vee, { depth: 0.01, bevelEnabled: false }), "#ffffff", { at: [0, LOW + 0.5, FZ - 0.025], line: 0, parent: X.suit });
  for (const s of [-1, 1]) part(new THREE.BoxGeometry(0.08, 0.46, 0.03), "#2c303b", { at: [0.13 * s, LOW + 0.3, FZ], rot: [0, 0, -0.42 * s], line: 0.01, parent: X.suit });
  part(new THREE.SphereGeometry(0.03, 10, 8), "#111111", { at: [0, LOW + 0.06, FZ + 0.005], line: 0, parent: X.suit });
  // button-up shirts: a placket of small buttons
  for (let i = 0; i < 4; i++) part(new THREE.SphereGeometry(0.024, 10, 8), "#f4f4f4", { at: [0, LOW + 0.42 - i * 0.12, FZ - 0.008], line: 0, parent: X.buttons });
  // workshop shirt: round crest on the left chest, pocket on the right
  const onFront = (x) => Math.asin(x / B);
  part(new THREE.CylinderGeometry(0.075, 0.075, 0.015, 20), "#f4f4f4", { at: [0.36, LOW + 0.3, Math.sqrt(B * B - 0.36 ** 2) + 0.03], rot: [Math.PI / 2, 0, onFront(0.36)], line: 0.008, parent: X.patch });
  part(new THREE.TorusGeometry(0.06, 0.012, 6, 20), "#3f7f4f", { at: [0.36, LOW + 0.3, Math.sqrt(B * B - 0.36 ** 2) + 0.04], rot: [0, onFront(0.36), 0], line: 0, parent: X.patch });
  part(new THREE.BoxGeometry(0.22, 0.2, 0.015), "#53614f", { at: [-0.36, LOW + 0.26, Math.sqrt(B * B - 0.36 ** 2) + 0.03], rot: [0, -onFront(0.36), 0], line: 0.008, parent: X.patch });
  // hoodie: drawstrings and front pocket (the hood itself sits on the head, see below)
  for (const s of [-1, 1]) part(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 6), "#e8e8e8", { at: [0.12 * s, LOW + 0.38, FZ], line: 0, parent: X.hood });
  part(new THREE.BoxGeometry(0.56, 0.16, 0.02), M.torso, { at: [0, LOW + 0.1, FZ - 0.005], line: 0.01, parent: X.hood });

  // --- backpack on the back, straps over the shoulders onto the shirt front
  const rounded = (w, h, r) => {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const slab = (w, h, r, d, bevel) => new THREE.ExtrudeGeometry(rounded(w, h, r), { depth: d, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 10 });
  const PACK2 = "#4a5f8e", ZIP = "#1c2233";
  const pack = joint(X.pack, [0, MID - 0.12, -B + 0.05]);
  // extruded along +z, so the pack is flipped to grow backwards off the body
  part(slab(0.98, 1.12, 0.3, 0.34, 0.08), PACK, { at: [0, 0, 0], rot: [0, Math.PI, 0], line: 0.02, parent: pack });
  part(slab(0.7, 0.42, 0.16, 0.12, 0.05), PACK2, { at: [0, -0.24, -0.42], rot: [0, Math.PI, 0], line: 0.016, parent: pack });
  part(new THREE.TorusGeometry(0.4, 0.012, 6, 40, Math.PI), ZIP, { at: [0, 0.06, -0.44], rot: [0, Math.PI, 0], scale: [1, 1.05, 1], line: 0, parent: pack });
  part(new THREE.BoxGeometry(0.5, 0.012, 0.012), ZIP, { at: [0, -0.1, -0.6], line: 0, parent: pack });
  part(new THREE.BoxGeometry(0.05, 0.1, 0.02), "#c9ccd2", { at: [0.18, -0.15, -0.61], line: 0.008, parent: pack });
  part(new THREE.BoxGeometry(0.05, 0.1, 0.02), "#c9ccd2", { at: [0.3, 0.38, -0.47], rot: [0, 0, -0.9], line: 0.008, parent: pack });
  part(new THREE.TorusGeometry(0.14, 0.035, 8, 20, Math.PI), ZIP, { at: [0, 0.6, -0.22], line: 0.012, parent: pack });
  for (const s of [-1, 1]) part(slab(0.16, 0.42, 0.07, 0.14, 0.04), PACK2, { at: [0.55 * s, -0.22, -0.1], rot: [0, Math.PI / 2 * s, 0], line: 0.014, parent: pack });
  // shoulder straps: tubes that run up the back, over the shoulder and down the shirt front
  const onBody = (deg, y, r = B + 0.06) => new THREE.Vector3(r * Math.sin((deg * Math.PI) / 180), y, r * Math.cos((deg * Math.PI) / 180));
  for (const s of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([onBody(150 * s, MID - 0.5), onBody(118 * s, MID - 0.12), onBody(88 * s, MID - 0.06, B + 0.16), onBody(60 * s, MID - 0.22), onBody(36 * s, MID - 0.48), onBody(30 * s, LOW + 0.08)]);
    part(new THREE.TubeGeometry(curve, 40, 0.05, 8, false), PACK, { line: 0.012, parent: X.pack });
    const p = curve.getPoint(0.82);
    part(new THREE.BoxGeometry(0.13, 0.07, 0.04), "#c9ccd2", { at: [p.x, p.y, p.z + 0.03], rot: [0, (30 * s * Math.PI) / 180, 0], line: 0.01, parent: X.pack });
  }

  // overalls: bib on the chest, straps over the shoulders crossing to the back, metal buttons, bib pocket
  const OV = toon("#b08a5a"), OV2 = "#9a7647";
  part(slab(0.62, 0.52, 0.08, 0.02, 0.02), OV, { at: [0, LOW + 0.2, FZ - 0.045], line: 0.014, parent: X.overalls });
  part(slab(0.26, 0.18, 0.04, 0.01, 0.01), OV2, { at: [0, LOW + 0.22, FZ - 0.005], line: 0.01, parent: X.overalls });
  for (const s of [-1, 1]) {
    const strap = new THREE.CatmullRomCurve3([new THREE.Vector3(0.26 * s, LOW + 0.44, FZ - 0.02), onBody(42 * s, LOW + 0.6), onBody(80 * s, MID - 0.06, B + 0.08), onBody(130 * s, MID - 0.2), onBody(170 * s, LOW + 0.05)]);
    part(new THREE.TubeGeometry(strap, 40, 0.045, 8, false), OV, { scale: [1, 1, 1], line: 0.012, parent: X.overalls });
    part(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 14), "#c9ccd2", { at: [0.26 * s, LOW + 0.42, FZ + 0.005], rot: [Math.PI / 2, 0, 0], line: 0.008, parent: X.overalls });
  }

  // --- short arms: shoulder → elbow → hand (R = character's right, viewer's left)
  const cuffs = [];
  const arm = (side) => {
    // a puffy shoulder, tapered sleeve with a round elbow so bends stay seamless, cuff, mitten hand
    const shoulder = joint(body, [(B - 0.02) * side, LOW + 0.4, 0]);
    part(new THREE.SphereGeometry(0.19, 20, 16), M.sleeve, { parent: shoulder });
    part(new THREE.CylinderGeometry(0.17, 0.15, 0.36, 18), M.sleeve, { at: [0, -0.2, 0], parent: shoulder });
    const elbow = joint(shoulder, [0, -0.38, 0]);
    part(new THREE.SphereGeometry(0.152, 18, 14), M.forearm, { parent: elbow });
    part(new THREE.CylinderGeometry(0.15, 0.14, 0.26, 18), M.forearm, { at: [0, -0.13, 0], parent: elbow });
    part(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 18), M.cuff, { at: [0, -0.27, 0], line: 0.014, parent: elbow });
    cuffs.push(elbow.children.at(-1));
    const hand = joint(elbow, [0, -0.4, 0]);
    part(new THREE.SphereGeometry(0.15, 20, 16), SKIN, { scale: [0.95, 1, 0.8], parent: hand });
    part(new THREE.CapsuleGeometry(0.052, 0.1, 4, 10), SKIN, { at: [-0.12 * side, 0.06, 0.05], rot: [0, 0, 0.55 * side], line: 0.012, parent: hand });
    for (const k of [-1, 0, 1]) part(new THREE.SphereGeometry(0.05, 10, 8), SKIN, { at: [0.06 * k, -0.11, 0.07], line: 0.008, parent: hand });
    return { shoulder, elbow, hand };
  };
  const armR = arm(-1), armL = arm(1);
  // props held in the left hand, toggled with setProp(name, on)
  const props = { pointer: joint(armL.hand, [0, 0, 0]) };
  part(new THREE.CylinderGeometry(0.03, 0.04, 1.1, 10), "#b07a45", { at: [0, -0.58, 0.04], line: 0.012, parent: props.pointer });
  part(new THREE.SphereGeometry(0.06, 12, 10), "#e2483d", { at: [0, -1.14, 0.04], line: 0.012, parent: props.pointer });
  props.pointer.visible = false;
  // handheld mic: the handle runs through the fist and the grille sticks out past the fingers (hand-local -y)
  props.mic = joint(armL.hand, [0, 0, 0.04]);
  props.mic.rotation.z = -0.9; // tuned for the micTalk pose: grille leans in toward the mouth
  part(new THREE.CylinderGeometry(0.06, 0.045, 0.5, 14), "#2b2d33", { at: [0, -0.12, 0], line: 0.012, parent: props.mic });
  part(new THREE.CylinderGeometry(0.075, 0.07, 0.07, 16), "#9aa0aa", { at: [0, -0.39, 0], line: 0.01, parent: props.mic });
  part(new THREE.SphereGeometry(0.13, 18, 14), "#4b4f58", { at: [0, -0.5, 0], line: 0.014, parent: props.mic });
  part(new THREE.TorusGeometry(0.13, 0.012, 6, 24), "#9aa0aa", { at: [0, -0.5, 0], rot: [Math.PI / 2, 0, 0], line: 0, parent: props.mic });
  props.mic.visible = false;
  const setProp = (name, on) => { props[name].visible = on; };

  // --- face: the top of the pill works as the head
  const head = joint(body, [0, TOP - 0.35, 0]);
  const H = (y) => (y > 0.35 ? Math.sqrt(B * B - (y - 0.35) ** 2) : B); // front depth at height y (head-local); dome starts at 0.35
  for (const s of [-1, 1]) part(new THREE.SphereGeometry(0.13, 16, 12), SKIN, { at: [B * s, 0.05, 0], scale: [0.45, 1, 0.75], line: 0.015, parent: head });
  const eyes = joint(head, [0, 0, 0]);
  const EY = 0.1;
  for (const s of [-1, 1]) {
    const ex = 0.27 * s, ez = Math.sqrt(H(EY) ** 2 - ex * ex);
    part(new THREE.SphereGeometry(1, 20, 14), "#161616", { at: [ex, EY, ez], scale: [0.085, 0.036, 0.03], rot: [0, Math.asin(ex / B), 0], line: 0, parent: eyes });
    part(new THREE.SphereGeometry(0.015, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff" }), { at: [ex + 0.03, EY + 0.014, ez + 0.03], line: 0, parent: eyes });
    // round black glasses, frame sits just off the face
    part(new THREE.TorusGeometry(0.2, 0.035, 10, 32), FRAME, { at: [ex * 1.02, EY, ez + 0.07], rot: [0, Math.asin(ex / B), 0], line: 0, parent: head });
    part(new THREE.BoxGeometry(0.72, 0.035, 0.035), FRAME, { at: [0.6 * s, EY + 0.04, 0.35], rot: [0, -1.05 * s, 0], line: 0, parent: head });
    part(new THREE.BoxGeometry(0.22, 0.035, 0.03), HAIR, { at: [ex, EY + 0.21, Math.sqrt(H(EY + 0.21) ** 2 - ex * ex) + 0.01], rot: [-0.25, Math.asin(ex / B), -0.04 * s], line: 0, parent: head });
  }
  part(new THREE.CylinderGeometry(0.03, 0.03, 0.14, 8), FRAME, { at: [0, EY + 0.02, H(EY) + 0.08], rot: [0, 0, Math.PI / 2], line: 0, parent: head });
  part(new THREE.SphereGeometry(0.045, 12, 10), SKIN, { at: [0, EY - 0.24, H(EY - 0.24) + 0.01], line: 0, parent: head });
  part(new THREE.TorusGeometry(0.032, 0.008, 6, 12, Math.PI), "#b98f7c", { at: [0, EY - 0.255, H(EY - 0.24) + 0.03], rot: [0, 0, Math.PI], line: 0, parent: head });
  const smile = part(new THREE.TorusGeometry(0.1, 0.018, 8, 20, Math.PI), "#8a4a46", { at: [0, EY - 0.44, H(EY - 0.44) + 0.015], rot: [0.15, 0, Math.PI], line: 0, parent: head });
  const grin = part(new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), "#7a3434", { at: [0, EY - 0.43, H(EY - 0.43) - 0.03], scale: [0.13, 0.1, 0.05], line: 0.01, parent: head });

  // hair: two-block cut — a full rounded top that overhangs like a mushroom, fringe to the brows,
  // buzzed undercut on the sides and back so the ears show
  const DOME = [0, 0.35, 0]; // dome centre in head-local space
  const PI = Math.PI, HR = B + 0.1;
  const SIDES = [PI * 0.806, PI * 1.389]; // sphere phi range that skips the face (±55° from front)
  const hair = joint(head, [0, 0, 0]); // everything but the fringe; hidden under the hood
  part(new THREE.CylinderGeometry(B + 0.012, B + 0.012, 0.34, 40, 1, true, PI * 0.39, PI * 1.22), BUZZ, { at: [0, 0.17, 0], line: 0, parent: hair });
  part(new THREE.SphereGeometry(HR, 48, 24, 0, PI * 2, 0, PI * 0.5), HAIR, { at: [0, 0.36, 0], scale: [1, 0.98, 1], parent: hair });
  part(new THREE.SphereGeometry(HR, 48, 6, ...SIDES, PI * 0.5, PI * 0.06), HAIR, { at: [0, 0.36, 0], parent: hair });
  // fringe: a front band under the top layer (it shows on its own when the hood is up) and tips along its edge
  part(new THREE.SphereGeometry(HR - 0.01, 48, 8, PI * 0.15, PI * 0.7, PI * 0.36, PI * 0.14), HAIR, { at: [0, 0.36, 0], parent: head });
  for (let i = 0; i < 15; i++) {
    const phi = PI * (0.2 + (0.6 * i) / 14), x = -HR * Math.cos(phi), z = HR * Math.sin(phi);
    const tip = part(new THREE.ConeGeometry(0.075, 0.12, 10), HAIR, { scale: [1, 1, 0.5], at: [x * 0.99, 0.34 - (i % 2) * 0.02, z * 0.99], line: 0.012, parent: head });
    tip.rotation.set(PI - 0.12, phi - PI / 2, 0, "YXZ");
  }
  // lighter strand chunks combed forward over the top
  for (let i = 0; i < 8; i++) {
    const phi = PI * (0.12 + (1.0 * i) / 7) + (i % 2) * 0.12, th = PI * (0.2 + (i % 3) * 0.07);
    const at = [-(HR + 0.01) * Math.cos(phi) * Math.sin(th), 0.36 + (HR + 0.01) * Math.cos(th) * 0.98, (HR + 0.01) * Math.sin(phi) * Math.sin(th)];
    part(new THREE.SphereGeometry(1, 16, 10), HAIR2, { at, scale: [0.1, 0.03, 0.34], line: 0.008, parent: hair }).rotation.set(th, phi - PI / 2, 0, "YXZ");
  }

  // hoodie hood, worn up. Built as fabric, not a shell: one sphere bent so it hangs straight past the
  // cheeks and sags at the back, a soft ridge along the centre seam, an oval face opening with a rolled rim.
  X.hoodUp = joint(head, [0, 0, 0]);
  const HOOD = B + 0.2, OPEN = { ax: 0.6, cy: -0.25, ay: 0.62 }; // face opening, dome-centred coords
  // U-shaped: oval around the face, then straight down so the front hangs open over the chest
  const inOpening = (x, y, z) => z > 0 && ((x / OPEN.ax) ** 2 + ((y - OPEN.cy) / OPEN.ay) ** 2 < 1 || (y < OPEN.cy && Math.abs(x) < OPEN.ax));
  const drape = (v) => {
    let { x, y, z } = v;
    const h = Math.hypot(x, z), hang = B + 0.12;
    if (y < 0 && h > 1e-3 && h < hang) { x *= hang / h; z *= hang / h; } // fall straight instead of tucking in
    if (z < 0) { z *= 1 + 0.14 * (-z / HOOD); y -= 0.08 * (-z / HOOD) * (y < 0.2 ? 1 : 0.3); } // back sags
    if (y > 0) { const k = 1 + 0.045 * Math.exp(-((x / 0.16) ** 2)) * (y / HOOD); x *= k; y *= k; z *= k; } // seam ridge
    return v.set(x, y, z);
  };
  const shell = new THREE.SphereGeometry(HOOD, 120, 80);
  const pos = shell.attributes.position, v = new THREE.Vector3(), orig = [];
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    orig.push(v.clone());
    drape(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  // drop the faces in the face opening and below the shoulders
  const idx = shell.index.array, keep = [];
  for (let i = 0; i < idx.length; i += 3) {
    const c = orig[idx[i]].clone().add(orig[idx[i + 1]]).add(orig[idx[i + 2]]).divideScalar(3);
    if (!inOpening(c.x, c.y, c.z) && c.y > -0.97) keep.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  shell.setIndex(keep);
  shell.computeVertexNormals();
  part(shell, M.torso, { at: DOME, line: 0.018, parent: X.hoodUp });
  // rolled rim around the opening (sides and top), and the centre seam
  const onShell = (x, y) => drape(new THREE.Vector3(x, y, Math.sqrt(Math.max(HOOD * HOOD - x * x - y * y, 0))));
  // rim follows the whole U: up the right side, over the forehead, down the left side
  const rim = [], RX = OPEN.ax * 1.02;
  for (let y = -0.95; y < OPEN.cy; y += 0.08) rim.push(onShell(RX, y));
  for (let a = 0; a <= Math.PI; a += 0.05) rim.push(onShell(RX * Math.cos(a), OPEN.cy + OPEN.ay * 1.02 * Math.sin(a)));
  for (let y = OPEN.cy; y >= -0.95; y -= 0.08) rim.push(onShell(-RX, y));
  part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim), 140, 0.075, 10, false), M.torso, { at: DOME, line: 0.016, parent: X.hoodUp });
  const seam = [];
  for (let t = -0.7; t <= 2.4; t += 0.1) seam.push(drape(new THREE.Vector3(0, HOOD * Math.cos(t), -HOOD * Math.sin(t)).multiplyScalar(1.005)));
  part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seam), 60, 0.012, 6, false), "#2a2f3a", { at: DOME, line: 0, parent: X.hoodUp });

  part(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, opacity: 0.1 }), { at: [0, 0.01, 0.05], scale: [1.1, 0.7, 1], rot: [-Math.PI / 2, 0, 0], line: 0 });
  // colours per role + which extras show; short sleeves = skin forearm, shorts = skin leg
  const OUTFITS = {
    uniform:  { torso: SHIRT, sleeve: SHIRT, forearm: SHIRT, cuff: SHIRT, collar: SHIRT, tie: TIE, pants: PANTS, leg: PANTS, hem: "#2a2a30", show: ["tie", "belt", "collar", "cuff", "pack"] },
    suit:     { torso: "#22252e", sleeve: "#22252e", forearm: "#22252e", cuff: "#ffffff", collar: "#ffffff", tie: "#141414", pants: "#22252e", leg: "#22252e", hem: "#1b1d24", show: ["tie", "belt", "collar", "cuff", "suit"] },
    casual:   { torso: "#28385f", sleeve: "#28385f", forearm: SKIN, cuff: SKIN, collar: "#28385f", tie: TIE, pants: "#efefef", leg: SKIN, hem: "#f4f4f4", show: ["belt", "collar", "buttons"] },
    overalls: { torso: "#f4f4f4", sleeve: "#f4f4f4", forearm: SKIN, cuff: SKIN, collar: "#f4f4f4", tie: TIE, pants: "#b08a5a", leg: "#b08a5a", hem: "#9a7647", show: ["overalls"] },
    workshop: { torso: "#5c6b5a", sleeve: "#5c6b5a", forearm: SKIN, cuff: SKIN, collar: "#5c6b5a", tie: TIE, pants: PANTS, leg: PANTS, hem: "#2a2a30", show: ["belt", "collar", "buttons", "patch", "pack"] },
    hoodie:   { torso: "#3b4150", sleeve: "#3b4150", forearm: "#3b4150", cuff: "#2f3440", collar: "#3b4150", tie: TIE, pants: "#3d5a80", leg: "#3d5a80", hem: "#34507a", show: ["cuff", "hood"] }, // hood down: hair shows; add "hoodUp" back to wear it
  };
  const setOutfit = (name) => {
    const o = OUTFITS[name];
    if (!o) throw new Error(`unknown outfit "${name}" (have: ${Object.keys(OUTFITS).join(", ")})`);
    for (const k of Object.keys(M)) if (o[k]) M[k].color.set(o[k]);
    for (const [k, g] of Object.entries(X)) g.visible = o.show.includes(k);
    for (const c of cuffs) c.visible = o.show.includes("cuff");
    hair.visible = !o.show.includes("hoodUp");
  };
  setOutfit(outfit);
  return { root, body, head, eyes, smile, grin, armR, armL, props, setOutfit, setProp, setSeated, outfits: Object.keys(OUTFITS) };
}
