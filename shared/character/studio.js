// Set pieces for the 3D character, same toon + outline look: a stool to sit on, a desk with a computer,
// a server rack with blinking lights, a plant, a podcast table with a desk mic. buildProp(THREE, name, { yaw }) → { root, update(t) }.
// Units match the character (feet at y = 0, character ≈ 3.9 tall); place a prop like the character:
// root.position.set(screenX, -floorY, 0); root.scale.setScalar(pxPerUnit). update(t) is deterministic.
export function buildProp(THREE, name, { yaw = 0 } = {}) {
  const ramp = new THREE.DataTexture(new Uint8Array([110, 110, 110, 255, 190, 190, 190, 255, 255, 255, 255, 255]), 3, 1);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  const outline = (t) => new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { t: { value: t } },
    vertexShader: "uniform float t; void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * t, 1.0); }",
    fragmentShader: "void main() { gl_FragColor = vec4(0.07, 0.07, 0.07, 1.0); }",
  });
  const root = new THREE.Group(), body = new THREE.Group();
  body.rotation.y = yaw;
  root.add(body);
  const part = (geo, color, { line = 0.02, at = [0, 0, 0], rot = [0, 0, 0], glow = false, parent = body } = {}) => {
    const m = new THREE.Mesh(geo, glow ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshToonMaterial({ color, gradientMap: ramp }));
    if (line) m.add(new THREE.Mesh(geo, outline(line)));
    m.position.set(...at); m.rotation.set(...rot);
    parent.add(m);
    return m;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const leds = []; // [mesh, phase] blink on a fixed pattern
  let update = () => {};

  if (name === "stool") {
    // seat height 1.3: sit the character with feetY = floorY - 0.85 * pxPerUnit (pill bottom 0.45 on the cushion)
    part(new THREE.CylinderGeometry(0.62, 0.58, 0.16, 32), "#c0392b", { at: [0, 1.32, 0] });
    part(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 32), "#2b2d33", { at: [0, 1.21, 0], line: 0.012 });
    for (const a of [0.5, 2.6, 4.7]) part(new THREE.CylinderGeometry(0.045, 0.06, 1.2, 10), "#2b2d33", { at: [Math.sin(a) * 0.38, 0.6, Math.cos(a) * 0.38], rot: [Math.cos(a) * -0.18, 0, Math.sin(a) * 0.18] });
    part(new THREE.TorusGeometry(0.36, 0.035, 8, 32), "#9aa0aa", { at: [0, 0.45, 0], rot: [Math.PI / 2, 0, 0], line: 0.01 });
  } else if (name === "desk") {
    // small desk, monitor with code on the screen, keyboard, PC tower under the desk
    part(box(2.3, 0.12, 1.0), "#8a6a4a", { at: [0, 1.45, 0] });
    for (const x of [-1.05, 1.05]) part(box(0.1, 1.4, 0.9), "#6e5338", { at: [x, 0.7, 0] });
    part(box(2.1, 1.35, 0.04), "#5a4330", { at: [0, 0.72, -0.4], line: 0.012 }); // back panel: nothing shows through under the desk
    part(box(0.12, 0.45, 0.12), "#2b2d33", { at: [0, 1.73, -0.15] });
    part(box(0.6, 0.05, 0.35), "#2b2d33", { at: [0, 1.53, -0.15] });
    part(box(1.7, 1.05, 0.1), "#1c2233", { at: [0, 2.45, -0.15] });
    part(box(1.56, 0.9, 0.02), "#0f1729", { at: [0, 2.45, -0.09], line: 0 });
    // code lines on the screen
    [[0.9, "#c084fc"], [1.1, "#7dd3fc"], [0.7, "#86efac"], [1.2, "#7dd3fc"], [0.5, "#fca5a5"], [0.95, "#c084fc"]].forEach(([w, c], i) =>
      part(box(w * 0.9, 0.06, 0.01), c, { at: [-0.62 + (w * 0.9) / 2 + (i % 2) * 0.12, 2.78 - i * 0.12, -0.075], glow: true, line: 0 }));
    const cursor = part(box(0.06, 0.08, 0.01), "#ffd84d", { at: [0.05, 2.18, -0.075], glow: true, line: 0 });
    part(box(1.1, 0.06, 0.38), "#d7dbe2", { at: [-0.1, 1.54, 0.25], line: 0.012 });
    part(box(0.5, 1.15, 0.85), "#2b2d33", { at: [0.75, 0.6, 0.05] });
    const led = part(box(0.04, 0.5, 0.01), "#22d3ee", { at: [0.62, 0.75, 0.48], glow: true, line: 0 });
    update = (t) => { cursor.visible = Math.floor(t * 2) % 2 === 0; led.visible = true; };
  } else if (name === "rack") {
    // server rack: dark cabinet, six units, each with blinking status lights
    part(box(1.45, 3.4, 1.0), "#1c2233", { at: [0, 1.75, 0] });
    part(box(1.25, 3.2, 0.02), "#0f1729", { at: [0, 1.75, 0.51], line: 0 });
    for (let i = 0; i < 6; i++) {
      const y = 3.05 - i * 0.5;
      part(box(1.15, 0.38, 0.05), i % 3 === 1 ? "#34466b" : "#2b3b5e", { at: [0, y, 0.54], line: 0.01 });
      part(box(0.55, 0.05, 0.01), "#3d5080", { at: [-0.22, y + 0.06, 0.57], line: 0 });
      part(box(0.55, 0.05, 0.01), "#3d5080", { at: [-0.22, y - 0.06, 0.57], line: 0 });
      for (let k = 0; k < 3; k++) leds.push([part(new THREE.SphereGeometry(0.045, 10, 8), ["#4ade80", "#4ade80", "#38bdf8"][k], { at: [0.22 + k * 0.13, y, 0.58], glow: true, line: 0 }), i * 3 + k]);
    }
    for (const x of [-0.5, 0.5]) part(box(0.18, 0.1, 0.8), "#111111", { at: [x, 0.05, 0], line: 0.01 });
    update = (t) => { for (const [m, p] of leds) m.visible = (Math.floor(t * 5) * 7 + p * 5) % 9 !== 0; };
  } else if (name === "micdesk") {
    // podcast table in front of a seated character: place it at the character's screen x and floor; it is built
    // in front of them (z ≈ 1.4) so it hides the lap; a closed front panel hides the legs too. Top at y 1.6,
    // sized for a character with no chair: feetY = floorY - 0.35 * pxPerUnit and me.setSeated(0.3)
    const Z = 1.4;
    part(box(4.6, 0.14, 1.0), "#8a6a4a", { at: [0, 1.6, Z] }); // wide enough to carry a subtitle line on its front
    part(box(4.6, 0.05, 0.04), "#6e5338", { at: [0, 1.51, Z + 0.5], line: 0.01 });
    for (const x of [-2.15, 2.15]) part(box(0.12, 1.53, 0.12), "#6e5338", { at: [x, 0.765, Z + 0.35] });
    // closed front (modesty panel): only what is above the tabletop shows
    part(box(4.5, 1.5, 0.06), "#7a5c40", { at: [0, 0.78, Z + 0.45] });
    part(box(4.1, 0.05, 0.02), "#6e5338", { at: [0, 1.15, Z + 0.49], line: 0 });
    // mic on a short desk stand, leaning in toward the mouth from the character's left
    part(new THREE.CylinderGeometry(0.28, 0.32, 0.06, 24), "#2b2d33", { at: [0.95, 1.7, Z - 0.1], line: 0.012 });
    part(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 10), "#9aa0aa", { at: [0.95, 1.87, Z - 0.1], line: 0.01 });
    // beside the cheek, below eye level, grille tipped toward the mouth so the face stays clear
    const mic = new THREE.Group();
    mic.position.set(0.85, 2.17, Z - 0.15);
    mic.rotation.set(-0.2, 0, 0.75);
    body.add(mic);
    part(new THREE.CylinderGeometry(0.17, 0.15, 0.62, 20), "#2b2d33", { parent: mic });
    part(new THREE.SphereGeometry(0.17, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), "#4b4f58", { at: [0, 0.31, 0], parent: mic, line: 0.012 });
    for (const y of [0.05, 0.16]) part(new THREE.TorusGeometry(0.172, 0.012, 6, 24), "#9aa0aa", { at: [0, y, 0], rot: [Math.PI / 2, 0, 0], line: 0, parent: mic });
    part(new THREE.SphereGeometry(0.045, 10, 8), "#ef4444", { at: [0, -0.12, 0.16], glow: true, line: 0, parent: mic }); // on-air light
    // mug on the other side
    part(new THREE.CylinderGeometry(0.17, 0.15, 0.32, 18), "#f4f4f4", { at: [-0.95, 1.83, Z + 0.1] });
    part(new THREE.TorusGeometry(0.09, 0.03, 8, 16), "#f4f4f4", { at: [-1.13, 1.84, Z + 0.1], line: 0.01 });
  } else if (name === "plant") {
    part(new THREE.CylinderGeometry(0.42, 0.32, 0.7, 24), "#c97b4a", { at: [0, 0.35, 0] });
    part(new THREE.CylinderGeometry(0.45, 0.45, 0.1, 24), "#b36a3c", { at: [0, 0.72, 0], line: 0.012 });
    [[0, 1.45, 0.42], [-0.35, 1.15, 0.32], [0.38, 1.2, 0.34], [-0.15, 1.75, 0.3], [0.2, 1.7, 0.28]].forEach(([x, y, r]) =>
      part(new THREE.SphereGeometry(r, 18, 14), "#4f9a63", { at: [x, y, 0.05] }));
  } else {
    throw new Error(`unknown prop "${name}" (have: stool, micdesk, desk, rack, plant)`);
  }
  return { root, update };
}
