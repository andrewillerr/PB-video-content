// Dev-server endpoints that run the local Claude Code CLI (`claude -p`), so the app uses the account already
// logged in on this machine and needs no API key. Only active under `npm run app` (Vite dev server).
// Claude renders and posts; it writes no content (the creator's script and voice are the content).
//   GET  /api/claude/status   → { ok, version }
//   GET  /api/claude/usage    → { session: { pct, resets }, week: { pct, resets } }
//   POST /api/claude/video    { folder, outfit, background, stage } → starts Claude building + rendering the clip
//   GET  /api/claude/video?folder=videos/… → { status: idle|running|done|error, log[], render }
import fs from "node:fs";
import path from "node:path";
import { execFile, spawn } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const STAGES = { desk: "นั่งโต๊ะไมค์ + ไม้ชี้ (แบบ videos/04-tools/04-logging)", stand: "ยืนล่างซ้าย + ไม้ชี้" };
// one job per clip folder; lives as long as the dev server, the log is also kept in <clip>/generate.log
const jobs = new Map();

const videoPrompt = ({ folder, outfit, background, stage }) => `สร้างคลิป v2 ของ @p.the.dev ในโฟลเดอร์ ${folder} ให้เสร็จจนได้ไฟล์ MP4

ในโฟลเดอร์มี voice.mp3 (เสียงพากย์) · voice.json (เวลาทีละคำและทีละบรรทัดจาก whisper) · script.txt (script ต้นฉบับของผู้สร้าง) และลิงก์ shared แล้ว
- เนื้อหาทั้งหมดมาจาก script.txt เท่านั้น ห้ามแต่งข้อความหรือข้อมูลเพิ่ม ข้อความในกล่องคำพูดตรงกับที่พากย์
- ตัวละคร: buildCharacter ชุด "${outfit}" ทั้งคลิป · ท่า/ฉาก: ${STAGES[stage] ?? stage} · ฉากหลัง: shared/backgrounds/${background}
- ทำตาม CLAUDE.md, LAYOUT-RULES.md และขั้นตอน "เริ่มคลิป v2 ใหม่" ใน CONTENT-TRACKER.md ใช้คลิปที่ render แล้วใน videos/ เป็นแบบอย่าง
- ตั้งเวลาฉากตาม voice.json และช่วงเงียบของ voice.mp3 ใส่เสียงประกอบผ่าน sfx-cues.json + scripts/sync-sfx.mjs
- shared/runtime/theme.css มี class ของตัวเองอยู่แล้ว (เช่น .node มี margin -84px และ z-index 3) อย่าตั้งชื่อ class ซ้ำกับใน theme.css
- รัน npm run check -- ${folder} จนไม่มี error และดู snapshot ทุกฉาก เทียบตำแหน่งจริงกับที่ตั้งไว้ใน CSS
- render: npx --yes hyperframes@0.8.207 render ${folder} -o ${folder}/renders/${path.basename(folder).slice(3)}.mp4
- หลัง render รอบแรก ทำตาม docs/render-recheck.md ทุกข้อ (ดูเฟรมจาก MP4 จริง แก้ แล้ว render ใหม่ + ฝังหน้าปก)
- เพิ่มแถวคลิปใน CONTENT-TRACKER.md ตอนจบ`;

// stream-json events → short log lines: Claude's own words and which tool it ran
const logLines = (event) => {
  if (event.type === "result") return [event.is_error ? `error: ${event.result}` : "เสร็จ"];
  if (event.type !== "assistant") return [];
  return event.message.content.flatMap((c) =>
    c.type === "text" ? [c.text.trim()] : c.type === "tool_use" ? [`▸ ${c.name} ${c.input.description ?? c.input.file_path ?? c.input.command ?? c.input.skill ?? ""}`.trim()] : []
  );
};

