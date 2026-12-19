import type { Member } from "@/data/panels";
import { useIsMobile } from "@/hooks/use-mobile";
import { MemberCard } from "@/components/MemberCard";

// Match document and keyboard order to the established center-first phone layout.
export function LeadershipRow({ members, eager = false }: { members: Member[]; eager?: boolean }) {
  const mobile = useIsMobile();
  const entries = members.map((member, column) => ({ member, column }));
  if (mobile) entries.sort((a, b) => (a.column === 1 ? -1 : b.column === 1 ? 1 : a.column - b.column));
  const columns = ["md:col-start-1", "md:col-start-2", "md:col-start-3"];
  return (
    <div className="leadership-grid">
      {entries.map(({ member, column }) => (
        <MemberCard key={member.name} m={member} eager={eager} priority={eager && column === 1}
          highlight={column === 1} className={`${columns[column] ?? ""} ${column === 1 ? "leadership-center" : ""}`} />
      ))}
    </div>
  );
}