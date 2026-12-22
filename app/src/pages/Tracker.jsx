import { useState } from "react";
import { CalendarDays, Columns3, List } from "lucide-react";
import { categories, categoryName, clips, schedule, stages, topics } from "../data.js";
import { Btn, Chip, PageHead, field } from "../ui.jsx";

const clipOf = (t) => clips.find((c) => c.folder === t.folder);
const num = (n) => String(n).padStart(2, "0");

// ---- weekly theme calendar: one category per week, in order, starting at content.json schedule.start ----
const DAY = 86400000;
const HUES = ["#2563eb", "#7c3aed", "#16a34a", "#ea580c", "#0891b2", "#db2777", "#ca8a04", "#dc2626", "#475569"];
const monday = (d) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return new Date(x - ((x.getDay() + 6) % 7) * DAY);
};
const START = monday(new Date(schedule.start + "T00:00:00"));
// weeks since START → category; works for weeks before START too (the cycle runs backwards)
const themeOf = (weekStart) => {
  const i = Math.round((weekStart - START) / (7 * DAY));
  return categories[((i % categories.length) + categories.length) % categories.length];
};
const fmt = (d, opt) => d.toLocaleDateString("th-TH", opt);

function Calendar({ cat }) {
  const today = new Date();
  const thisWeek = monday(today);
  // 2 weeks back, this week, then 9 ahead: one full round of the 9 categories is always visible
  const weeks = Array.from({ length: 12 }, (_, i) => new Date(+thisWeek + (i - 2) * 7 * DAY));
  const DAYS = ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"];
  return (
    <div className="grid gap-3">
      <div className="hidden grid-cols-[minmax(0,1fr)_repeat(7,44px)] gap-1.5 px-4 text-center text-xs font-bold text-subtle sm:grid">
        <span className="text-left">ธีมของสัปดาห์</span>
        {DAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      {weeks.map((w) => {
        const c = themeOf(w), hue = HUES[(c.n - 1) % HUES.length];
        const now = +w === +thisWeek, past = w < thisWeek;
        const done = topics.filter((t) => t.category === c.n);
        const end = new Date(+w + 6 * DAY);
        return (
          <section
            key={+w}
            aria-current={now ? "date" : undefined}
            className={`grid items-center gap-3 rounded-[14px] border-2 bg-card p-3 sm:grid-cols-[minmax(0,1fr)_repeat(7,44px)] sm:gap-1.5 sm:px-4 ${now ? "border-ink shadow-hard" : "border-line"} ${past || (cat && cat !== c.n) ? "opacity-45" : ""}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-10 w-1.5 shrink-0 rounded-full" style={{ background: hue }} />
              <div className="min-w-0">
                <span className="block text-xs font-bold text-subtle">
                  {fmt(w, { day: "numeric", month: "short" })} – {fmt(end, { day: "numeric", month: "short" })}
                  {now && <Chip tone="pop" className="ml-2">สัปดาห์นี้</Chip>}
                </span>
                <b className="block truncate text-ink">
                  {num(c.n)} · {c.name}
                </b>
                <span className="block truncate text-sm text-subtle">
                  {done.length ? `ทำแล้ว ${done.length} คลิป · ล่าสุด: ${done.at(-1).title}` : "ยังไม่มีคลิปในหมวดนี้"}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1.5 sm:contents">
              {DAYS.map((_, i) => {
                const d = new Date(+w + i * DAY), isToday = d.toDateString() === today.toDateString();
                return (
                  <span
                    key={i}
                    className={`grid h-10 place-items-center rounded-lg text-sm font-bold tabular-nums ${isToday ? "text-paper" : "bg-muted text-copy"}`}
                    style={isToday ? { background: hue } : undefined}
                  >
                    {d.getDate()}
                  </span>
                );
              })}
            </div>
          </section>
        );
      })}
      <p className="text-sm text-subtle">
        หมวดวนตามลำดับ 01–09 สัปดาห์ละหมวด เริ่มนับจากสัปดาห์ของ {fmt(START, { day: "numeric", month: "long", year: "numeric" })} (แก้ได้ที่ <code>schedule.start</code> ใน content.json)
      </p>
    </div>
  );
}

function TopicCard({ t }) {
  const clip = clipOf(t);
  return (
    <article className="rounded-[12px] border-2 border-ink bg-card p-3">
      <span className="text-xs font-bold uppercase tracking-[0.06em] text-subtle">
        {num(t.category)} · {categoryName(t.category)}
      </span>
      <b className="mt-1 block leading-snug text-ink">{t.title}</b>
      {clip && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Chip>{t.outfit}</Chip>
          <a href={`#/clip/${clip.id}`} className="text-sm font-bold text-ink">
            เปิดคลิป
          </a>
        </div>
      )}
    </article>
  );
}

export default function Tracker() {
  const [view, setView] = useState("board");
  const [cat, setCat] = useState(0);
  const shown = topics.filter((t) => !cat || t.category === cat);

  return (
    <>
      <PageHead
        meta="content.json"
        title="Track content"
        lead={
          <>
            <mark>{topics.filter((t) => t.stage === "rendered" || t.stage === "published").length} คลิป</mark> render แล้ว จาก {topics.length} หัวข้อ
            ตอนนี้แก้สถานะใน content.json ก่อน
          </>
        }
      >
        <select className={field.replace("w-full", "w-auto")} value={cat} onChange={(e) => setCat(Number(e.target.value))} aria-label="กรองตามหมวด">
          <option value={0}>ทุกหมวด</option>
          {categories.map((c) => (
            <option key={c.n} value={c.n}>
              {num(c.n)} · {c.name}
            </option>
          ))}
        </select>
        <Btn main={view === "board"} onClick={() => setView("board")} aria-pressed={view === "board"}>
          <Columns3 size={18} /> บอร์ด
        </Btn>
        <Btn main={view === "table"} onClick={() => setView("table")} aria-pressed={view === "table"}>
          <List size={18} /> ตาราง
        </Btn>
        <Btn main={view === "calendar"} onClick={() => setView("calendar")} aria-pressed={view === "calendar"}>
          <CalendarDays size={18} /> ปฏิทิน
        </Btn>
      </PageHead>

      {view === "calendar" ? (
        <Calendar cat={cat} />
      ) : view === "board" ? (
        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:-mx-7 sm:px-7">
          {stages.map((s) => {
            const items = shown.filter((t) => t.stage === s.id);
            return (
              <section key={s.id} className="flex w-[250px] shrink-0 flex-col gap-3 rounded-[14px] bg-muted p-3">
                <h2 className="flex items-center justify-between border-b-2 border-ink pb-1.5 font-extrabold text-ink">
                  {s.label}
                  <span className="rounded-full bg-ink px-2 text-xs text-paper">{items.length}</span>
                </h2>
                {items.map((t) => (
                  <TopicCard key={t.id} t={t} />
                ))}
                {!items.length && <p className="py-4 text-center text-sm text-subtle">ว่าง</p>}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="border-t-2 border-ink">
          {shown.map((t) => {
            const clip = clipOf(t);
            return (
              <div key={t.id} className="grid gap-x-5 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[60px_minmax(0,1fr)_140px]">
                <span className="pt-0.5 tabular-nums text-subtle">{num(t.category)}</span>
                <div className="min-w-0">
                  {clip ? (
                    <a href={`#/clip/${clip.id}`} className="block font-bold leading-snug text-ink no-underline hover:underline">
                      {t.title}
                    </a>
                  ) : (
                    <b className="block leading-snug text-ink">{t.title}</b>
                  )}
                  <span className="text-sm text-subtle">{t.folder ?? categoryName(t.category)}</span>
                </div>
                <span>
                  <Chip tone={t.stage === "idea" ? undefined : "ink"}>{stages.find((s) => s.id === t.stage)?.label}</Chip>
                </span>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
