// Give a video one relative symlink <clip>/shared -> repo shared/ (fonts, sfx, icons, character, illustrations, runtime).
// usage: node scripts/link-shared.mjs videos/<NN-category>/<NN-topic> [...]   (no args = every video)
// index.html uses "shared/fonts/…", "shared/icons/light/…"; the renderer follows the link. HyperFrames
// only serves files inside the clip folder and lint rejects "../" paths, hence the link.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
// every folder under videos/ that holds an index.html (videos/NN-category/NN-topic/)
const findVideos = (rel) =>
  fs.readdirSync(path.join(root, rel), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("."))
    .flatMap((e) => {
      const d = path.join(rel, e.name);
      return fs.existsSync(path.join(root, d, "index.html")) ? [d] : findVideos(d);
    });
const dirs = process.argv.length > 2 ? process.argv.slice(2) : findVideos("videos");

for (const dir of dirs) {
  const clip = path.join(root, dir);
  const target = path.join(clip, "shared");
  const rel = path.relative(clip, path.join(root, "shared"));
  const st = fs.lstatSync(target, { throwIfNoEntry: false });
  if (st?.isSymbolicLink() && fs.readlinkSync(target) === rel) {
    console.log(`${dir}/shared: already linked`);
    continue;
  }
  if (st && !st.isSymbolicLink()) {
    console.warn(`${dir}/shared: kept — a real folder is in the way`);
    continue;
  }
  if (st) fs.unlinkSync(target); // stale link, e.g. after the folder moved
  fs.symlinkSync(rel, target);
  console.log(`${dir}/shared -> ${rel}`);
}
