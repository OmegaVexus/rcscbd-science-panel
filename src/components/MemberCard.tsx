import type { Member } from "@/data/panels";

const fb = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const ig = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);

const social =
  "flex h-9 w-9 items-center justify-center rounded-full text-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]";

export function MemberCard({ m, className = "", highlight = false, eager = false, priority = false }: { m: Member; className?: string; highlight?: boolean; eager?: boolean; priority?: boolean }) {
  return (
    <div
      className={`group relative flex w-full flex-col items-center rounded-2xl border-2 border-white/10 bg-white/5 p-[25px_15px] text-center backdrop-blur-[6px] transition duration-300 hover:-translate-y-1.25 hover:border-primary hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] ${
        highlight
          ? "after:absolute after:top-0 after:right-0 after:-z-10 after:h-full after:w-full after:rounded-2xl after:bg-linear-to-br after:from-white/5 after:via-transparent after:to-secondary/10 after:content-['']"
          : ""
      } ${className}`}
    >
      <div className="relative mb-4 aspect-square size-27 rounded-full bg-white/10 p-0.5 transition duration-300 group-hover:bg-linear-to-tr group-hover:from-primary group-hover:to-secondary">
        <div className="aspect-square size-26 overflow-hidden rounded-full bg-card">
          <img alt={m.alt} loading={eager ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" width={104} height={104} src={m.img} className="aspect-square size-26 rounded-full object-cover" />
        </div>
      </div>
      <h3 className="mb-2 text-[1.1rem] leading-tight font-bold tracking-wide text-foreground uppercase">{m.name}</h3>
      <div className="mb-4 inline-block rounded-[10px] bg-primary/8 px-3 py-1 text-[0.75rem] font-semibold tracking-wider text-primary uppercase">{m.role}</div>
      <div className="mt-auto flex gap-2">
        {m.facebook && (
          <a href={m.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on Facebook`} className={`${social} bg-[var(--fb)] hover:bg-[var(--fb-hover)]`}>{fb}</a>
        )}
        {m.instagram && (
          <a href={m.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on Instagram`} className={`${social} bg-[var(--ig)] hover:bg-[var(--ig-hover)]`}>{ig}</a>
        )}
      </div>
    </div>
  );
}
