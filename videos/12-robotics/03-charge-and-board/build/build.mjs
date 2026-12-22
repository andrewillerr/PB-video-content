// Generates ../index.html + ../sfx-cues.json from index.tpl.
// All timing lives here: scene lengths, per-scene cue offsets, sound cues, voice placement, board labels.
// usage (repo root): node videos/12-robotics/03-charge-and-board/build/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const clip = path.dirname(here);
const root = path.resolve(clip, "../../..");
const r2 = (x) => Math.round(x * 100) / 100;

// ---------- voice.mp3 (86.83 s) is cut at the middle of the pauses between scenes ----------
// [scene id, media start, media end, extra reading time after the voice]
const SEGS = [["s1", 0, 14.28, 0.5], ["s2", 14.28, 29.22, 0.8], ["s3", 29.22, 47.5, 0.8], ["s4", 47.5, 63.55, 0.8], ["s5", 63.55, 81.35, 0.8], ["s6", 81.35, 86.83, 1.5]];
// every silence (>= 0.25 s) found by silencedetect on voice.mp3, media time
const SIL = [[1.62,1.9],[2.8,3.13],[4.15,4.81],[8.71,9.13],[11.48,11.76],[13.89,14.68],[16.51,16.86],[18.17,18.46],[19.57,20.12],[22.68,22.94],[24.35,24.74],[26.76,27.43],[28.98,29.47],[29.96,30.22],[32.86,33.38],[35.35,35.82],[36.42,36.7],[38.46,38.96],[39.49,39.76],[42.83,43.52],[46.09,46.36],[47.37,47.64],[50.18,50.47],[54.0,54.38],[57.9,58.18],[60.24,60.57],[63.4,63.71],[65.81,66.08],[67.62,67.87],[70.24,70.52],[73.61,73.89],[78.71,78.98],[80.99,81.7],[84.01,84.47]];
const SCENES = SEGS.map(([id, a, b, tail]) => [id, r2(b - a + tail)]);

// ---------- cue offsets, seconds from each scene's start (= media time - segment start) ----------
const CUE = {
  s1: { hook1: 0.5, hook2: 1.95, hook3: 3.2, title: 5.0, ep: 9.2, row1: 10.7, row2: 12.9 },
  s2: { head: 0.3, step: 0.5, card: 0.6, red: 2.6, white: 4.2, warn: 5.9, v74: 10.5, nocharge: 13.2 },
  s3: { head: 0.3, step: 0.5, card: 0.6, s1: 1.7, s2: 7.5, s3: 10.7, s4: 14.4 },
  s4: { head: 0.3, step: 0.4, card: 0.5, esp: 3.8, oled: 5.2, sens: 7.1, knob: 10.8, servo: 13.2 },
  s5: { head: 0.1, step: 0.2, card: 0.1, sw1: 0.5, onoff: 2.65, power: 4.45, motor: 7.15, led: 10.55, warn: 12.45, usb: 15.55 },
  s6: { head: 0.3, row1: 0.4, row2: 1.6, next: 3.2 },
};

