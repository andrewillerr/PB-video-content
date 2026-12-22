import { useEffect, useState } from "react";
import { ArrowLeft, Camera, Download, Plus, Terminal, Trash2, Clapperboard } from "lucide-react";
import { BACKGROUNDS, OUTFITS, POSE_NAMES, categoryName, clips, formatTime } from "../data.js";
import { Btn, Card, Chip, Meta, PageHead, SectionTitle, field } from "../ui.jsx";
import OutfitPreview from "../OutfitPreview.jsx";

const emptySegment = () => ({ text: "", start: 0, end: 0, pose: "idle", bg: "office" });

// the draft lives in this browser until the API can write clip.json / voice.json into the clip folder
function useDraft(clip) {
  const key = `draft:${clip.id}`;
  const fresh = () => ({
    hook: ["", ""],
    outfit: clip.outfit ?? "uniform",
    segments: clip.subtitle?.segments?.map((s) => ({ ...emptySegment(), ...s })) ?? [emptySegment()],
  });
  const [draft, setDraft] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fresh();
    } catch {
      return fresh();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(draft));
    } catch {
      // no storage: edits still work for this visit
    }
  }, [key, draft]);
  return [draft, setDraft, () => setDraft(fresh())];
}

function download(name, data) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  URL.revokeObjectURL(url);
}

export default function ClipEditor({ id }) {
  const clip = clips.find((c) => c.id === id);
  if (!clip) return <PageHead meta="ไม่พบคลิป" title={id} lead={<a href="#/">กลับไปหน้าคลิป</a>} />;
  return <Editor key={clip.id} clip={clip} />;
}

