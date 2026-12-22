import { Clock, Film, Layers, Plus, Shirt } from "lucide-react";
import { categoryName, clips, formatTime } from "../data.js";
import { Btn, Chip, PageHead } from "../ui.jsx";

export default function Clips() {
  const total = clips.reduce((s, c) => s + c.duration, 0);
  return (
    <>
      <PageHead
        meta="@princebot · คลิป v2"
        title="คลิปทั้งหมด"
        lead={
          <>
            มี <mark>{clips.length} คลิป</mark> ยาวรวม {formatTime(total)} นาที กดที่คลิปเพื่อแก้ hook ซับ ชุด และฉากหลัง
          </>
        }
      >
        <Btn main disabled title="ต้องเชื่อม API ก่อน (สร้างโฟลเดอร์ให้)">
          <Plus size={18} /> เริ่มคลิปใหม่
        </Btn>
      </PageHead>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-6">
        {clips.map((c) => (
          <a
            key={c.id}
            href={`#/clip/${c.id}`}
            className="group flex min-w-0 flex-col rounded-[14px] border-2 border-ink bg-card p-3 pb-4 text-ink no-underline transition-[translate,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard"
          >
            <div className="relative mb-3 aspect-[9/16] overflow-hidden rounded-md bg-line">
              {c.render ? (
                // #t=… shows a frame from inside the clip instead of the first black frame
                <video src={`${c.render}#t=4`} muted preload="metadata" className="size-full object-cover" />
              ) : (
                <div className="grid size-full place-items-center text-subtle">
                  <Film />
                </div>
              )}
              <span className="absolute bottom-2 right-2 rounded-full bg-ink px-2 text-xs font-bold text-paper">{formatTime(c.duration)}</span>
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.06em] text-subtle">
              {String(c.category).padStart(2, "0")} · {categoryName(c.category)}
            </span>
            <b className="mb-2 mt-1 block text-[1.05rem] leading-snug">{c.title}</b>
            <div className="mt-auto flex flex-wrap gap-1.5">
              <Chip>
                <Shirt size={13} /> {c.outfit}
              </Chip>
              <Chip>
                <Layers size={13} /> {c.scenes} ฉาก
              </Chip>
              {!c.render && (
                <Chip tone="warn">
                  <Clock size={13} /> ยังไม่ render
                </Chip>
              )}
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