// ---------- board labels (NKP_ONE photo 370x305 shown at scale S, offset X0/Y0 inside a 720x548 stage) ----------
const S = 1.42, X0 = 36, Y0 = 54;
const adv = (ch) => (/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch) ? 0 : /\s/.test(ch) ? 0.32 : /[A-Za-z0-9.<>_\-–=]/.test(ch) ? 0.6 : 0.56);
const pillW = (t) => Math.round([...t].reduce((s, c) => s + adv(c), 0) * 30 + 46);
// ring: rect [x,y,w,h] or circle [cx,cy,r] in photo coordinates; pill centre (px,py) + leader (ax,ay)->(bx,by) in stage coordinates
const ITEMS = {
  esp: { c: "#7c3aed", ring: [88, 86, 80, 86], text: "ชิป ESP32", p: [220, 28], l: [220, 52, 220, 176] },
  oled: { c: "#2563eb", ring: [195, 6, 115, 122], text: "จอ OLED 0.96", p: [400, 28], l: [400, 52, 400, 62] },
  sens: { c: "#0f766e", ring: [10, 74, 57, 165], text: "ช่องเซนเซอร์ 3.3 V", p: [170, 514], l: [105, 496, 90, 393] },
  knob: { c: "#b45309", ring: [42, 36, 30], text: "ปุ่มหมุน Knob", p: [140, 28], l: [96, 52, 96, 62] },
  servo: { c: "#e8461e", ring: [310, 52, 52, 64], text: "Servo 5 V", p: [622, 150], l: [560, 150, 552, 150] },
  sw1: { c: "#2563eb", ring: [328, 159, 37], text: "SW1", p: [625, 280], l: [565, 280, 556, 280] },
  onoff: { c: "#7c3aed", ring: [330, 192, 38, 58], text: "ON-OFF", p: [635, 368], l: [560, 368, 562, 368] },
  power: { c: "#e8461e", ring: [274, 236, 52, 32], text: "ไฟเลี้ยง 6–12 V", p: [470, 514], l: [470, 496, 462, 436] },
  motor: { c: "#0f766e", ring: [190, 236, 86, 32], text: "ช่องมอเตอร์ M1 M2", p: [300, 514], l: [330, 496, 350, 436] },
  led: { c: "#16a34a", ring: [60, 258, 14], text: "ไฟสถานะ", p: [120, 514], l: [120, 496, 121, 442] },
  warn: { c: "#dc2626", ring: [60, 258, 14], text: "ไฟเตือน ต่ำกว่า 4.7 V", p: [200, 514], l: [130, 496, 124, 442] },
  usb: { c: "#b45309", ring: [104, 260, 56, 40], text: "ช่องสายอัปโหลด", p: [250, 514], l: [230, 496, 225, 482] },
};
const ring = (k) => {
  const it = ITEMS[k]; const g = it.ring;
  const sw = 6, f = `fill="${it.c}" fill-opacity="0.18" stroke="${it.c}" stroke-width="${sw}"`;
  const sh = g.length === 3
    ? (c, r) => `<circle cx="${r2(X0 + c[0] * S)}" cy="${r2(Y0 + c[1] * S)}" r="${r2(r * S + 6)}"`
    : null;
  const halo = g.length === 3 ? `<circle cx="${r2(X0 + g[0] * S)}" cy="${r2(Y0 + g[1] * S)}" r="${r2(g[2] * S + 6)}" fill="none" stroke="#fff" stroke-width="13"/>` : `<rect x="${r2(X0 + g[0] * S - 6)}" y="${r2(Y0 + g[1] * S - 6)}" width="${r2(g[2] * S + 12)}" height="${r2(g[3] * S + 12)}" rx="12" fill="none" stroke="#fff" stroke-width="13"/>`;
  const main = g.length === 3 ? `<circle cx="${r2(X0 + g[0] * S)}" cy="${r2(Y0 + g[1] * S)}" r="${r2(g[2] * S + 6)}" ${f}/>` : `<rect x="${r2(X0 + g[0] * S - 6)}" y="${r2(Y0 + g[1] * S - 6)}" width="${r2(g[2] * S + 12)}" height="${r2(g[3] * S + 12)}" rx="12" ${f}/>`;
  return `<g class="rg">${halo}${main}</g>`;
};
const pill = (k) => {
  const it = ITEMS[k], w = pillW(it.text), [px, py] = it.p, [ax, ay, bx, by] = it.l;
  return `<g class="pl"><path d="M${ax} ${ay} L${bx} ${by}" stroke="${it.c}" stroke-width="7" stroke-linecap="round"/><rect x="${r2(px - w / 2)}" y="${py - 24}" width="${w}" height="48" rx="24" fill="${it.c}" stroke="#fff" stroke-width="3"/><text x="${px}" y="${py + 10}" text-anchor="middle" class="pill">${it.text}</text></g>`;
};
const boardSvg = (keys) => `<svg class="bsvg" viewBox="0 0 720 548" xmlns="http://www.w3.org/2000/svg">
            <image href="shared/illustrations/nkp-one/board.png" x="${X0}" y="${Y0}" width="${r2(370 * S)}" height="${r2(305 * S)}"/>
            ${keys.map((k) => `<g class="it it-${k}">${ring(k)}${pill(k)}</g>`).join("\n            ")}
          </svg>`;
const BOARD_A = ["knob", "esp", "oled", "sens", "servo"];
const BOARD_B = ["sw1", "onoff", "power", "motor", "led", "warn", "usb"];

