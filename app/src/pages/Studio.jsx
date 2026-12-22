import { useEffect, useState } from "react";
import { Mic, Trash2, Video } from "lucide-react";
import { BACKGROUNDS, OUTFITS, categories, clips } from "../data.js";
import OutfitPreview from "../OutfitPreview.jsx";
import { Btn, Card, Chip, Meta, PageHead, SectionTitle, field } from "../ui.jsx";

// The pipeline: the creator writes the script (all content is theirs) → ElevenLabs voice + whisper subtitles
// (live, app/eleven-api.js) → render → post. Claude only renders and posts; render and posting are still placeholders.

const STEPS = ["Script + เสียง", "วิดีโอ", "โพสต์"];
const BRAND_TAG = "#pthedev";

// brand logos (Simple Icons paths): lucide-react ships no brand marks
const brand = (d) => (p) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 18} height={p.size ?? 18} fill="currentColor" aria-hidden>
    <path d={d} />
  </svg>
);
const Facebook = brand("M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z");
const Instagram = brand("M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077");
const TikTok = brand("M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z");
const YouTube = brand("M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z");
const PLATFORMS = [
  { id: "facebook", label: "Facebook Reels", icon: Facebook },
  { id: "instagram", label: "Instagram Reels", icon: Instagram },
  { id: "tiktok", label: "TikTok", icon: TikTok },
  { id: "youtube", label: "YouTube Shorts", icon: YouTube },
];
// datetime-local values are local time without a zone: "2026-10-28T19:00"
const localNow = (d = new Date()) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
const nextHour = () => {
  const d = new Date();
  d.setHours(d.getHours() + 1, 0, 0, 0);
  return localNow(d);
};

// folder names as typed: "OSI 7_Layer" → "osi-7-layer"; a trailing "-" stays while typing and is trimmed on send
const toSlug = (v) => v.toLowerCase().replace(/[\s_]+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-/, "");

