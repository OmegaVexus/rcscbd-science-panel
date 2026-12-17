import { memo, useRef, useState, useEffect } from "react";
import type { Member } from "@/data/panels";

const fb = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const ig = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);

function Portrait({ m, eager, priority }: { m: Member; eager: boolean; priority: boolean }) {
  const [failed, setFailed] = useState(m.img.includes("placehold.co") || !m.img);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // An image can fail before React attaches its error handler during hydration.
    if (image.current?.complete && image.current.naturalWidth === 0) setFailed(true);
  }, []);
  const initials = m.name.trim().split(/\s+/).filter(Boolean).map((part) => part[0]).filter(Boolean);
  return (
    <div className="member-portrait">
      {failed ? (
        <div className="portrait-fallback" role="img" aria-label={`Portrait unavailable for ${m.name}`}>
          <span aria-hidden="true">{[initials[0], initials.length > 1 ? initials.at(-1) : ""].join("")}</span>
        </div>
      ) : (
        <img ref={image} alt={`${m.name} — ${m.alt}`} loading={eager ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" width={104} height={104} src={m.img} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export const MemberCard = memo(function MemberCard({ m, className = "", highlight = false, eager = false, priority = false }: { m: Member; className?: string; highlight?: boolean; eager?: boolean; priority?: boolean }) {
  return (
    <article aria-label={m.name} className={`member-card ${highlight ? "member-card-highlight" : ""} ${m.role === "President" ? "member-card-president" : ""} ${className}`}>
      <Portrait key={m.img} m={m} eager={eager} priority={priority} />
      <h3 className="member-name">{m.name}</h3>
      <p className="member-designation">{m.role}</p>
      <div className="member-socials">
        {m.facebook && <a href={m.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on Facebook`} className="social-link">{fb}</a>}
        {m.instagram && <a href={m.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on Instagram`} className="social-link">{ig}</a>}
      </div>
    </article>
  );
});
