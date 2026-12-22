import { Check, Mic, X } from "lucide-react";
import { clips, formatTime } from "../data.js";
import { Btn, Card, Chip, Meta, PageHead, SectionTitle } from "../ui.jsx";

export default function Voice() {
  return (
    <>
      <PageHead meta="ElevenLabs" title="เสียงพากย์" lead="ทุกเสียงต้องมีไฟล์คู่: voice.mp3 กับ voice.json (ซับ) ในโฟลเดอร์คลิป" />

      <Card className="mb-10 flex flex-wrap items-center gap-6 p-5 shadow-hard">
        <div className="grid size-14 place-items-center rounded-full bg-pop text-[#161a3a]">
          <Mic />
        </div>
        <div className="min-w-[240px] grow">
          <Meta>เครดิต ElevenLabs</Meta>
          {/* filled from GET /v1/user/subscription once the local API holds the key */}
          <div className="h-3 overflow-hidden rounded-full border-[1.5px] border-dashed border-subtle" />
          <p className="mt-2 text-sm text-subtle">ยังไม่ได้เชื่อม API: จะแสดงตัวอักษรที่ใช้ไป / ทั้งหมด และวันรีเซ็ต</p>
        </div>
        <Btn main disabled title="เฟส 4 ในแผน">
          สร้างเสียงจากสคริปต์
        </Btn>
      </Card>

      <SectionTitle aside={`${clips.length} คลิป`}>ไฟล์เสียงของแต่ละคลิป</SectionTitle>
      <div>
        {clips.map((c) => (
          <div key={c.id} className="grid items-center gap-x-5 gap-y-2 border-b border-line py-4 md:grid-cols-[minmax(0,1fr)_320px_auto]">
            <div className="min-w-0">
              <a href={`#/clip/${c.id}`} className="block font-bold leading-snug text-ink no-underline hover:underline">
                {c.title}
              </a>
              <span className="text-sm text-subtle">
                {c.folder} · {formatTime(c.duration)}
              </span>
            </div>
            {c.voice ? <audio src={c.voice} controls preload="none" className="w-full" /> : <Chip tone="warn">ไม่มี voice.mp3</Chip>}
            <div className="flex gap-1.5">
              <Chip tone={c.voice ? "ink" : "warn"}>
                {c.voice ? <Check size={13} /> : <X size={13} />} mp3
              </Chip>
              <Chip tone={c.subtitle ? "ink" : "warn"}>
                {c.subtitle ? <Check size={13} /> : <X size={13} />} json
              </Chip>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
