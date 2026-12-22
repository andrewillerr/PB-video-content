import { BACKGROUNDS } from "../data.js";
import { Chip, PageHead } from "../ui.jsx";

export default function Backgrounds() {
  return (
    <>
      <PageHead
        meta="shared/backgrounds"
        title="ฉากหลัง"
        lead={
          <>
            มี <mark>{BACKGROUNDS.length} ฉาก</mark> ขนาด 1080×1920 ตรงกลาง (320–1600) โล่งไว้ให้ข้อความกับตัวละคร ฉากโทนมืดต้องใช้ตัวหนังสือสีอ่อน
          </>
        }
      />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6">
        {BACKGROUNDS.map((b) => (
          <figure key={b.id} className="min-w-0 rounded-[14px] border-2 border-ink bg-card p-3 pb-4">
            <img src={b.image} alt="" className="mb-3 block aspect-[9/16] w-full rounded-md bg-line object-cover" />
            <figcaption>
              <div className="flex items-center justify-between gap-2">
                <b className="text-[1.05rem] text-ink">{b.name}</b>
                <Chip tone={b.tone === "dark" ? "ink" : undefined}>{b.tone === "dark" ? "โทนมืด" : "โทนสว่าง"}</Chip>
              </div>
              <code className="text-xs text-subtle">{b.id}</code>
              <span className="mt-1 block text-sm leading-snug">{b.fits}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