const ts = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${(s % 60).toFixed(1).padStart(4, "0")}`;

function Stepper({ step, setStep, done }) {
  return (
    <ol className="mb-10 grid gap-2 sm:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s}>
          <button
            type="button"
            onClick={() => setStep(i)}
            disabled={i > done}
            aria-current={step === i ? "step" : undefined}
            className="flex w-full cursor-pointer items-center gap-2 rounded-[10px] border-2 border-ink bg-card px-3 py-2 text-left font-bold text-ink disabled:cursor-default disabled:opacity-40 aria-[current=step]:bg-ink aria-[current=step]:text-paper"
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-pop text-sm text-[#161a3a]">{i + 1}</span>
            {s}
          </button>
        </li>
      ))}
    </ol>
  );
}

function VoiceStep({ draft, set, next }) {
  const [voices, setVoices] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("/api/eleven/voices")
      .then((r) => r.json())
      .then((v) => (Array.isArray(v) ? (setVoices(v), !draft.voiceId && v[0] && set({ voiceId: (v.find((x) => x.category === "cloned") ?? v[0]).id })) : setError(v.error)))
      .catch(() => setError("เรียก dev server ไม่ได้ (เปิดด้วย npm run app)"));
  }, []);
  // ElevenLabs makes voice.mp3, whisper times the lines, both land in the clip folder (app/eleven-api.js)
  const generate = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/eleven/voice", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ category: draft.category, slug: toSlug(draft.slug).replace(/-$/, ""), script: draft.script, voiceId: draft.voiceId }),
      });
      const out = await res.json();
      if (!res.ok) throw new Error(out.error);
      set({ folder: out.folder, audio: out.audio, subs: out.lines });
    } catch (e) {
      setError(e.message.slice(0, 200));
    } finally {
      setBusy(false);
    }
  };
  const chars = draft.script.length;
  return (
    <>
      <SectionTitle aside={`${chars.toLocaleString()} ตัวอักษร (หักจากโควตา ElevenLabs)`}>Script สำหรับ ElevenLabs</SectionTitle>
      <textarea
        className={`${field} min-h-56 font-mono text-sm`}
        placeholder={"[curious] เว็บที่เขียนเสร็จแล้ว เปิดได้... ไม่ได้แปลว่าไม่มี Bug!\n\n[pause]\n\n[explaining] เริ่มจาก Unit Testing ..."}
        value={draft.script}
        onChange={(e) => set({ script: e.target.value })}
      />
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label>
          <Meta>หมวด</Meta>
          <select className={field} value={draft.category} onChange={(e) => set({ category: Number(e.target.value) })}>
            {categories.map((c) => (
              <option key={c.n} value={c.n}>
                {String(c.n).padStart(2, "0")} · {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <Meta>ชื่อโฟลเดอร์ (a-z, -)</Meta>
          <input className={field} placeholder="docker-basics" value={draft.slug} onChange={(e) => set({ slug: toSlug(e.target.value) })} />
        </label>
        <label>
          <Meta>เสียง</Meta>
          <select className={field} value={draft.voiceId} onChange={(e) => set({ voiceId: e.target.value })}>
            {voices.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} {v.category === "cloned" ? "(โคลน)" : ""}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Btn main disabled={busy || !draft.script.trim() || !draft.slug || !draft.voiceId} onClick={generate}>
          <Mic size={16} /> {busy ? "กำลังสร้างเสียงและถอดซับ…" : "สร้างเสียง + ซับ"}
        </Btn>
        <span className="text-sm text-subtle">{error || "เสียงจาก ElevenLabs (eleven_v4) · ซับและเวลาจาก whisper ในเครื่อง"}</span>
      </div>
      {draft.audio && (
        <Card className="mt-4 flex flex-wrap items-center gap-4">
          <div className="min-w-0 grow">
            <b className="block text-ink">{draft.folder}</b>
            <span className="text-sm text-subtle">voice.mp3 · voice.json · script.txt</span>
          </div>
          <audio src={draft.audio} controls className="w-full sm:w-96" />
        </Card>
      )}
    </>
  );
}

function SubsStep({ draft, set, next }) {
  const edit = (i, patch) => set({ subs: draft.subs.map((s, j) => (j === i ? { ...s, ...patch } : s)) });
  const total = draft.subs.at(-1)?.end ?? 0;
  return (
    <>
      {draft.subs.length > 0 && <SectionTitle aside={`ยาว ${ts(total)} · เวลาจากเสียงจริง`}>ซับพร้อมเวลา</SectionTitle>}
      <div className="grid gap-2">
        {draft.subs.map((s, i) => (
          <div key={i} className="grid items-center gap-2 sm:grid-cols-[90px_90px_minmax(0,1fr)_auto]">
            <input className={field} type="number" step="0.1" aria-label="เริ่ม (วิ)" value={s.start} onChange={(e) => edit(i, { start: Number(e.target.value) })} />
            <input className={field} type="number" step="0.1" aria-label="จบ (วิ)" value={s.end} onChange={(e) => edit(i, { end: Number(e.target.value) })} />
            <input className={field} aria-label="ข้อความ" value={s.text} onChange={(e) => edit(i, { text: e.target.value })} />
            <button type="button" aria-label="ลบบรรทัด" className="cursor-pointer text-subtle hover:text-ink" onClick={() => set({ subs: draft.subs.filter((_, j) => j !== i) })}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
      <Btn main className="mt-6 block" disabled={!draft.subs.length} onClick={next}>
        ไปทำวิดีโอ
      </Btn>
    </>
  );
}

// 12 cover candidates: the last moment of every scene (all its text is on screen), topped up with evenly spaced
// frames; the default is scene 1's, the hook fully shown (same rule as scripts/set-cover.mjs)
const coverTimes = (clip) => {
  const ends = clip.sceneSpans.map(([, e]) => Math.max(e - 0.3, 0)).slice(0, 12);
  const extra = Array.from({ length: 12 - ends.length }, (_, i) => ((i + 0.5) * clip.duration) / (12 - ends.length));
  // frame 0 is the designed cover and the default (LAYOUT-RULES 11)
  return { times: [0, ...ends, ...extra].slice(0, 12).sort((a, b) => a - b), fallback: 0 };
};

function CoverPicker({ draft, set, sample }) {
  const { times, fallback } = coverTimes(sample);
  const chosen = draft.cover ?? fallback;
  return (
    <>
      <SectionTitle aside={`ตัวอย่างจาก ${sample.id}`}>เลือกหน้าปก (12 เฟรม)</SectionTitle>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {times.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => set({ cover: t })}
            aria-pressed={chosen === t}
            className="relative cursor-pointer overflow-hidden rounded-[10px] border-2 border-line bg-muted p-0 aria-pressed:border-ink aria-pressed:shadow-hard"
          >
            <video src={`${sample.render}#t=${t.toFixed(2)}`} preload="metadata" muted playsInline className="pointer-events-none aspect-[9/16] w-full object-cover" />
            <span className="absolute inset-x-1 bottom-1 rounded bg-card/90 text-center text-xs font-bold text-ink">
              {t.toFixed(1)} วิ{t === fallback ? " · ค่าตั้งต้น" : ""}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-subtle">
        ค่าตั้งต้นคือเฟรมแรก (ออกแบบเป็นหน้าปก) หลัง render จะฝังปกลง MP4 ด้วย <code>node scripts/set-cover.mjs {sample.folder} {chosen.toFixed(2)}</code>
      </p>
    </>
  );
}

