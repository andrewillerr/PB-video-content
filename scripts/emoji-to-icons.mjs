// Replace emoji in a video's index.html with inline Lucide line icons (lucide-static).
// usage: node scripts/emoji-to-icons.mjs videos/<NN-category>/<NN-topic> [videos/<NN-category>/<NN-topic> ...]
// Icons are inlined as <svg class="ico"> so they inherit the text colour and size (1em).
// Add new emoji to MAP below; any emoji left unmapped is reported and left in place.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ICONS = path.join(root, "node_modules/lucide-static/icons");

// emoji → [lucide name, tone] · tone adds .ico-warn / .ico-ok for colour
const MAP = {
  "🖥": ["server"],
  "🚧": ["construction"],
  "⚠": ["triangle-alert", "warn"],
  "❌": ["circle-x", "warn"],
  "💥": ["bomb", "warn"],
  "💾": ["database"],
  "⚡": ["zap", "ok"],
  "⏱": ["timer"],
  "⏳": ["hourglass"],
  "📦": ["package"],
  "🔐": ["lock"],
  "🛒": ["shopping-cart"],
  "💳": ["credit-card"],
  "🌐": ["globe"],
  "🔍": ["scan-search"],
  "🛡": ["shield-check"],
  "✨": ["sparkles"],
  "💰": ["wallet"],
  "⚖": ["scale"],
  "💡": ["lightbulb"],
  "🚫": ["ban", "warn"],
  "✓": ["check"],
  "✕": ["x"],
  "➔": ["arrow-right"],
  "📈": ["trending-up"],
  "☁": ["cloud"],
};

const CSS = `
      /* inline Lucide icons (scripts/emoji-to-icons.mjs) */
      .ico {
        display: inline-block;
        width: 1.1em;
        height: 1.1em;
        vertical-align: -0.2em;
        flex: none;
      }
      .ico-warn {
        color: var(--rust);
      }
      .ico-ok {
        color: #2e7d32;
      }
`;

const svgFor = (name, tone) => {
  const raw = fs.readFileSync(path.join(ICONS, `${name}.svg`), "utf8");
  const inner = raw.slice(raw.indexOf(">", raw.indexOf("<svg")) + 1, raw.lastIndexOf("</svg>"));
  const body = inner.replace(/\s*\n\s*/g, "");
  const cls = `ico ico-${name}${tone ? ` ico-${tone}` : ""}`;
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
};

for (const dir of process.argv.slice(2)) {
  const file = path.join(dir, "index.html");
  let html = fs.readFileSync(file, "utf8");
  let count = 0;
  for (const [emoji, [name, tone]] of Object.entries(MAP)) {
    const re = new RegExp(`${emoji}\\uFE0F?`, "gu");
    html = html.replace(re, () => (count++, svgFor(name, tone)));
  }
  if (html.includes('class="ico ') && !html.includes("inline Lucide icons")) html = html.replace(/(\s*<\/style>)/, `${CSS.trimEnd()}$1`);
  fs.writeFileSync(file, html);
  const left = html.match(/[\u{1F300}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu);
  console.log(`${dir}: ${count} icons${left ? ` · unmapped: ${[...new Set(left)].join(" ")}` : ""}`);
}
