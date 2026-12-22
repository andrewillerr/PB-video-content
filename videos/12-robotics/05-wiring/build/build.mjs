// Generates ../index.html + ../sfx-cues.json from index.tpl.
// usage (repo root): node videos/12-robotics/05-wiring/build/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const clip = path.dirname(here);
const root = path.resolve(clip, "../../..");
const r2 = (x) => Math.round(x * 100) / 100;
const IMG = "shared/illustrations/nkp-one/";

// ---------- voice.mp3 (173.71 s) cut in the middle of pauses between scenes ----------
const SEGS = [["s1", 0, 16.98, 0.5], ["s2", 16.98, 43.98, 0.8], ["s3", 43.98, 54.46, 0.8], ["s4", 54.46, 78.01, 0.8], ["s5", 78.01, 94.44, 0.8], ["s6", 94.44, 116.04, 0.8], ["s7", 116.04, 133.33, 0.8], ["s8", 133.33, 153.4, 0.8], ["s9", 153.4, 162.74, 0.8], ["s10", 162.74, 173.71, 1.5]];
const SIL = [[1.53,1.8],[3.32,3.95],[4.69,4.99],[6.37,6.79],[8.93,9.2],[9.92,10.49],[15.19,15.53],[16.68,17.27],[17.76,18.02],[18.57,19.01],[23.16,23.54],[28.14,28.54],[35.15,35.52],[38.89,39.23],[40.82,41.2],[43.77,44.19],[47.34,47.7],[50.52,50.87],[54.19,54.73],[56.16,56.56],[57.92,58.2],[61.63,61.99],[65.36,65.64],[67.14,67.42],[70.53,70.92],[74.15,74.51],[77.83,78.19],[81.64,81.96],[85.58,85.87],[88.59,88.98],[89.82,90.11],[94.23,94.65],[96.59,96.91],[99.47,99.74],[101.84,102.19],[106.09,106.36],[108.43,108.8],[112.44,112.72],[115.78,116.29],[117.84,118.11],[120.61,120.92],[122.45,122.83],[126.21,126.51],[129.32,129.57],[131.55,131.96],[133.18,133.48],[135.4,135.7],[137.27,137.58],[139.12,139.42],[143.12,143.48],[144.64,144.92],[146.95,147.24],[147.89,148.17],[150.66,151.08],[152.43,152.72],[153.27,153.54],[154.74,155.07],[158.3,158.56],[162.53,162.95],[165.59,165.87],[167.67,168.09],[170.97,171.24]];
const SCENES = SEGS.map(([id, a, b, tail]) => [id, r2(b - a + tail)]);

