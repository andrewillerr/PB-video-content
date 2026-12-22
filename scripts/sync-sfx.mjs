// Write <audio> tags for a video from its sfx-cues.json.
// usage: node scripts/sync-sfx.mjs videos/<NN-category>/<NN-topic>
// sfx-cues.json: { "pop": [0.5, 1.2], "whoosh": [3.6], ... }  (seconds, root timeline)
// The tags replace everything between <!--SFX:start--> and <!--SFX:end--> in index.html.
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("usage: node scripts/sync-sfx.mjs videos/<NN-category>/<NN-topic>");
  process.exit(1);
}
const LEN = { pop: 0.18, whoosh: 0.5, ding: 0.6, tick: 0.06, close: 0.35, open: 0.5, bubble: 0.28, key: 0.035, draw: 0.5, chime: 0.7, buzz: 0.4, sparkle: 0.8, thud: 0.3 };
const VOL = { pop: 0.5, whoosh: 0.4, ding: 0.45, tick: 0.35, close: 0.55, open: 0.6, bubble: 0.35, key: 0.25, draw: 0.3, chime: 0.45, buzz: 0.4, sparkle: 0.4, thud: 0.5 };

const cues = JSON.parse(fs.readFileSync(path.join(dir, "sfx-cues.json"), "utf8"));
const list = Object.entries(cues)
  .flatMap(([sound, times]) => times.map((t) => [sound, Math.round(t * 100) / 100]))
  .sort((a, b) => a[1] - b[1]);
const tags = list.map(
  ([sound, t], i) =>
    `      <audio id="sfx-${String(i + 1).padStart(3, "0")}-${sound}" src="shared/sfx/${sound}.wav" data-start="${t}" data-duration="${LEN[sound]}" data-volume="${VOL[sound]}" data-track-index="${5 + (i % 3)}"></audio>`
);

const file = path.join(dir, "index.html");
const html = fs.readFileSync(file, "utf8");
const re = /(<!--SFX:start-->)[\s\S]*?(\s*<!--SFX:end-->)/;
if (!re.test(html)) {
  console.error("index.html has no <!--SFX:start--> ... <!--SFX:end--> block");
  process.exit(1);
}
fs.writeFileSync(file, html.replace(re, `$1\n${tags.join("\n")}$2`));
console.log(`${dir}: ${tags.length} sound cues`);