function startVideo(opts) {
  const job = { status: "running", log: [] };
  jobs.set(opts.folder, job);
  const logFile = path.join(ROOT, opts.folder, "generate.log");
  fs.writeFileSync(logFile, "");
  const add = (line) => {
    job.log.push(line);
    fs.appendFileSync(logFile, line + "\n");
  };
  const child = spawn(
    "claude",
    ["-p", videoPrompt(opts), "--output-format", "stream-json", "--verbose", "--permission-mode", "acceptEdits",
      "--allowedTools", "Read", "Write", "Edit", "Glob", "Grep", "Skill", "Bash(npm run *)", "Bash(npx *)", "Bash(node *)", "Bash(ffmpeg *)", "Bash(ffprobe *)", "Bash(ls *)", "Bash(mkdir *)", "Bash(git status*)"],
    { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] }
  );
  let buf = "";
  child.stdout.on("data", (d) => {
    buf += d;
    const parts = buf.split("\n");
    buf = parts.pop();
    for (const p of parts) {
      try {
        logLines(JSON.parse(p)).filter(Boolean).forEach(add);
      } catch {}
    }
  });
  child.stderr.on("data", (d) => add(String(d).trim()));
  child.on("close", (code) => {
    job.render = renderOf(opts.folder);
    job.status = code === 0 && job.render ? "done" : "error";
    if (job.status === "error") add(code === 0 ? "จบแล้วแต่ไม่พบไฟล์ใน renders/" : `claude ออกด้วยรหัส ${code}`);
  });
}

const renderOf = (folder) => {
  const dir = path.join(ROOT, folder, "renders");
  const [mp4] = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".mp4")).sort((a, b) => a.length - b.length) : [];
  return mp4 && `/@fs${path.join(dir, mp4)}`;
};

const run = (args, timeout) =>
  new Promise((resolve, reject) =>
    execFile("claude", args, { timeout, maxBuffer: 4 * 1024 * 1024 }, (err, stdout, stderr) => (err ? reject(new Error(stderr || err.message)) : resolve(stdout)))
  );

// "Current session: 60% used · resets Oct 28 at 2:49pm (Asia/Bangkok)"
const limit = (text, label) => {
  const m = text.match(new RegExp(label + "[^:]*:\\s*(\\d+)% used(?:\\s*·\\s*resets ([^\\n]+))?"));
  return m ? { pct: Number(m[1]), resets: m[2]?.trim() ?? "" } : null;
};

export default function claudeApi() {
  return {
    name: "claude-api",
    configureServer(server) {
      server.middlewares.use("/api/claude/status", async (_req, res) => {
        res.setHeader("content-type", "application/json");
        try {
          res.end(JSON.stringify({ ok: true, version: (await run(["--version"], 10000)).trim() }));
        } catch (e) {
          res.end(JSON.stringify({ ok: false, error: e.message }));
        }
      });
      server.middlewares.use("/api/claude/usage", async (_req, res) => {
        res.setHeader("content-type", "application/json");
        try {
          const out = JSON.parse(await run(["-p", "/usage", "--output-format", "json"], 60000));
          const text = String(out.result ?? "");
          res.end(JSON.stringify({ session: limit(text, "Current session"), week: limit(text, "Current week") }));
        } catch (e) {
          res.end(JSON.stringify({ error: e.message }));
        }
      });
      server.middlewares.use("/api/claude/video", async (req, res) => {
        res.setHeader("content-type", "application/json");
        try {
          if (req.method === "POST") {
            let s = "";
            for await (const c of req) s += c;
            const opts = JSON.parse(s);
            // folder comes from the voice step; only accept a real clip folder inside videos/
            if (!/^videos\/\d\d-[a-z0-9-]+\/\d\d-[a-z0-9-]+$/.test(opts.folder ?? "") || !fs.existsSync(path.join(ROOT, opts.folder, "voice.json"))) throw new Error("ยังไม่มีเสียง + ซับของคลิปนี้");
            if (jobs.get(opts.folder)?.status === "running") throw new Error("กำลังสร้างคลิปนี้อยู่แล้ว");
            startVideo(opts);
          }
          const folder = new URL(req.url, "http://x").searchParams.get("folder") ?? "";
          const job = jobs.get(folder);
          const render = /^videos\//.test(folder) ? renderOf(folder) : undefined;
          res.end(JSON.stringify(job ?? { status: render ? "done" : "idle", log: [], render }));
        } catch (e) {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: e.message }));
        }
      });
    },
  };
}
