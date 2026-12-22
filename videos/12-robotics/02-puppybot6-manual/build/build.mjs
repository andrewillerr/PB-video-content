// Generates ../index.html + ../sfx-cues.json from index.tpl.
// All timing lives here: scene lengths, per-scene cue offsets, sound cues, voice placement.
// usage (repo root): node videos/12-robotics/02-puppybot6-manual/build/build.mjs
//
// Retiming to the real voice = edit SCENES / CUE / SFX / VOICE below and run again.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const clip = path.dirname(here);
const root = path.resolve(clip, "../../..");

// ---------- voice.mp3 (158.85 s) is cut at the middle of the pauses between scenes ----------
// [scene id, media start, media end, extra reading time after the voice]
const SEGS = [["s1", 0, 8.23, 0.5], ["s2", 8.23, 25.5, 0.8], ["s3", 25.5, 51.19, 0.8], ["s3b", 51.19, 88.07, 0.8], ["s4", 88.07, 106.1, 0.8], ["s5", 106.1, 117.1, 0.8], ["s6", 117.1, 133.93, 0.8], ["s7", 133.93, 146.72, 0.8], ["s8", 146.72, 158.85, 1.5]];
// every silence (>= 0.25 s) found by silencedetect on voice.mp3, media time
const SIL = [[1.99,2.32],[3.42,4.0],[7.9,8.56],[9.2,9.52],[10.92,11.35],[12.48,13.05],[14.77,15.22],[16.43,16.82],[18.23,18.52],[20.61,21.05],[22.91,23.2],[25.19,25.82],[26.55,26.92],[28.05,28.52],[31.66,31.94],[34.49,34.93],[36.33,36.64],[39.14,39.54],[40.98,41.24],[43.75,44.15],[45.49,45.76],[47.35,47.62],[50.91,51.47],[53.18,53.51],[57.78,58.16],[59.89,60.15],[61.35,61.6],[62.88,63.15],[65.3,65.59],[68.91,69.3],[71.12,71.42],[72.9,73.18],[74.62,74.94],[76.66,76.92],[84.14,84.49],[87.76,88.38],[89.13,89.39],[94.17,94.55],[95.91,96.18],[97.28,97.59],[99.43,99.73],[100.17,100.5],[101.96,102.25],[105.83,106.38],[107.06,107.34],[108.08,108.46],[111.67,112.06],[112.96,113.26],[115.17,115.44],[116.85,117.35],[119.58,119.92],[123.22,123.54],[127.15,127.42],[130.46,130.78],[133.72,134.14],[134.66,134.96],[139.07,139.36],[146.46,146.97],[147.32,147.69],[148.37,148.67],[153.21,153.71],[154.74,155.04],[158.57,158.85]];
const SCENES = SEGS.map(([id, a, b, tail]) => [id, Math.round((b - a + tail) * 100) / 100]);