// ---------- cue offsets (seconds from each scene's start) ----------
const CUE = {
  s1: { hook1: 0.4, hook2: 2.0, title: 4.1, ep: 4.6, row1: 13.0, row2: 14.3, row3: 15.7 },
  s2: { head: 0.29, step: 0.5, card: 0.35, bat: 2.1, brd: 3.5, sd: 5.0, ring_in: 6.7, wire_in: 8.3, ring_out: 11.6, wire_out: 13.3, term: 14.2, pol: 19.4, tag_minus: 20.8, pair: 22.25, warn: 24.2 },
  s3: { head: 0.25, step: 0.4, card: 0.3, disp: 1.3, btn: 3.9, vr: 7.1 },
  s4: { head: 0.3, step: 0.4, card: 0.35, m1a: 2.1, m1b: 2.5, m2a: 2.9, m2b: 3.3, g1: 4.9, g2: 6.3, stubs: 7.7, blk: 11.3, inblk: 13.8, inred: 15.0, g1p: 16.5, w1: 18.0, g2p: 20.05, w2: 21.6 },
  s5: { head: 0.2, step: 0.4, card: 0.3, m1: 5.5, m2: 6.7, screw: 7.9, pull: 9.4, ok: 11.0, robot: 12.9, rm1: 14.7, rm2: 15.6 },
  s6: { head: 0.25, step: 0.4, card: 0.3, fwd: 2.5, back: 5.3, fixt: 7.75, f1: 9.6, f2: 14.4, f3: 18.3 },
  s7: { head: 0.25, step: 0.4, card: 0.3, sensors: 2.3, down: 4.9, panel: 6.9, a09: 10.6, a04: 13.6 },
  s8: { head: 0.15, step: 0.3, card: 0.2, row: 0.4, a0: 2.37, a1: 4.27, a2: 6.17, a3: 7.57, a4: 8.67, order: 10.2, swap: 14.0, wrong: 14.9 },
  s9: { head: 0.15, step: 0.3, card: 0.25, r1: 1.6, r2: 3.8, r3: 6.8 },
  s10: { head: 0.25, card: 0.3, next: 3.0, cta: 5.6, url: 9.3 },
};
// the s4 terminals: tm1 / tm2 come in with g1p / g2p
const SFX = [];
const tick = (s, ...ks) => ks.forEach((k) => SFX.push(["tick", s, CUE[s][k]]));
const pop = (s, ...ks) => ks.forEach((k) => SFX.push(["pop", s, CUE[s][k]]));
SFX.push(["ding", "s1", CUE.s1.hook1]); tick("s1", "hook2", "row1", "row2", "row3"); pop("s1", "title");
pop("s2", "card", "bat", "brd", "sd"); tick("s2", "ring_in", "ring_out", "pol", "tag_minus"); pop("s2", "term"); SFX.push(["ding", "s2", CUE.s2.warn]);
pop("s3", "card"); tick("s3", "disp", "btn", "vr");
pop("s4", "card", "g1", "g2"); tick("s4", "m1a", "m1b", "m2a", "m2b", "inblk", "inred", "w1", "w2");
pop("s5", "card"); tick("s5", "m1", "m2", "screw", "pull", "ok", "rm1", "rm2");
pop("s6", "card"); tick("s6", "fwd", "back", "fixt", "f1", "f2", "f3");
pop("s7", "card"); tick("s7", "sensors", "panel", "a09", "a04");
pop("s8", "card"); tick("s8", "a0", "a1", "a2", "a3", "a4", "swap");
pop("s9", "card"); tick("s9", "r1", "r2", "r3"); SFX.push(["sparkle", "s9", CUE.s9.r3 + 0.6]);
pop("s10", "card", "next", "cta"); SFX.push(["sparkle", "s10", CUE.s10.card]); SFX.push(["ding", "s10", CUE.s10.url]);

const VOICE = SEGS.map(([id, a, b]) => ({ src: "voice.mp3", id, duration: r2(b - a), mediaStart: a }));

