// Generates ../index.html + ../sfx-cues.json from index.tpl.
// usage (repo root): node videos/12-robotics/04-assemble/build/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const clip = path.dirname(here);
const root = path.resolve(clip, "../../..");
const r2 = (x) => Math.round(x * 100) / 100;

// voice.mp3 (75.08 s) is cut in the middle of the pauses between scenes
// [scene id, media start, media end, extra reading time after the voice]
const SEGS = [["s1", 0, 9.86, 0.5], ["s2", 9.86, 25.28, 0.8], ["s3", 25.28, 36.35, 0.8], ["s4", 36.35, 49.67, 0.8], ["s5", 49.67, 64.57, 0.8], ["s6", 64.57, 75.08, 1.5]];
// silences (>= 0.25 s) found by silencedetect on voice.mp3, media time
const SIL = [[1.49,2.07],[3.05,3.31],[4.01,4.74],[5.46,5.81],[6.87,7.24],[8.26,8.51],[9.49,10.22],[11.81,12.35],[14.62,15.15],[18.88,19.41],[20.19,20.44],[21.68,22.18],[22.89,23.15],[24.97,25.58],[27.89,28.4],[32.34,32.83],[33.33,33.6],[36.12,36.58],[37.12,37.4],[41.04,41.53],[45.25,45.69],[49.38,49.96],[50.76,51.04],[51.77,52.03],[55.92,56.38],[57.79,58.06],[64.27,64.88],[67.53,67.89],[68.78,69.44]];
const SCENES = SEGS.map(([id, a, b, tail]) => [id, r2(b - a + tail)]);

// cue offsets, seconds from each scene's start (= media time - segment start)
const CUE = {
  s1: { ten: 2.1, hook: 3.3, title: 4.9, row1: 6.0, row2: 7.3, row3: 8.6 },
  s2: { head: 0.36, step: 0.5, card: 0.45, c1: 2.5, c2: 5.3, c3: 9.55, c4: 12.32 },
  s3: { head: 0.3, step: 0.4, card: 0.35, c1: 3.12, c2: 7.55 },
  s4: { head: 0.1, step: 0.2, card: 0.1, c1: 0.5, c2: 5.18, c3: 9.34 },
  s5: { head: 0.3, step: 0.4, card: 0.35, c1: 1.37, c2: 6.71, c3: 8.4, c4: 10.3 },
  s6: { head: 0.3, card: 0.35, next: 2.4, cta: 5.0, url: 8.4 },
};

const SFX = [
  ["ding", "s1", CUE.s1.hook], ["pop", "s1", CUE.s1.title], ["tick", "s1", CUE.s1.row1], ["tick", "s1", CUE.s1.row2], ["tick", "s1", CUE.s1.row3],
  ["pop", "s2", CUE.s2.card], ...["c1", "c2", "c3", "c4"].map((k) => ["tick", "s2", CUE.s2[k]]),
  ["pop", "s3", CUE.s3.card], ...["c1", "c2"].map((k) => ["tick", "s3", CUE.s3[k]]),
  ["pop", "s4", CUE.s4.card], ...["c1", "c2", "c3"].map((k) => ["tick", "s4", CUE.s4[k]]),
  ["pop", "s5", CUE.s5.card], ...["c1", "c2", "c3", "c4"].map((k) => ["tick", "s5", CUE.s5[k]]),
  ["pop", "s6", CUE.s6.card], ["sparkle", "s6", CUE.s6.card], ["pop", "s6", CUE.s6.next], ["pop", "s6", CUE.s6.cta], ["ding", "s6", CUE.s6.url],
];

const VOICE = SEGS.map(([id, a, b]) => ({ src: "voice.mp3", id, duration: r2(b - a), mediaStart: a }));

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
  "circle-help": '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  cog: '<path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/><path d="M12 2v2"/><path d="M12 22v-2"/><path d="m17 20.66-1-1.73"/><path d="M11 10.27 7 3.34"/><path d="m20.66 17-1.73-1"/><path d="m3.34 7 1.73 1"/><path d="M14 12h8"/><path d="M2 12h2"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m17 3.34-1 1.73"/><path d="m11 13.73-4 6.93"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  "circle-dot": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',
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