// ---------- cue offsets, seconds from each scene's start (= media time - segment start) ----------
// scenes kept from the first recording: cues are scaled by (new segment length / old segment length)
const OLD = {
  s1: { len: 8.37, c: { arrow: 0.4, board: 0.9, robot: 2.5, road: [6.85, 7.05, 7.25, 7.45, 7.65, 7.85] } },
  s2: { len: 17.45, c: { head: 0.4, step: 0.5, card: 1.4, c1: 4.9, c2: 7.2, c3: 8.8, c4: 10.5, c5: 13.0, c6: 15.2 } },
  s4: { len: 18.86, c: { head: 0.4, step: 0.5, win: 1.3, ha: 6.55, hb: 8.3, hc: 9.9, hd: 12.95, setup: 15.5, loop: 16.85 } },
  s5: { len: 10.79, c: { head: 0.4, step: 0.5, r1: 2.4, r2: 3.9, r3: 5.8, r4: 7.0, r5: 8.2, done: 10.0 } },
  s6: { len: 17.35, c: { head: 0.4, step: 0.5, t1: 2.95, t2: 6.8, t3: 10.65, t4: 14.05, t5: 15.55 } },
  s7: { len: 13.19, c: { head: 0.4, step: 0.5, field: 1.2, cells: 2.4, chip1: 3.9, chip2: 5.7, run: 5.8, chip3: 7.7, turn: 9.4, fn: 10.9 } },
  s8: { len: 11.89, c: { head: 0.4, b1: 1.1, b2: 2.7, b3: 4.45, b4: 5.05, cta: 6.9, url: 10.25 } },
};
const segLen = Object.fromEntries(SEGS.map(([id, a, b]) => [id, b - a]));
const r2 = (x) => Math.round(x * 100) / 100;
const scaled = {};
for (const [id, { len, c }] of Object.entries(OLD)) {
  const f = segLen[id] / len;
  scaled[id] = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Array.isArray(v) ? v.map((x) => r2(x * f)) : r2(v * f)]));
}
const CUE = {
  ...scaled,
  // step 2a (media 25.5-51.19): colours + where they plug in on the real board photo
  s3: { head: 1.2, step: 0.4, card: 3.0, chip1: 5.05, chip2: 5.5, chip3: 5.8, red: 9.55, green: 14.1, blue: 18.7, tag1: 23.7, tag2: 24.7 },
  // step 2b (media 51.19-88.07): position of every port on the robot seen from above
  s3b: { head: 0.5, step: 0.4, card: 1.0, front: 4.9, back: 7.1, chipR: 9.0, a02: 12.05, side: 14.3, a35: 18.2, chipG: 20.2, s1: 22.1, s2: 23.8, chipB: 25.7, m1: 28.7, m2: 29.7, m3: 31.5, m4: 32.3, all: 33.4 },
};

// ---------- sound cues: [sound, scene, offset] (offset from scene start) ----------
const SFX = [
  ...CUE.s1.road.map((t) => ["tick", "s1", t]),
  ["pop", "s2", CUE.s2.card], ...["c1", "c2", "c3", "c4", "c5", "c6"].map((k) => ["pop", "s2", CUE.s2[k]]),
  ["pop", "s3", CUE.s3.card], ["pop", "s3", CUE.s3.chip1], ["pop", "s3", CUE.s3.chip2], ["pop", "s3", CUE.s3.chip3], ["pop", "s3", CUE.s3.red], ["pop", "s3", CUE.s3.green], ["pop", "s3", CUE.s3.blue], ["tick", "s3", CUE.s3.tag1], ["tick", "s3", CUE.s3.tag2],
  ["pop", "s3b", CUE.s3b.card], ["ding", "s3b", CUE.s3b.front], ["tick", "s3b", CUE.s3b.back], ["pop", "s3b", CUE.s3b.chipR], ...[0, 0.7, 1.4].map((d) => ["tick", "s3b", CUE.s3b.a02 + 0.1 + d]), ...[0, 0.6, 1.2].map((d) => ["tick", "s3b", CUE.s3b.a35 + 0.1 + d]),
  ["pop", "s3b", CUE.s3b.chipG], ["tick", "s3b", CUE.s3b.s1], ["tick", "s3b", CUE.s3b.s2], ["pop", "s3b", CUE.s3b.chipB], ...["m1", "m2", "m3", "m4"].map((k) => ["tick", "s3b", CUE.s3b[k]]), ["sparkle", "s3b", CUE.s3b.all],
  ["pop", "s4", CUE.s4.win], ["pop", "s4", CUE.s4.ha], ["pop", "s4", CUE.s4.hb], ["pop", "s4", CUE.s4.hc], ["ding", "s4", CUE.s4.hd], ["pop", "s4", CUE.s4.setup], ["pop", "s4", CUE.s4.loop],
  ...["r1", "r2", "r3", "r4", "r5"].map((k) => ["tick", "s5", CUE.s5[k]]), ["ding", "s5", CUE.s5.done], ["sparkle", "s5", CUE.s5.done],
  ...["t1", "t2", "t3", "t4", "t5"].map((k) => ["pop", "s6", CUE.s6[k]]),
  ["pop", "s7", CUE.s7.field], ["tick", "s7", CUE.s7.cells], ["pop", "s7", CUE.s7.chip1], ["draw", "s7", CUE.s7.run], ["pop", "s7", CUE.s7.chip2], ["pop", "s7", CUE.s7.chip3],
  ["ding", "s7", CUE.s7.turn], ["draw", "s7", CUE.s7.turn + 0.5], ["pop", "s7", CUE.s7.fn],
  ...["b1", "b2", "b3", "b4"].map((k) => ["tick", "s8", CUE.s8[k]]), ["pop", "s8", CUE.s8.cta], ["ding", "s8", CUE.s8.url], ["sparkle", "s8", CUE.s8.cta],
];