function VideoStep({ draft, set, next }) {
  // the cover frames come from this clip's own render, so the picker waits until generate has rendered it
  const rendered = clips.find((c) => c.folder === draft.folder && c.render && c.sceneSpans.length);
  // Claude builds index.html and renders it in the background (app/claude-api.js); poll while it runs
  const [job, setJob] = useState({ status: "idle", log: [] });
  const poll = (init) =>
    fetch(`/api/claude/video?folder=${encodeURIComponent(draft.folder)}`, init)
      .then((r) => r.json())
      .then((j) => setJob(j.error ? { status: "error", log: [j.error] } : j))
      .catch(() => setJob({ status: "error", log: ["เรียก dev server ไม่ได้ (เปิดด้วย npm run app)"] }));
  useEffect(() => {
    if (!draft.folder) return;
    poll();
    if (job.status !== "running") return;
    const t = setInterval(poll, 3000);
    return () => clearInterval(t);
  }, [draft.folder, job.status]);
  const generate = () =>
    poll({
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ folder: draft.folder, outfit: draft.outfit, background: draft.background, stage: draft.stage }),
    });
  const running = job.status === "running";
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_260px]">
      <div>
        <SectionTitle>หน้าตาวิดีโอ</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <label>
            <Meta>ฉากตัวละคร</Meta>
            <select className={field} value={draft.stage} onChange={(e) => set({ stage: e.target.value })}>
              <option value="desk">นั่งโต๊ะไมค์ + ไม้ชี้</option>
              <option value="stand">ยืนล่างซ้าย + ไม้ชี้</option>
            </select>
          </label>
        </div>

        <SectionTitle aside="1 คลิป 1 ชุด">ตัวละคร</SectionTitle>
        <div className="flex flex-wrap items-center gap-5">
          {/* one live 3D preview of the chosen outfit (a canvas per outfit would exhaust WebGL contexts) */}
          <div className="rounded-[14px] border-2 border-ink bg-muted">
            <OutfitPreview outfit={draft.outfit} />
          </div>
          <div className="flex max-w-[320px] flex-wrap gap-2">
            {OUTFITS.map((o) => (
              <Btn key={o} main={draft.outfit === o} aria-pressed={draft.outfit === o} onClick={() => set({ outfit: o })}>
                {o}
              </Btn>
            ))}
          </div>
        </div>

        <SectionTitle aside="ค่าตั้งต้น: กระดาษตารางขยำ">ฉากหลัง</SectionTitle>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {BACKGROUNDS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => set({ background: b.id })}
              aria-pressed={draft.background === b.id}
              className="cursor-pointer overflow-hidden rounded-[10px] border-2 border-line bg-card p-0 text-left aria-pressed:border-ink aria-pressed:shadow-hard"
            >
              <img src={b.image} alt="" className="block aspect-[9/16] w-full object-cover" />
              <span className="block truncate px-2 py-1 text-xs font-bold text-ink">{b.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Btn main disabled={running || !draft.folder} onClick={generate}>
            <Video size={16} /> {running ? "Claude กำลังทำคลิป…" : job.render ? "Generate ใหม่" : "Generate video"}
          </Btn>
          <span className="text-sm text-subtle">
            {!draft.folder ? "สร้างเสียง + ซับใน step 1 ก่อน" : running ? "ใช้เวลาราว 15-40 นาที ปิดหน้านี้ได้ งานยังทำต่อ" : `Claude เขียน index.html แล้ว check + render ที่ ${draft.folder}`}
          </span>
        </div>
        {job.log.length > 0 && (
          <Card className="mt-4">
            <Meta>{job.status === "error" ? "ไม่สำเร็จ" : running ? "log ล่าสุด" : "เสร็จแล้ว"} · {draft.folder}/generate.log</Meta>
            <pre className="max-h-64 overflow-auto whitespace-pre-wrap font-mono text-xs text-copy">{job.log.slice(-12).join("\n")}</pre>
          </Card>
        )}
        {rendered && !running && <CoverPicker draft={draft} set={set} sample={rendered} />}
        <Btn main className="mt-6" disabled={!rendered || running} onClick={next}>
          ไปตั้งค่าโพสต์
        </Btn>
      </div>
      <div>
        <Meta>พรีวิว 9:16</Meta>
        <div className="relative aspect-[9/16] overflow-hidden rounded-[14px] border-2 border-ink bg-muted">
          <img src={BACKGROUNDS.find((b) => b.id === draft.background)?.image} alt="" className="absolute inset-0 size-full object-cover" />
          <p className="absolute inset-x-3 top-[18%] rounded-lg bg-card/90 p-2 text-center text-sm font-bold text-ink">{draft.title || draft.subs[0]?.text || "ประโยคแรกจะขึ้นตรงนี้"}</p>
          <span className="absolute inset-x-0 bottom-[12%] text-center text-xs font-bold text-ink">@princebot</span>
        </div>
      </div>
    </div>
  );
}

