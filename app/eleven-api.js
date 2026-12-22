// Dev-server endpoints for the voice step: ElevenLabs makes the voice, local whisper times the subtitles.
// The key stays on the server: vite.config loads .env.local into process.env, where the SDK reads ELEVENLABS_API_KEY.
//   GET  /api/eleven/usage   → { tier, used, limit, resets }   (characters this billing period)
//   GET  /api/eleven/voices  → [{ id, name, category }]
//   POST /api/eleven/voice   { category, slug, script, voiceId } → { folder, audio, lines[] }
//        writes videos/<NN-category>/<NN-slug>/{voice.mp3, voice.json, script.txt} and links shared/
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const exec = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
// category folders follow README "หมวดคลิป" (Knowledge Map order)
const CATEGORY_DIRS = { 1: "01-distributed-db", 2: "02-se-practices", 3: "03-testing", 4: "04-tools", 5: "05-algorithms-ds", 6: "06-architecture", 7: "07-paradigms", 8: "08-security", 9: "09-documentation", 10: "10-network" };
const WHISPER_MODEL = path.join(os.homedir(), ".cache/hyperframes/whisper/models/ggml-large-v3.bin");
let client;
const eleven = () => (client ??= new ElevenLabsClient());

const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(body));
};
const readBody = (req) =>
  new Promise((resolve, reject) => {
    let s = "";
    req.on("data", (c) => (s += c));
    req.on("end", () => {
      try {
        resolve(JSON.parse(s || "{}"));
      } catch (e) {
        reject(e);
      }
    });
  });

// reuse the clip folder for this slug if it exists, otherwise take the category's next number
function clipFolder(category, slug) {
  const catDir = path.join(ROOT, "videos", CATEGORY_DIRS[category]);
  fs.mkdirSync(catDir, { recursive: true });
  const existing = fs.readdirSync(catDir).filter((d) => /^\d\d-/.test(d));
  const same = existing.find((d) => d.slice(3) === slug);
  if (same) return path.join(catDir, same);
  const next = Math.max(0, ...existing.map((d) => Number(d.slice(0, 2)))) + 1;
  return path.join(catDir, `${String(next).padStart(2, "0")}-${slug}`);
}

// whisper word timings → subtitle lines: a new line at a pause (≥ 0.25 s) or once a line reaches ~24 characters
// (LAYOUT-RULES 10.1: one line per phrase, about 24 Thai characters)
function toLines(words) {
  const lines = [];
  let cur = null;
  for (const w of words) {
    const gap = cur ? w.start - cur.end : Infinity;
    if (!cur || gap >= 0.25 || cur.text.trim().length >= 24) {
      cur = { start: w.start, end: w.end, text: w.text };
      lines.push(cur);
    } else {
      cur.end = w.end;
      cur.text += w.text;
    }
  }
  return lines.map((l) => ({ ...l, text: l.text.trim() })).filter((l) => l.text);
}

async function transcribe(mp3) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "voice-"));
  const wav = path.join(tmp, "v.wav");
  await exec("ffmpeg", ["-y", "-v", "error", "-i", mp3, "-ar", "16000", "-ac", "1", wav]);
  await exec("whisper-cli", ["-m", WHISPER_MODEL, "-l", "th", "-f", wav, "-ml", "1", "-sow", "-oj", "-of", path.join(tmp, "v")], { maxBuffer: 16 * 1024 * 1024 });
  const out = JSON.parse(fs.readFileSync(path.join(tmp, "v.json"), "utf8"));
  fs.rmSync(tmp, { recursive: true, force: true });
  return out.transcription.map((s) => ({ start: s.offsets.from / 1000, end: s.offsets.to / 1000, text: s.text })).filter((w) => w.text.trim());
}

export default function elevenApi() {
  return {
    name: "eleven-api",
    configureServer(server) {
      server.middlewares.use("/api/eleven/usage", async (_req, res) => {
        try {
          const s = await eleven().user.subscription.get();
          json(res, 200, { tier: s.tier, used: s.characterCount, limit: s.characterLimit, resets: s.nextCharacterCountResetUnix });
        } catch (e) {
          json(res, 200, { error: e.message });
        }
      });
      server.middlewares.use("/api/eleven/voices", async (_req, res) => {
        try {
          const { voices } = await eleven().voices.search({ pageSize: 100 });
          json(res, 200, voices.map((v) => ({ id: v.voiceId, name: v.name, category: v.category })));
        } catch (e) {
          json(res, 500, { error: e.message });
        }
      });
      server.middlewares.use("/api/eleven/voice", async (req, res) => {
        try {
          if (req.method !== "POST") throw new Error("POST only");
          const { category, slug, script, voiceId } = await readBody(req);
          if (!CATEGORY_DIRS[category]) throw new Error("unknown category");
          if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? "")) throw new Error("slug: a-z 0-9 and - only (e.g. docker-basics)");
          if (!String(script ?? "").trim()) throw new Error("script is empty");
          if (!voiceId) throw new Error("pick a voice");

          const dir = clipFolder(category, slug);
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, "script.txt"), script);
          // eleven_v4 reads the emotion tags ([curious], [pause] …) as delivery cues, not words
          const audio = await eleven().textToSpeech.convert(voiceId, {
            text: script,
            modelId: "eleven_v4",
            voiceSettings: { stability: 0.5, similarityBoost: 0.75 },
          });
          const mp3 = path.join(dir, "voice.mp3");
          await pipeline(Readable.fromWeb(audio), fs.createWriteStream(mp3));

          const words = await transcribe(mp3);
          const lines = toLines(words);
          fs.writeFileSync(path.join(dir, "voice.json"), JSON.stringify({ source: "whisper large-v3", words, lines }, null, 1));
          await exec("node", [path.join(ROOT, "scripts/link-shared.mjs"), path.relative(ROOT, dir)], { cwd: ROOT });
          json(res, 200, { folder: path.relative(ROOT, dir), audio: `/@fs${mp3}?t=${Date.now()}`, lines });
        } catch (e) {
          json(res, 500, { error: e.message });
        }
      });
    },
  };
}
