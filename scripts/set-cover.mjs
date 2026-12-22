// Pick a cover frame from a clip's render and embed it as the MP4's cover art (attached_pic), no re-encode.
// usage: node scripts/set-cover.mjs videos/<NN-category>/<NN-topic> [seconds]
// No seconds = the default cover: frame 0, which every clip designs as its cover (LAYOUT-RULES 11).
// Writes <clip>/renders/cover.jpg and rewrites the delivery MP4 (shortest name in renders/) with the cover inside.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [dir, at] = process.argv.slice(2);
if (!dir) {
  console.error("usage: node scripts/set-cover.mjs videos/<NN-category>/<NN-topic> [seconds]");
  process.exit(1);
}
const renders = path.join(dir, "renders");
const mp4s = fs.existsSync(renders) ? fs.readdirSync(renders).filter((f) => f.endsWith(".mp4")) : [];
if (!mp4s.length) throw new Error(`no MP4 in ${renders}: render the clip first`);
const video = path.join(renders, mp4s.sort((a, b) => a.length - b.length)[0]);

const t = at === undefined ? 0 : Number(at);
if (!(t >= 0)) throw new Error(`bad time "${at}"`);

const cover = path.join(renders, "cover.jpg");
const tmp = video.replace(/\.mp4$/, ".cover-tmp.mp4");
execFileSync("ffmpeg", ["-y", "-v", "error", "-ss", String(t), "-i", video, "-frames:v", "1", "-q:v", "2", cover]);
// keep only the original video + audio streams (drop an older cover), add the new one as attached_pic
execFileSync("ffmpeg", ["-y", "-v", "error", "-i", video, "-i", cover, "-map", "0:V", "-map", "0:a?", "-map", "1", "-c", "copy", "-c:v:1", "mjpeg", "-disposition:v:1", "attached_pic", tmp]);
fs.renameSync(tmp, video);
console.log(`${cover} (t = ${t.toFixed(2)} s) embedded in ${video}`);