function Editor({ clip }) {
  const [draft, setDraft, reset] = useDraft(clip);
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const setSeg = (i, patch) => set({ segments: draft.segments.map((s, j) => (j === i ? { ...s, ...patch } : s)) });

  const clipJson = () => ({
    title: clip.title,
    category: clip.folder.split("/")[1],
    outfit: draft.outfit,
    voice: "voice.mp3",
    hook: { lines: draft.hook.filter(Boolean), segment: 0 },
    segments: draft.segments.map(({ pose, bg }) => ({ pose, bg })),
    sfx: "sfx-cues.json",
    endHold: 1.5,
  });
  const voiceJson = () => ({
    audio: "voice.mp3",
    source: "manual",
    segments: draft.segments.map(({ text, start, end }) => ({ text, start, end })),
  });

  return (
    <>
      <a href="#/" className="mb-4 inline-flex items-center gap-1.5 text-sm font-bold text-copy no-underline hover:text-ink">
        <ArrowLeft size={16} /> คลิปทั้งหมด
      </a>
      <PageHead meta={`${String(clip.category).padStart(2, "0")} · ${categoryName(clip.category)} · ${clip.folder}`} title={clip.title}>
        <Btn onClick={() => download("clip.json", clipJson())}>
          <Download size={18} /> clip.json
        </Btn>
        <Btn onClick={() => download("voice.json", voiceJson())}>
          <Download size={18} /> voice.json
        </Btn>
      </PageHead>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="mx-auto w-full max-w-[300px] lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-[14px] border-2 border-ink bg-card shadow-hard">
            {clip.render ? (
              <video src={clip.render} controls preload="metadata" className="block aspect-[9/16] w-full bg-ink" />
            ) : (
              <div className="grid aspect-[9/16] place-items-center text-subtle">ยังไม่ได้ render</div>
            )}
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
            {[
              ["ความยาว", formatTime(clip.duration)],
              ["ฉาก", clip.scenes],
              ["fps", clip.fps],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[10px] border-[1.5px] border-line bg-card py-2">
                <dt className="text-xs text-subtle">{k}</dt>
                <dd className="text-lg font-extrabold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-col gap-2.5">
            {/* these run the HyperFrames CLI, which needs the local API (next phase) */}
            <Btn disabled title="ต้องเชื่อม API ก่อน">
              <Terminal size={18} /> Check
            </Btn>
            <Btn disabled title="ต้องเชื่อม API ก่อน">
              <Camera size={18} /> Snapshot
            </Btn>
            <Btn main disabled title="ต้องเชื่อม API ก่อน">
              <Clapperboard size={18} /> Render
            </Btn>
            <p className="text-sm text-subtle">ปุ่ม Check / Snapshot / Render จะใช้ได้เมื่อเชื่อม API ในเครื่อง</p>
          </div>
        </aside>

        <div className="min-w-0">
          <SectionTitle aside="ขึ้นในฉากแรก 1–2 บรรทัด">Hook text</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            {draft.hook.map((line, i) => (
              <label key={i} className="block">
                <Meta>บรรทัด {i + 1}</Meta>
                <input
                  className={field}
                  value={line}
                  maxLength={28}
                  placeholder={i ? "บรรทัดสอง (ไม่ใส่ก็ได้)" : "ประโยคเปิดคลิป"}
                  onChange={(e) => set({ hook: draft.hook.map((h, j) => (j === i ? e.target.value : h)) })}
                />
                <span className="mt-1 block text-right text-xs text-subtle">{line.length}/28</span>
              </label>
            ))}
          </div>

          <SectionTitle aside="1 คลิป 1 ชุด">ชุดตัวละคร</SectionTitle>
          <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_220px]">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {OUTFITS.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => set({ outfit: o })}
                  aria-pressed={draft.outfit === o}
                  className="cursor-pointer rounded-[10px] border-2 border-line bg-card px-3 py-2.5 text-left font-bold text-ink hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  {o}
                  {o === clip.outfit && <span className="block text-xs font-semibold opacity-70">ชุดที่ใช้อยู่</span>}
                </button>
              ))}
            </div>
            <Card className="grid place-items-center bg-muted p-2">
              <OutfitPreview outfit={draft.outfit} />
            </Card>
          </div>

          <SectionTitle aside={clip.subtitle ? "จาก voice.json" : "ยังไม่มี voice.json: ใส่เวลาเองได้"}>ประโยคและซับ</SectionTitle>
          <div className="flex flex-col gap-3">
            {draft.segments.map((s, i) => (
              <Card key={i} className="grid gap-3 p-3 sm:grid-cols-[32px_minmax(0,1fr)_auto]">
                <span className="pt-2 text-xl font-extrabold tabular-nums text-ink">{i + 1}</span>
                <div className="grid gap-2.5">
                  <textarea
                    className={`${field} min-h-[64px] resize-y`}
                    value={s.text}
                    placeholder="ประโยคที่พากย์"
                    onChange={(e) => setSeg(i, { text: e.target.value })}
                  />
                  <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
                    {[
                      ["start", "เริ่ม (วิ)"],
                      ["end", "จบ (วิ)"],
                    ].map(([k, label]) => (
                      <label key={k}>
                        <Meta>{label}</Meta>
                        <input type="number" step="0.01" min="0" className={field} value={s[k]} onChange={(e) => setSeg(i, { [k]: Number(e.target.value) })} />
                      </label>
                    ))}
                    <label>
                      <Meta>ท่า</Meta>
                      <select className={field} value={s.pose} onChange={(e) => setSeg(i, { pose: e.target.value })}>
                        {POSE_NAMES.map((p) => (
                          <option key={p}>{p}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <Meta>ฉากหลัง</Meta>
                      <select className={field} value={s.bg} onChange={(e) => setSeg(i, { bg: e.target.value })}>
                        {BACKGROUNDS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {s.end > 0 && s.end <= s.start && <Chip tone="warn">เวลาจบต้องมากกว่าเวลาเริ่ม</Chip>}
                </div>
                <button
                  type="button"
                  aria-label={`ลบประโยค ${i + 1}`}
                  disabled={draft.segments.length === 1}
                  onClick={() => set({ segments: draft.segments.filter((_, j) => j !== i) })}
                  className="cursor-pointer self-start rounded-md p-2 text-subtle hover:bg-muted hover:text-ink disabled:opacity-30"
                >
                  <Trash2 size={18} />
                </button>
              </Card>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Btn onClick={() => set({ segments: [...draft.segments, { ...emptySegment(), start: draft.segments.at(-1)?.end ?? 0 }] })}>
              <Plus size={18} /> เพิ่มประโยค
            </Btn>
            <Btn onClick={reset}>ล้างที่แก้</Btn>
          </div>
          <p className="mt-4 text-sm text-subtle">
            ที่แก้ตรงนี้เก็บไว้ในเบราว์เซอร์ก่อน ดาวน์โหลด clip.json / voice.json ไปวางในโฟลเดอร์คลิปได้ พอเชื่อม API แล้วจะบันทึกลงไฟล์ให้เอง
          </p>
        </div>
      </div>
    </>
  );
}
