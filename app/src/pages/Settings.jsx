import { useEffect, useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { Btn, Card, Chip, Meta, PageHead, SectionTitle, field } from "../ui.jsx";

// Draft: values live in this page's state only. Keys will be written to .env by the local API later,
// never to localStorage, so a key pasted here is gone on reload.
const GROUPS = [
  {
    title: "AI วิเคราะห์เนื้อหา", note: "ใช้ Claude Code ที่ล็อกอินในเครื่อง (claude -p) จึงไม่ต้องใส่ key ใส่ key เฉพาะถ้าจะย้ายไปเรียก API ตรง",
    claude: true,
    fields: [
      { id: "anthropicKey", label: "Anthropic API key (ไม่บังคับ)", secret: true, placeholder: "sk-ant-…", optional: true },
      { id: "model", label: "โมเดล", options: ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"] },
    ],
  },
  {
    title: "เสียงพากย์ (ElevenLabs)", note: "สร้าง voice.mp3 จากซับ ส่วนเวลาซับใช้ whisper ในเครื่อง ไม่ต้องใช้คีย์",
    fields: [
      { id: "elevenKey", label: "ElevenLabs API key", secret: true },
      { id: "voiceId", label: "Voice ID (เสียงโคลนของช่อง)" },
    ],
  },
  {
    title: "Facebook Reels + Instagram Reels (Meta Graph API)", note: "โพสต์ Reels ผ่าน Facebook Page · Instagram ต้องเป็นบัญชี Business ที่ผูกกับ Page",
    fields: [
      { id: "metaAppId", label: "App ID" },
      { id: "metaAppSecret", label: "App secret", secret: true },
      { id: "pageId", label: "Facebook Page ID" },
      { id: "pageToken", label: "Page access token", secret: true },
      { id: "igUserId", label: "Instagram Business account ID" },
    ],
  },
  {
    title: "YouTube Shorts (YouTube Data API v3)", note: "อัปโหลดแบบ OAuth ของช่อง ตั้งเวลาโพสต์ได้ด้วย privacy = private + publishAt",
    fields: [
      { id: "ytClientId", label: "OAuth client ID" },
      { id: "ytClientSecret", label: "OAuth client secret", secret: true },
      { id: "ytRefreshToken", label: "Refresh token", secret: true },
      { id: "ytChannelId", label: "Channel ID" },
    ],
  },
  {
    title: "TikTok (Content Posting API)",
    fields: [
      { id: "tiktokClientKey", label: "Client key" },
      { id: "tiktokClientSecret", label: "Client secret", secret: true },
      { id: "tiktokToken", label: "Access token", secret: true },
    ],
  },
];

const BRAND = [
  { id: "name", label: "ชื่อที่แสดง", value: "พานทอง" },
  { id: "handle", label: "Handle / ลายน้ำ", value: "@p.the.dev" },
  { id: "brandTag", label: "แฮชแท็กแบรนด์ (ใส่ทุกโพสต์)", value: "#pthedev" },
  { id: "cta", label: "ประโยคปิดท้าย", value: "เซฟไว้ก่อน แล้วติดตามสายเดฟไปด้วยกัน" },
];

function Secret({ value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex gap-2">
      <input className={field} type={show ? "text" : "password"} autoComplete="off" value={value} placeholder={placeholder} onChange={onChange} />
      <button type="button" aria-label={show ? "ซ่อน" : "แสดง"} className="grid w-10 shrink-0 cursor-pointer place-items-center rounded-[10px] border-[1.5px] border-line text-ink" onClick={() => setShow(!show)}>
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}

// is the local Claude Code CLI reachable through the dev server (app/claude-api.js)?
function ClaudeStatus() {
  const [st, setSt] = useState(null);
  useEffect(() => {
    fetch("/api/claude/status").then((r) => r.json()).then(setSt).catch(() => setSt({ ok: false }));
  }, []);
  if (!st) return <Chip>กำลังเช็ก Claude Code…</Chip>;
  return st.ok ? <Chip tone="ink">เชื่อม Claude Code แล้ว · {st.version}</Chip> : <Chip tone="warn">ไม่เจอ Claude Code: เปิดแอปด้วย npm run app และล็อกอิน claude ในเครื่องก่อน</Chip>;
}

export default function Settings() {
  const [vals, setVals] = useState(() => Object.fromEntries([...BRAND.map((b) => [b.id, b.value]), ["model", "claude-sonnet-5-5"]]));
  const set = (id) => (e) => setVals((v) => ({ ...v, [id]: e.target.value }));
  return (
    <>
      <PageHead meta="ร่าง UI · ยังไม่บันทึก" title="ตั้งค่า" lead="API key ที่ flow สร้างคลิปต้องใช้ (ส่วน AI ใช้ Claude Code ในเครื่อง ไม่ต้องใช้ key) ตอนนี้ค่าอยู่แค่ในหน้านี้ รีโหลดแล้วหาย ตอนต่อ API จริงจะเก็บใน .env ของเครื่อง ไม่เก็บในเบราว์เซอร์" />

      {GROUPS.map((g) => {
        const keyed = g.fields.filter((f) => !f.options && !f.optional);
        const filled = keyed.filter((f) => vals[f.id]?.trim()).length, need = keyed.length;
        return (
          <section key={g.title} className="mt-10 first-of-type:mt-0">
            <SectionTitle aside={g.claude ? <ClaudeStatus /> : <Chip tone={filled === need ? "ink" : "warn"}>{filled}/{need} ช่อง</Chip>}>{g.title}</SectionTitle>
            {g.note && <p className="-mt-2 mb-3 text-sm text-subtle">{g.note}</p>}
            <div className="grid gap-3 sm:grid-cols-2">
              {g.fields.map((f) => (
                <label key={f.id}>
                  <Meta>{f.label}</Meta>
                  {f.options ? (
                    <select className={field} value={vals[f.id]} onChange={set(f.id)}>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : f.secret ? (
                    <Secret value={vals[f.id] ?? ""} onChange={set(f.id)} placeholder={f.placeholder} />
                  ) : (
                    <input className={field} value={vals[f.id] ?? ""} placeholder={f.placeholder} onChange={set(f.id)} />
                  )}
                </label>
              ))}
            </div>
          </section>
        );
      })}

      <SectionTitle aside="ใช้กับทุกโพสต์และทุกคลิป">Personal brand</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        {BRAND.map((b) => (
          <label key={b.id}>
            <Meta>{b.label}</Meta>
            <input className={field} value={vals[b.id]} onChange={set(b.id)} />
          </label>
        ))}
      </div>

      <Card className="mt-10 flex flex-wrap items-center gap-4">
        <KeyRound />
        <span className="grow">ปุ่มทดสอบการเชื่อมต่อและบันทึกจะใช้ได้เมื่อมี local API</span>
        <Btn disabled>ทดสอบการเชื่อมต่อ</Btn>
        <Btn main disabled>บันทึก</Btn>
      </Card>
    </>
  );
}