// ================= SVG helpers (stage 720 x 548) =================
const adv = (ch) => (/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch) ? 0 : /\s/.test(ch) ? 0.32 : /[A-Za-z0-9.<>_\-–=+→←↔]/.test(ch) ? 0.6 : 0.56);
const pillW = (t) => Math.round([...t].reduce((s, c) => s + adv(c), 0) * 30 + 46);
const image = (href, x, y, w, h, cls = "") => `<image ${cls ? `class="${cls}" ` : ""}href="${IMG}${href}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/>`;
const ringG = (cls, [x, y, w, h], c, pad = 6) => `<g class="${cls}"><rect x="${r2(x - pad)}" y="${r2(y - pad)}" width="${r2(w + 2 * pad)}" height="${r2(h + 2 * pad)}" rx="12" fill="none" stroke="#fff" stroke-width="13"/><rect x="${r2(x - pad)}" y="${r2(y - pad)}" width="${r2(w + 2 * pad)}" height="${r2(h + 2 * pad)}" rx="12" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-width="6"/></g>`;
const pillSvg = (text, px, py, c, leader) => {
  const w = pillW(text);
  const l = leader ? `<path d="M${leader[0]} ${leader[1]} L${leader[2]} ${leader[3]}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` : "";
  return `${l}<rect x="${r2(px - w / 2)}" y="${py - 24}" width="${w}" height="48" rx="24" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${px}" y="${py + 10}" text-anchor="middle" class="pill">${text}</text>`;
};
const pillG = (cls, text, px, py, c, leader) => `<g class="${cls}">${pillSvg(text, px, py, c, leader)}</g>`;
const wire = (cls, d, c, w = 9) => `<g class="${cls}"><path d="${d}" pathLength="1" fill="none" stroke="#fff" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" pathLength="1" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const badge = (cls, cx, cy, ch, c) => `<g class="${cls}"><circle cx="${cx}" cy="${cy}" r="18" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${cx}" y="${cy + 10}" text-anchor="middle" class="tg" style="font-size:30px">${ch}</text></g>`;
const screw = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="14" fill="#d1d5db" stroke="#1d2433" stroke-width="3"/><path d="M${cx - 8} ${cy} L${cx + 8} ${cy}" stroke="#1d2433" stroke-width="3" stroke-linecap="round"/>`;
const svg = (inner) => `<svg viewBox="0 0 720 548" xmlns="http://www.w3.org/2000/svg">\n${inner}\n          </svg>`;
// the NKP_ONE photo (370 x 305) placed at (x0, y0) with scale S
const photo = (x0, y0, S) => ({
  g: `<g class="bphoto">${image("board.png", x0, y0, 370 * S, 305 * S)}</g>`,
  pt: (sx, sy) => [r2(x0 + sx * S), r2(y0 + sy * S)],
  rc: (x, y, w, h) => [r2(x0 + x * S), r2(y0 + y * S), r2(w * S), r2(h * S)],
});
const CONN = { A0: [55, 88], A1: [27, 88], A2: [55, 125], A3: [27, 125], A4: [55, 158] }; // sensor sockets on the photo
const SCOL = ["#dc2626", "#d97706", "#16a34a", "#2563eb", "#7c3aed"];
const robot = (extra = "") => `<rect x="70" y="120" width="170" height="300" rx="22" fill="#bef264" stroke="#1d2433" stroke-width="5"/>
              ${[[28, 140], [28, 310], [242, 140], [242, 310]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="90" rx="9" fill="#1d2433"/>`).join("")}
              <path d="M155 108 L155 64 M138 82 L155 62 L172 82" fill="none" stroke="#1d2433" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="155" y="44" text-anchor="middle" class="lbl">หน้า</text>${extra}`;

// ---- s2: power ----
const s2 = (() => {
  const bd = photo(400, 230, 0.86);
  const pwr = bd.rc(274, 236, 52, 32);
  return svg(`            <g class="bat">${image("battery.png", 0, 40, 140, 94.8)}</g>
            <g class="sd">${image("stepdown.png", 200, 40, 250, 148.2)}</g>
            <g class="brd">${bd.g.replace('class="bphoto"', 'class="bphoto2"')}</g>
            ${wire("w-in-r", "M136 78 L176 78 L176 95 L214 95", "#dc2626")}
            ${wire("w-in-k", "M136 100 L190 100 L190 118 L214 118", "#111827")}
            ${wire("w-out-r", "M437 99 L480 99 L480 80 L552 80", "#dc2626")}
            ${wire("w-out-k", "M437 120 L500 120 L500 125 L552 125", "#111827")}
            ${ringG("rg ring-in", [198, 80, 34, 60], "#0f766e")}
            ${ringG("rg ring-out", [421, 82, 34, 60], "#2563eb")}
            <g class="term"><rect x="540" y="48" width="86" height="104" rx="10" fill="#16a34a" stroke="#1d2433" stroke-width="4"/>${screw(568, 80)}${screw(568, 125)}
              <text x="604" y="94" text-anchor="middle" class="tg" style="font-size:40px">+</text><text x="604" y="139" text-anchor="middle" class="tg" style="font-size:40px">−</text></g>
            ${ringG("rg ring-pw", pwr, "#16a34a")}
            ${pillG("pill-in", "IN ← แบตเตอรี่", 150, 235, "#0f766e", [190, 211, 205, 142])}
            ${pillG("pill-out", "OUT → บอร์ด", 270, 305, "#2563eb", [330, 281, 432, 146])}
            <g class="pill-pw">${pillSvg("ไฟเลี้ยง 6–12 V", 583, 22, "#16a34a")}${pillSvg("ช่องนี้บนบอร์ด", 560, 522, "#16a34a")}</g>
            ${badge("bp", 246, 62, "+", "#dc2626")}${badge("bp", 470, 62, "+", "#dc2626")}${badge("bm", 246, 158, "−", "#111827")}${badge("bm", 470, 160, "−", "#111827")}
            ${pillG("pill-pair", "+ ต่อ +   − ต่อ −", 200, 365, "#1d2433")}
            ${pillG("pill-warn", "ต่อสลับขั้ว = เสียหาย", 200, 445, "#dc2626")}`);
})();

// ---- s3: step down module ----
const s3 = (() => {
  const k = 680 / 700, X = 20, Y = 70;
  const R = (x, y, w, h) => [X + x * k, Y + y * k, w * k, h * k];
  const it = (key, rect, c, text, px, py, ld) => `<g class="it it-${key}">${ringG("rg", R(...rect), c, 4)}${pillG("pl", text, px, py, c, ld)}</g>`;
  return svg(`            <g class="sdp">${image("stepdown.png", X, Y, 680, 403)}</g>
            ${it("disp", [215, 280, 265, 105], "#2563eb", "จอตัวเลข · ดูแรงดัน", 230, 510, [260, 486, 300, 448])}
            ${it("btn", [505, 335, 100, 75], "#e8461e", "ปุ่มสลับดูแรงดัน", 545, 510, [560, 486, 560, 472])}
            ${it("vr", [365, 0, 110, 62], "#7c3aed", "VR ปรับแรงดันขาออก", 360, 28, [430, 52, 430, 72])}`);
})();

// ---- s4: motors in parallel ----
const s4 = (() => {
  const mot = (cls, y) => `<g class="${cls}">${image("motor.png", 22, y, 150, 62.3, "mot")}</g>`;
  const stub = (y, c) => `<path class="c" d="M172 ${y} L190 ${y}" pathLength="1" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
  const box = (cls, y) => `<g class="${cls}"><rect x="10" y="${y}" width="330" height="160" rx="22" fill="#f1f5f9" stroke="#475569" stroke-width="4"/></g>`;
  const blk = (cls, y, label, ly) => `<g class="${cls}"><rect x="540" y="${y}" width="86" height="130" rx="10" fill="#16a34a" stroke="#1d2433" stroke-width="4"/>${screw(568, y + 30)}${screw(568, y + 106)}${pillSvg(label, 672, ly, "#0f766e")}</g>`;
  const inset = (cls, x, txt, c) => `<g class="${cls}"><rect x="${x}" y="386" width="340" height="150" rx="22" fill="#f8fafc" stroke="#475569" stroke-width="4"/><text x="${x + 170}" y="420" text-anchor="middle" class="lbl">${txt}</text></g>`;
  const ins = (cls, x, c) => wire(cls, `M${x + 20} 450 L${x + 130} 450 L${x + 186} 478 L${x + 310} 478 M${x + 20} 510 L${x + 130} 510 L${x + 186} 478`, c, 10);
  return svg(`            ${box("gb1", 34)}${box("gb2", 214)}
            ${mot("m1a", 44)}${mot("m1b", 120)}${mot("m2a", 224)}${mot("m2b", 300)}
            <g class="stubs">${stub(60, "#111827")}${stub(84, "#dc2626")}${stub(136, "#111827")}${stub(160, "#dc2626")}${stub(240, "#111827")}${stub(264, "#dc2626")}${stub(316, "#111827")}${stub(340, "#dc2626")}</g>
            ${pillG("gl1", "ฝั่งซ้าย", 262, 66, "#2563eb")}${pillG("gl2", "ฝั่งขวา", 262, 246, "#2563eb")}
            ${wire("w-b1", "M340 100 L440 100 L440 76 L545 76", "#111827")}${wire("w-r1", "M340 130 L440 130 L440 152 L545 152", "#dc2626")}
            ${wire("w-r2", "M340 285 L440 285 L440 256 L545 256", "#dc2626")}${wire("w-b2", "M340 315 L440 315 L440 332 L545 332", "#111827")}
            ${blk("tm1", 46, "M1", 111)}${blk("tm2", 226, "M2", 291)}
            ${inset("inb", 10, "สีดำรวมกับสีดำ")}${ins("inb-w", 10, "#111827")}<g class="inb"><circle cx="196" cy="478" r="9" fill="#111827"/></g>
            ${inset("inr", 370, "สีแดงรวมกับสีแดง")}${ins("inr-w", 370, "#dc2626")}<g class="inr"><circle cx="556" cy="478" r="9" fill="#dc2626"/></g>`);
})();

// ---- s5: M1 / M2 on the board + robot top view ----
const s5 = (() => {
  const bd = photo(335, 70, 1);
  const it = (key, rect, c, text, px, ld) => `<g class="it it-${key}">${ringG("rg", bd.rc(...rect), c, 5)}${pillG("pl", text, px, 420, c, ld)}</g>`;
  const tag = (cls, x, t) => `<g class="${cls}"><rect x="${x}" y="236" width="70" height="52" rx="10" fill="#1d2433" stroke="#fff" stroke-width="3"/><text x="${x + 35}" y="272" text-anchor="middle" class="tg">${t}</text></g>`;
  const gear = `<g class="gear"><circle cx="425" cy="500" r="12" fill="none" stroke="#1d2433" stroke-width="5"/><path d="M425 476 V488 M425 512 V524 M401 500 H413 M437 500 H449 M408 483 L416 491 M434 509 L442 517 M442 483 L434 491 M416 509 L408 517" stroke="#1d2433" stroke-width="5" stroke-linecap="round"/></g>`;
  return svg(`            ${bd.g}
            ${it("m1", [190, 236, 44, 32], "#0f766e", "M1 ซ้าย", 450, [480, 396, 540, 344])}
            ${it("m2", [234, 236, 44, 32], "#7c3aed", "M2 ขวา", 620, [640, 396, 590, 344])}
            <g class="tip-screw">${pillSvg("ขันสกรูให้แน่น", 570, 500, "#1d2433")}${gear}</g>
            <g class="tip-pull">${pillSvg("ลองดึงสายเบา ๆ", 560, 500, "#1d2433")}</g>
            <g class="tip-ok">${pillSvg("สายไม่หลุด ✓", 560, 500, "#16a34a")}</g>
            <g class="rb">${robot()}
              <text x="48" y="440" text-anchor="middle" class="lbl">ซ้าย</text><text x="262" y="440" text-anchor="middle" class="lbl">ขวา</text>
              <text x="155" y="488" text-anchor="middle" class="lbl">มองจากด้านบน</text>
              ${tag("tg-m1", 14, "M1")}${tag("tg-m2", 226, "M2")}</g>`);
})();

// ---- s7: sensors (count + panel) ----
const s7 = (() => {
  const bd = photo(10, 165, 1.15);
  const used = Object.values(CONN).map(([cx, cy]) => ringG("rg uc", bd.rc(cx - 13, cy - 15, 26, 30), "#0f766e", 3)).join("");
  const sens = [0, 1, 2, 3, 4].map((i) => `<g class="sn${i}"><rect x="${478 + i * 44}" y="112" width="38" height="30" rx="6" fill="#374151" stroke="#fff" stroke-width="3"/></g>`).join("");
  return svg(`            ${bd.g}
            <g class="rbt"><rect x="480" y="150" width="210" height="300" rx="22" fill="#bef264" stroke="#1d2433" stroke-width="5"/>${[[452, 170], [452, 350], [688, 170], [688, 350]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="80" rx="8" fill="#1d2433"/>`).join("")}</g>
            <g class="sns">${sens}</g>
            ${pillG("pill-5", "5 ตัว", 585, 60, "#0f766e")}
            <g class="dn-arrow"><path d="M585 456 L585 482 M572 470 L585 484 L598 470" fill="none" stroke="#0f766e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
            ${pillG("pill-down", "หันลงพื้น", 585, 515, "#0f766e")}
            <g class="it it-panel">${ringG("rg", bd.rc(12, 72, 56, 172), "#0f766e", 5)}${pillG("pl", "ช่องเซนเซอร์ 3.3 V", 190, 110, "#0f766e", [110, 134, 62, 238])}</g>
            <g class="it it-a09">${pillG("pl", "ป้ายชื่อ A0 – A9", 190, 110, "#0f766e", [110, 134, 62, 238])}</g>
            <g class="it it-a04">${pillG("pl", "ใช้ A0 – A4", 190, 110, "#16a34a", [110, 134, 62, 238])}${used}</g>`);
})();

// ---- s8: sensors A0 -> A4 ----
const s8 = (() => {
  const bd = photo(250, 170, 1.2);
  const boxes = [0, 1, 2, 3, 4].map((i) => `<rect class="sb${i}" x="${5 + i * 133}" y="16" width="118" height="84" rx="14" fill="#94a3b8" stroke="#1d2433" stroke-width="4"/><text x="${5 + i * 133 + 59}" y="72" text-anchor="middle" class="tg" style="font-size:38px">A${i}</text>`).join("");
  const caps = [["ซ้ายสุด", 64, 0], ["ตัวกลาง", 330, 1], ["ขวาสุด", 596, 2]].map(([t, x, i]) => `<text class="cap${i} lbl" x="${x}" y="134" text-anchor="middle">${t}</text>`).join("");
  const circles = Object.entries(CONN).map(([k, [sx, sy]], i) => { const [cx, cy] = bd.pt(sx, sy); return `<g class="cc${i}"><circle cx="${cx}" cy="${cy}" r="16" fill="${SCOL[i]}" stroke="#fff" stroke-width="3"/><text x="${cx}" y="${cy + 10}" text-anchor="middle" class="tg">${i}</text></g>`; }).join("");
  return svg(`            ${bd.g}
            <g class="sr">${boxes}${caps}</g>
            ${circles}
            ${pillG("pill-order", "ต่อให้ตรงลำดับ", 120, 300, "#1d2433")}
            ${pillG("pill-swap", "ถ้าต่อสลับ", 120, 380, "#dc2626")}
            ${pillG("pill-wrong", "หุ่นเข้าใจผิดข้าง", 125, 450, "#dc2626")}`);
})();

// ================= build =================
const starts = {};
let t = 0;
for (const [id, d] of SCENES) { starts[id] = r2(t); t += d; }
const TOTAL = r2(t);

let html = fs.readFileSync(path.join(here, "index.tpl"), "utf8");
html = html.replaceAll("@@TOTAL@@", String(TOTAL));
for (const [id, d] of SCENES) html = html.replaceAll(`@@S:${id}@@`, String(starts[id])).replaceAll(`@@D:${id}@@`, String(d));
const SVGS = { s2, s3, s4, s5, s7, s8 };
for (const [k, v] of Object.entries(SVGS)) html = html.replace(`@@SVG:${k}@@`, () => v);
const icons = JSON.parse(fs.readFileSync(path.join(here, "icons.json"), "utf8"));
Object.assign(icons, {
  cog: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 20.66-1-1.73"/><path d="M11 10.27 7 3.34"/><path d="m20.66 17-1.73-1"/><path d="m3.34 7 1.73 1"/><path d="M14 12h8"/><path d="M2 12h2"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m17 3.34-1 1.73"/><path d="m11 13.73-4 6.93"/>',
  "circle-dot": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',
  "circle-x": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  "arrow-down": '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  "arrow-left-right": '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
});
html = html.replace("@@ICONS@@", JSON.stringify(icons));
html = html.replace("@@CUE@@", `const CUE = ${JSON.stringify(CUE)};`);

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
