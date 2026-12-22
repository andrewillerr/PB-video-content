// Mirror every unDraw illustration (original colours) into shared/illustrations/undraw/ for local use.
// usage: node scripts/undraw-sync.mjs        (re-runs skip files already downloaded)
// The folder is git-ignored: unDraw's licence allows use in our videos but not redistributing the set as a pack.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "shared/illustrations/undraw");
fs.mkdirSync(out, { recursive: true });
const UA = { headers: { "User-Agent": "Mozilla/5.0" } };
const get = async (url, as = "text") => {
  for (let tries = 0; tries < 3; tries++) {
    const r = await fetch(url, UA);
    if (r.ok) return as === "json" ? r.json() : r.text();
    await new Promise((ok) => setTimeout(ok, 1000 * (tries + 1)));
  }
  throw new Error(`fetch failed: ${url}`);
};

const html = await get("https://undraw.co/illustrations");
const build = html.match(/"buildId":"([^"]+)"/)[1];
const pages = +html.match(/"totalPages":(\d+)/)[1];
const items = new Map();
for (let p = 1; p <= pages; p++) {
  const data = await get(`https://undraw.co/_next/data/${build}/illustrations${p > 1 ? "/" + p : ""}.json`, "json");
  const text = JSON.stringify(data);
  for (const m of text.matchAll(/"title":"([^"]+)"[^{}]*?"media":"(https:\/\/cdn\.undraw\.co\/illustration\/([^"]+)\.svg)"/g)) {
    const file = m[3].replace(/_[a-z0-9]{4}$/, "") + ".svg";
    items.set(file, { title: m[1], url: m[2], file });
  }
}
console.log(`${items.size} illustrations on ${pages} pages`);

let fetched = 0;
const queue = [...items.values()].filter((it) => !fs.existsSync(path.join(out, it.file)));
const worker = async () => {
  for (let it; (it = queue.shift()); ) {
    fs.writeFileSync(path.join(out, it.file), await get(it.url));
    if (++fetched % 100 === 0) console.log(`  ${fetched} downloaded`);
  }
};
await Promise.all(Array.from({ length: 6 }, worker));
fs.writeFileSync(path.join(out, "index.json"), JSON.stringify([...items.values()].map(({ title, file }) => ({ title, file })), null, 1));
console.log(`done: ${fetched} new, ${items.size} total → shared/illustrations/undraw/`);
