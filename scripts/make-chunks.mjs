// Split voice.json words into 1–2-word subtitle chunks (LAYOUT-RULES 10.4.2) and store them in voice.json → chunks.
// usage: node scripts/make-chunks.mjs videos/<NN-category>/<NN-topic> [join1,join2,...]
// joins: compound words the Thai segmenter splits wrongly (e.g. เมื่อไหร่,ผิดปกติ), glued back together.
// Each whisper word keeps its own time span; its chunks share it in proportion to their length.
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("usage: node scripts/make-chunks.mjs videos/<NN-category>/<NN-topic> [join1,join2,...]");
  process.exit(1);
}
const joins = (process.argv[3] || "").split(",").filter(Boolean);
const MAX = 12;
const seg = new Intl.Segmenter("th", { granularity: "word" });
const latin = (s) => /^[\x00-\x7f]+$/.test(s);

function pieces(text) {
  let parts = [...seg.segment(text.trim())].map((s) => s.segment).filter((s) => s.trim());
  for (const j of joins) {
    for (let i = 0; i < parts.length; i++) {
      let acc = "", k = i;
      while (k < parts.length && acc.length < j.length) acc += parts[k++];
      if (acc === j && k - i > 1) parts.splice(i, k - i, j);
    }
  }
  // "ๆ" never stands alone (LAYOUT-RULES 5)
  parts = parts.reduce((a, p) => (p === "ๆ" && a.length ? (a[a.length - 1] += " ๆ", a) : (a.push(p), a)), []);
  // greedy groups of Thai pieces up to MAX chars; Latin words stay on their own
  const out = [];
  for (const p of parts) {
    const last = out[out.length - 1];
    if (last && !latin(p) && !latin(last) && (last + p).length <= MAX) out[out.length - 1] = last + p;
    else out.push(p);
  }
  return out;
}

const file = path.join(dir, "voice.json");
const voice = JSON.parse(fs.readFileSync(file, "utf8"));
const r2 = (x) => Math.round(x * 100) / 100;
voice.chunks = voice.words.flatMap((w) => {
  const ps = pieces(w.text);
  const total = ps.reduce((n, p) => n + p.length, 0);
  let t = w.start;
  return ps.map((p) => {
    const start = t;
    t += ((w.end - w.start) * p.length) / total;
    return { start: r2(start), end: r2(t), text: p };
  });
});
fs.writeFileSync(file, JSON.stringify(voice, null, 1) + "\n");
console.log(voice.chunks.map((c) => `${c.start}\t${c.text}`).join("\n"));