// ---------- sound cues: [sound, scene, offset] ----------
const SFX = [
  ["pop", "s1", CUE.s1.hook2], ["ding", "s1", CUE.s1.hook3], ["pop", "s1", CUE.s1.row1], ["pop", "s1", CUE.s1.row2],
  ["pop", "s2", CUE.s2.card], ["pop", "s2", CUE.s2.red], ["pop", "s2", CUE.s2.white], ["pop", "s2", CUE.s2.warn], ["tick", "s2", CUE.s2.v74], ["ding", "s2", CUE.s2.nocharge],
  ["pop", "s3", CUE.s3.card], ...["s1", "s2", "s3", "s4"].map((k) => ["tick", "s3", CUE.s3[k]]), ["sparkle", "s3", CUE.s3.s3],
  ["pop", "s4", CUE.s4.card], ...["esp", "oled", "sens", "knob", "servo"].map((k) => ["tick", "s4", CUE.s4[k]]),
  ["pop", "s5", CUE.s5.card], ...["sw1", "onoff", "power", "motor", "led", "warn", "usb"].map((k) => ["tick", "s5", CUE.s5[k]]),
  ["pop", "s6", CUE.s6.row1], ["pop", "s6", CUE.s6.row2], ["ding", "s6", CUE.s6.next], ["sparkle", "s6", CUE.s6.next],
];

// ---------- voice ----------
const VOICE = SEGS.map(([id, a, b]) => ({ src: "voice.mp3", id, duration: r2(b - a), mediaStart: a }));

// ---------- build ----------
const starts = {};
let t = 0;
for (const [id, d] of SCENES) { starts[id] = r2(t); t += d; }
const TOTAL = r2(t);

let html = fs.readFileSync(path.join(here, "index.tpl"), "utf8");
html = html.replaceAll("@@TOTAL@@", String(TOTAL));
for (const [id, d] of SCENES) html = html.replaceAll(`@@S:${id}@@`, String(starts[id])).replaceAll(`@@D:${id}@@`, String(d));
const icons = JSON.parse(fs.readFileSync(path.join(here, "icons.json"), "utf8"));
Object.assign(icons, {
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  battery: '<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/>',
  "battery-charging": '<path d="m11 7-3 5h4l-3 5"/><path d="M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935"/><path d="M22 14v-4"/><path d="M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3.935"/>',
  "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  "circle-x": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
});
html = html.replace("@@ICONS@@", JSON.stringify(icons));
html = html.replace("@@CUE@@", `const CUE = ${JSON.stringify(CUE)};`);
html = html.replace("@@BOARD_A@@", boardSvg(BOARD_A)).replace("@@BOARD_B@@", boardSvg(BOARD_B));
html = html.replace("@@ITEMS_A@@", JSON.stringify(BOARD_A)).replace("@@ITEMS_B@@", JSON.stringify(BOARD_B));

const QUIET = [];
SEGS.forEach(([id, a, b, tail]) => {
  const T0 = starts[id];
  QUIET.push([r2(T0 + (b - a)), r2(T0 + (b - a) + tail)]);
  SIL.filter(([s, e]) => s >= a && e <= b).forEach(([s, e]) => QUIET.push([r2(T0 + s - a), r2(T0 + e - a)]));
});
QUIET.sort((x, y) => x[0] - y[0]);
html = html.replace("@@QUIET@@", `const QUIET = ${JSON.stringify(QUIET)};`);

VOICE.forEach((v) => { v.start = starts[v.id]; });
html = html.replace("@@VOICE@@", VOICE.map((v, i) => `      <audio id="voice${i + 1}" src="${v.src}" data-start="${v.start}" data-duration="${v.duration}"${v.mediaStart ? ` data-media-start="${v.mediaStart}"` : ""} data-track-index="9" data-volume="1"></audio>`).join("\n"));

fs.writeFileSync(path.join(clip, "index.html"), html);

const cues = {};
for (const [sound, sid, off] of SFX) (cues[sound] ??= []).push(r2(starts[sid] + off));
for (const [id] of SCENES.slice(1)) (cues.whoosh ??= []).push(r2(starts[id] - 0.4));
for (const k of Object.keys(cues)) cues[k].sort((a, b) => a - b);
fs.writeFileSync(path.join(clip, "sfx-cues.json"), JSON.stringify(cues, null, 2));

execFileSync("node", [path.join(root, "scripts/sync-sfx.mjs"), path.relative(root, clip)], { cwd: root, stdio: "inherit" });
console.log("built", path.relative(root, clip), "total", TOTAL, "s", JSON.stringify(starts));