// ---------- voice ----------
// null = no voice yet (silent draft). Otherwise an array of { src, start, duration, mediaStart? } audio segments.
const VOICE = SEGS.map(([id, a, b]) => ({ src: "voice.mp3", id, duration: r2(b - a), mediaStart: a }));
// pauses in the voice (mascot stops "talking"): null = derive from scene tails
let QUIET = null;

// ---------- build ----------
const starts = {};
let t = 0;
for (const [id, d] of SCENES) { starts[id] = Math.round(t * 100) / 100; t += d; }
const TOTAL = Math.round(t * 100) / 100;

let html = fs.readFileSync(path.join(here, "index.tpl"), "utf8");
html = html.replaceAll("@@TOTAL@@", String(TOTAL));
for (const [id, d] of SCENES) {
  html = html.replaceAll(`@@S:${id}@@`, String(starts[id])).replaceAll(`@@D:${id}@@`, String(d));
}
const icons = JSON.parse(fs.readFileSync(path.join(here, "icons.json"), "utf8"));
Object.assign(icons, {
  plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  "clipboard-check": '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  "rotate-cw": '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
});
html = html.replace("@@ICONS@@", JSON.stringify(icons));
html = html.replace("@@CUE@@", `const CUE = ${JSON.stringify(CUE)};`);

if (!QUIET) {
  QUIET = [];
  SEGS.forEach(([id, a, b, tail]) => {
    const T0 = starts[id];
    QUIET.push([r2(T0 + (b - a)), r2(T0 + (b - a) + tail)]);
    SIL.filter(([s, e]) => s >= a && e <= b).forEach(([s, e]) => QUIET.push([r2(T0 + s - a), r2(T0 + e - a)]));
  });
  QUIET.sort((x, y) => x[0] - y[0]);
}
const quiet = QUIET ?? SCENES.map(([id, d], i) => {
  const end = starts[id] + d;
  const next = i + 1 < SCENES.length ? starts[SCENES[i + 1][0]] + 0.25 : end;
  return [Math.round((end - 1.3) * 100) / 100, Math.round(next * 100) / 100];
});
html = html.replace("@@QUIET@@", `const QUIET = ${JSON.stringify(quiet)};`);

VOICE.forEach((v) => { v.start = starts[v.id]; });
const voice = VOICE
  ? VOICE.map((v, i) => `      <audio id="voice${i + 1}" src="${v.src}" data-start="${v.start}" data-duration="${v.duration}"${v.mediaStart ? ` data-media-start="${v.mediaStart}"` : ""} data-track-index="9" data-volume="1"></audio>`).join("\n")
  : "";
html = html.replace("@@VOICE@@", voice);

fs.writeFileSync(path.join(clip, "index.html"), html);

const cues = {};
for (const [sound, sid, off] of SFX) (cues[sound] ??= []).push(Math.round((starts[sid] + off) * 100) / 100);
for (const [id] of SCENES.slice(1)) (cues.whoosh ??= []).push(Math.round((starts[id] - 0.4) * 100) / 100);
for (const k of Object.keys(cues)) cues[k].sort((a, b) => a - b);
fs.writeFileSync(path.join(clip, "sfx-cues.json"), JSON.stringify(cues, null, 2));

execFileSync("node", [path.join(root, "scripts/sync-sfx.mjs"), path.relative(root, clip)], { cwd: root, stdio: "inherit" });
console.log("built", path.relative(root, clip), "total", TOTAL, "s", JSON.stringify(starts));
