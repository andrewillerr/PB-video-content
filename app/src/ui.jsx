// Small building blocks in the my-resume look: 2px ink borders, hard offset shadows, pill chips.
export function Btn({ main, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 rounded-[10px] border-2 border-ink px-[1.1rem] py-[0.5rem] font-bold transition-[translate,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-btn disabled:pointer-events-none disabled:opacity-40 ${main ? "bg-ink text-paper" : "bg-card text-ink"} ${className}`}
      {...props}
    />
  );
}

export function Card({ className = "", ...props }) {
  return <div className={`rounded-[14px] border-2 border-ink bg-card p-4 ${className}`} {...props} />;
}

export function Chip({ tone, className = "", children }) {
  const tones = {
    pop: "border-pop bg-pop text-[#161a3a]",
    ink: "border-ink bg-ink text-paper",
    warn: "border-dashed border-subtle text-subtle",
  };
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] px-3 py-px text-sm font-semibold ${tones[tone] ?? "border-line bg-card text-copy"} ${className}`}>
      {children}
    </span>
  );
}

export function Meta({ children }) {
  return <span className="mb-1 block text-[0.8rem] font-bold uppercase tracking-[0.06em] text-subtle [overflow-wrap:anywhere]">{children}</span>;
}

export function PageHead({ meta, title, lead, children }) {
  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div className="min-w-0">
        <Meta>{meta}</Meta>
        <h1 className="text-[clamp(2.2rem,6vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance text-ink">{title}</h1>
        {lead && <p className="mt-3 max-w-[62ch] text-lg">{lead}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </header>
  );
}

export function SectionTitle({ children, aside }) {
  return (
    <div className="mb-4 mt-10 flex items-baseline justify-between gap-4 border-b-2 border-ink pb-2 first:mt-0">
      <h2 className="text-xl font-extrabold tracking-[-0.01em] text-ink">{children}</h2>
      {aside && <span className="text-sm text-subtle">{aside}</span>}
    </div>
  );
}

export const field = "w-full min-w-0 rounded-[10px] border-[1.5px] border-line bg-card px-3 py-2 text-ink outline-none focus:border-ink";
