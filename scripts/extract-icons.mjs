// Extract SVGs from tech-stack-icons into plain files.
// usage: node scripts/extract-icons.mjs <light|dark|grayscale> <out-dir> <name> [name...]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [variant, outDir, ...names] = process.argv.slice(2);
if (!variant || !outDir || names.length === 0) {
  console.error("usage: node scripts/extract-icons.mjs <light|dark|grayscale> <out-dir> <name> [name...]");
  process.exit(1);
}
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = fs.readFileSync(path.join(root, "node_modules/tech-stack-icons/dist/index.js"), "utf8");
fs.mkdirSync(outDir, { recursive: true });

for (const name of names) {
  // keys with symbols are quoted in the bundle, e.g. "c++"
  let start = src.indexOf(`${name}:{`);
  if (start < 0) start = src.indexOf(`"${name}":{`);
  if (start < 0) {
    console.warn(`missing: ${name}`);
    continue;
  }
  // the icon's svg block holds light / dark / grayscale strings
  const chunk = src.slice(start, start + 200000);
  const m = chunk.match(new RegExp(`${variant}:(["'\`])((?:\\\\.|(?!\\1).)*)\\1`, "s"));
  if (!m) {
    console.warn(`no ${variant} variant: ${name}`);
    continue;
  }
  const svg = m[2].replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\n/g, "\n");
  fs.writeFileSync(path.join(outDir, `${name}.svg`), svg);
  console.log(`${name}.svg (${variant})`);
}
