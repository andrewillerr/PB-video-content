import { useEffect, useState } from "react";
import { RefreshCw, SquareTerminal, X } from "lucide-react";

// Bottom-right console: Claude plan usage (the same numbers as /usage) and ElevenLabs character quota.
// Data comes from the dev server (app/claude-api.js, app/eleven-api.js); refreshes every minute while open.
function Bar({ label, data }) {
  if (!data) return null;
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between text-[0.95rem] text-ink">
        <span>{label}</span>
        <b>{data.pct}%</b>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={label} aria-valuenow={data.pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full ${data.pct >= 90 ? "bg-[#dc2626]" : "bg-[#1f6fd1]"}`} style={{ width: `${data.pct}%` }} />
      </div>
      {data.resets && <span className="text-xs text-subtle">รีเซ็ต {data.resets}</span>}
    </div>
  );
}

export default function Console() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(null);
  const [eleven, setEleven] = useState(null);
  const [busy, setBusy] = useState(false);
  const load = async () => {
    setBusy(true);
    // independent: ElevenLabs answers in under a second, claude -p /usage takes a few
    fetch("/api/eleven/usage").then((r) => r.json()).then(setEleven).catch(() => setEleven({ error: "เรียก ElevenLabs ไม่ได้" }));
    try {
      setData(await (await fetch("/api/claude/usage")).json());
    } catch {
      setData({ error: "เรียก dev server ไม่ได้ (เปิดด้วย npm run app)" });
    } finally {
      setBusy(false);
    }
  };
  useEffect(() => {
    if (!open) return;
    load();
    const id = setInterval(load, 60000);
    return () => clearInterval(id);
  }, [open]);

  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="fixed bottom-4 right-4 z-50 flex cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-ink px-4 py-2 font-bold text-paper shadow-btn">
        <SquareTerminal size={18} /> Console
      </button>
    );

  return (
    <aside aria-label="Console" className="fixed bottom-4 right-4 z-50 flex max-h-[70vh] w-[min(360px,calc(100vw-2rem))] flex-col rounded-[14px] border-2 border-ink bg-card shadow-hard">
      <header className="flex items-center gap-2 border-b-2 border-ink px-4 py-2.5">
        <SquareTerminal size={18} className="text-ink" />
        <b className="mr-auto text-ink">Console</b>
        <button type="button" aria-label="รีเฟรช" onClick={load} disabled={busy} className="cursor-pointer text-ink disabled:opacity-40">
          <RefreshCw size={16} className={busy ? "animate-spin" : ""} />
        </button>
        <button type="button" aria-label="ปิด" onClick={() => setOpen(false)} className="cursor-pointer text-ink">
          <X size={18} />
        </button>
      </header>
      <div className="overflow-y-auto px-4 py-3">
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.08em] text-subtle">Claude</span>
        {!data && <p className="text-sm text-subtle">กำลังโหลด…</p>}
        {data?.error && <p className="text-sm text-subtle">{data.error}</p>}
        <Bar label="Session (5 ชม.)" data={data?.session} />
        <Bar label="Weekly (7 วัน)" data={data?.week} />

        <span className="mb-2 mt-4 block text-xs font-bold uppercase tracking-[0.08em] text-subtle">ElevenLabs {eleven?.tier && `· ${eleven.tier}`}</span>
        {eleven?.error && <p className="text-sm text-subtle">{eleven.error}</p>}
        {eleven?.limit > 0 && (
          <Bar
            label={`ตัวอักษร ${eleven.used.toLocaleString()} / ${eleven.limit.toLocaleString()}`}
            data={{ pct: Math.round((eleven.used / eleven.limit) * 100), resets: eleven.resets ? new Date(eleven.resets * 1000).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" }) : "" }}
          />
        )}
      </div>
    </aside>
  );
}