function PostStep({ draft, set }) {
  const tags = draft.hashtags;
  const tagOk = tags.length === 5 && tags.every((t) => /^#\S+$/.test(t)) && tags.includes(BRAND_TAG);
  const caption = `${draft.title}\n\n${tags.join(" ")}`;
  const toggle = (id) => set({ platforms: draft.platforms.includes(id) ? draft.platforms.filter((p) => p !== id) : [...draft.platforms, id] });
  // schedule[id] = "" posts right away, or a local "YYYY-MM-DDTHH:mm" from the datetime picker
  const setAt = (id, at) => set({ schedule: { ...draft.schedule, [id]: at } });
  const sameTime = () => {
    const first = draft.schedule[PLATFORMS.find((p) => draft.platforms.includes(p.id)).id] ?? "";
    set({ schedule: Object.fromEntries(draft.platforms.map((id) => [id, first])) });
  };
  return (
    <>
      <SectionTitle aside="ใช้ข้อความชุดเดียวกันทุกแพลตฟอร์ม">Title · Hashtag</SectionTitle>
      <div className="grid gap-3">
        <label>
          <Meta>Title (ใช้เป็น hook ประโยคแรกด้วย)</Meta>
          <input className={field} value={draft.title} placeholder="ใส่เอง (มักเป็นประโยคเปิดของเสียง)" onChange={(e) => set({ title: e.target.value })} />
        </label>
        <label>
          <Meta>Hashtag 5 อัน (คั่นด้วยเว้นวรรค ต้องมี {BRAND_TAG})</Meta>
          <input className={field} value={tags.join(" ")} onChange={(e) => set({ hashtags: e.target.value.split(/\s+/).filter(Boolean) })} />
        </label>
        <Chip tone={tagOk ? "ink" : "warn"} className="justify-self-start">{tagOk ? "ครบ 5 อัน มีแท็กแบรนด์" : `ตอนนี้ ${tags.length} อัน ต้องครบ 5 และมี ${BRAND_TAG}`}</Chip>
      </div>

      <SectionTitle aside="วิดีโอสั้น 9:16 ทุกช่อง · ตั้งเวลาแยกรายช่องได้">โพสต์ไปที่</SectionTitle>
      <div className="grid gap-3">
        {PLATFORMS.map(({ id, label, icon: Icon }) => {
          const on = draft.platforms.includes(id), at = draft.schedule[id] ?? "";
          return (
            <div key={id} className={`flex flex-wrap items-center gap-3 rounded-[12px] border-2 bg-card p-3 ${on ? "border-ink shadow-hard" : "border-line"}`}>
              <label className="flex min-w-[200px] grow cursor-pointer items-center gap-3">
                <input type="checkbox" checked={on} onChange={() => toggle(id)} />
                <Icon size={20} />
                <b className="text-ink">{label}</b>
              </label>
              {on && (
                <>
                  <select className={field.replace("w-full", "w-auto")} aria-label={`เวลาโพสต์ ${label}`} value={at ? "later" : "now"} onChange={(e) => setAt(id, e.target.value === "later" ? nextHour() : "")}>
                    <option value="now">โพสต์ทันที</option>
                    <option value="later">ตั้งเวลา</option>
                  </select>
                  {at && <input type="datetime-local" className={field.replace("w-full", "w-auto")} aria-label={`วันเวลา ${label}`} value={at} min={localNow()} onChange={(e) => setAt(id, e.target.value)} />}
                </>
              )}
            </div>
          );
        })}
      </div>
      {draft.platforms.length > 1 && (
        <Btn className="mt-3" onClick={sameTime}>
          ใช้เวลาของ {PLATFORMS.find((p) => draft.platforms.includes(p.id)).label} กับทุกช่อง
        </Btn>
      )}
      {draft.platforms.includes("youtube") && draft.title.length > 100 && <p className="mt-2 text-sm text-subtle">YouTube จำกัด title 100 ตัวอักษร ตอนนี้ {draft.title.length} ตัว</p>}

      <SectionTitle aside="ตัวอย่างข้อความที่จะโพสต์">Caption</SectionTitle>
      <Card>
        <pre className="whitespace-pre-wrap font-sans text-copy">{caption}</pre>
      </Card>

      <SectionTitle>สรุปคิวโพสต์</SectionTitle>
      <ul className="grid gap-1.5">
        {PLATFORMS.filter((p) => draft.platforms.includes(p.id)).map(({ id, label, icon: Icon }) => (
          <li key={id} className="flex items-center gap-2 text-copy">
            <Icon size={16} /> <b className="text-ink">{label}</b> ·{" "}
            {draft.schedule[id] ? new Date(draft.schedule[id]).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" }) : "ทันทีที่กดโพสต์"}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Btn main disabled title="ร่าง UI: ยังไม่เชื่อม API โพสต์">
          {Object.values(draft.schedule).some(Boolean) ? "ตั้งคิว" : "โพสต์"} {draft.platforms.length} ช่องทาง
        </Btn>
        {!tagOk && <span className="text-sm text-subtle">แก้แฮชแท็กให้ครบก่อน</span>}
      </div>
    </>
  );
}

// step 1: the script form and, once voiced, the editable subtitle lines under it
// (top level, not inside Studio, so typing does not remount it and refetch the voices)
function VoiceAndSubs(p) {
  return (
    <>
      <VoiceStep {...p} />
      <SubsStep {...p} />
    </>
  );
}

// step 1 survives leaving the page or a reload, so the voice is not paid for twice; a new generate overwrites it
const STEP1_KEY = "studio-step1";
const STEP1 = ["script", "slug", "voiceId", "folder", "audio", "subs", "category", "outfit", "background", "stage"];
const loadStep1 = () => {
  try {
    return JSON.parse(localStorage.getItem(STEP1_KEY)) ?? {};
  } catch {
    return {};
  }
};

export default function Studio() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(() => ({
    script: "", slug: "", voiceId: "", folder: "", audio: "", subs: [],
    category: 4, background: "grid-paper", outfit: "hoodie", stage: "desk", cover: null,
    title: "", hashtags: [BRAND_TAG], platforms: ["facebook", "instagram", "tiktok", "youtube"], schedule: {},
    ...loadStep1(),
  }));
  const [done, setDone] = useState(() => (draft.subs.length ? 1 : 0));
  useEffect(() => {
    try {
      localStorage.setItem(STEP1_KEY, JSON.stringify(Object.fromEntries(STEP1.map((k) => [k, draft[k]]))));
    } catch {}
  }, STEP1.map((k) => draft[k]));
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const next = () => {
    setStep((s) => s + 1);
    setDone((d) => Math.max(d, step + 1));
  };
  const Step = [VoiceAndSubs, VideoStep, PostStep][step];
  return (
    <>
      <PageHead meta="เสียง + ซับใช้ได้จริง · render และโพสต์ยังเป็นร่าง" title="สร้างคลิปใหม่" lead="วาง script ของคุณ ให้ ElevenLabs สร้างเสียง ซับและเวลามาจากเสียงจริง จากนั้น Claude render วิดีโอและโพสต์ลงทุกช่องทาง ด้วย title และแฮชแท็กที่คุณใส่เอง" />
      <Stepper step={step} setStep={setStep} done={done} />
      <Step draft={draft} set={set} next={next} />
    </>
  );
}
