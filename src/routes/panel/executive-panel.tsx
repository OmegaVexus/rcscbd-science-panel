import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { panels } from "@/data/panels";
import { MemberCard } from "@/components/MemberCard";
import { ScienceBackground } from "@/components/ScienceBackground";

const SITE = "https://www.rcscbd.org";

export const Route = createFileRoute("/panel/executive-panel")({
  validateSearch: z.object({ year: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Executive Panel | RCSC" },
      { name: "description", content: "Meet the executive panel of the Rajuk College Science Club." },
      { property: "og:title", content: "Executive Panel | RCSC" },
      { property: "og:description", content: "Meet the executive panel of the Rajuk College Science Club." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExecutivePanel,
});

const navItems = [
  ["Home", "/"],
  ["Achievements", "/achievements"],
  ["Events", "/events"],
  ["About", "/about"],
  ["Resources", "/resources"],
] as const;
const panelLinks = [
  ["Executive Panel", "/panel/executive-panel"],
  ["Teachers’ Panel", "/panel/teachers-panel"],
  ["Advisor Panel", "/panel/advisor-panel"],
  ["Founder Panel", "/panel/founder-panel"],
] as const;

const navLink = "text-sm font-medium uppercase tracking-widest text-muted-foreground transition-all duration-200 hover:text-foreground";

function Nav() {
  const [first, ...rest] = navItems;
  return (
    <div className="fixed top-0 left-1/2 z-50 w-full -translate-x-1/2 border-b border-b-white/5 bg-white/1 backdrop-blur-xs">
      <div className="mx-auto flex w-[90dvw] max-w-6xl items-center justify-between px-4">
        <div className="flex items-center pl-2">
          <img alt="Logo" width={54} height={54} src={`${SITE}/_next/image?url=%2Flogo256x256.png&w=128&q=75`} />
          <ul className="ml-10 hidden items-center gap-6 py-5 font-geist lg:flex">
            {first && <li><a className={navLink} href={`${SITE}${first[1]}`}>{first[0]}</a></li>}
            {rest.slice(0, 1).map(([l, h]) => <li key={l}><a className={navLink} href={`${SITE}${h}`}>{l}</a></li>)}
            <li className="group relative px-2 py-2">
              <span className="cursor-pointer text-sm font-medium tracking-widest text-foreground uppercase">Panel</span>
              <ul className="pointer-events-none invisible absolute top-full left-0 w-full min-w-55 translate-y-2 overflow-hidden rounded-xl border border-primary/20 border-b-white/5 bg-black/50 opacity-0 backdrop-blur-md transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {panelLinks.map(([l, h], i) => (
                  <li key={l}>
                    <a href={i === 0 ? h : `${SITE}${h}`} className={`block px-5 py-3 text-sm font-medium tracking-widest uppercase transition-colors duration-150 ${i === 0 ? "bg-primary/20 text-foreground" : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"}`}>{l}</a>
                  </li>
                ))}
              </ul>
            </li>
            {rest.slice(1).map(([l, h]) => <li key={l}><a className={navLink} href={`${SITE}${h}`}>{l}</a></li>)}
          </ul>
        </div>
        <div className="flex items-center py-5">
          <a href={`${SITE}/registration`} className="shiny-cta rounded-full px-6 py-3 text-sm tracking-wide">Member Registration</a>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-12 mb-8 w-full text-center">
      <h2 className="bg-linear-to-r from-primary/80 to-primary bg-clip-text text-3xl font-black tracking-widest text-transparent uppercase drop-shadow-[0_0_10px_rgba(0,210,255,0.3)] md:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-linear-to-r from-primary to-secondary" />
    </div>
  );
}

function ExecutivePanel() {
  const { year } = Route.useSearch();
  const navigate = Route.useNavigate();
  const panel = panels.find((p) => p.year === year) ?? panels[0];
  if (!panel) return null;
  const [top, ...others] = panel.sections;
  const lead = top?.members ?? [];
  // On mobile the middle (senior) card of each row shows first.
  const row = (ms: typeof lead, eager = false) =>
    ms.map((m, i) => (
      <MemberCard key={m.name} m={m} highlight eager={eager} priority={eager && i === 1} className={i === 1 ? "order-1 md:order-2 md:-mt-8" : "order-2 md:order-[auto]"} />
    ));

  return (
    <div className="dark relative min-h-screen w-full font-sans text-foreground">
      <ScienceBackground />
      <Nav />
      <section className="panel-content relative z-10 flex min-h-screen flex-col items-center pt-24 pb-20">
        <div className="relative mx-auto flex w-full max-w-300 flex-col items-center">
          <div className="mb-10 animate-[slideUp_0.8s_ease_forwards] text-center">
            <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tighter text-foreground uppercase drop-shadow-[0_0_15px_rgba(0,210,255,0.6)]">
              Executive Panel <span className="text-primary">{panel.year}</span>
            </h1>
            <label className="mt-6 inline-flex items-center gap-3 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Panel year
              <span className="relative">
                <select
                  aria-label="Panel year"
                  value={panel.year}
                  onChange={(e) => navigate({ to: ".", search: { year: e.target.value } })}
                  className="cursor-pointer appearance-none rounded-full border-2 border-primary/30 bg-white/5 py-2 pr-10 pl-5 text-sm font-bold tracking-wider text-primary backdrop-blur-[15px] transition hover:border-primary focus:border-primary focus:outline-hidden"
                >
                  {panels.map((p) => (
                    <option key={p.year} value={p.year} className="bg-card text-foreground">{p.label} Panel</option>
                  ))}
                </select>
                <svg className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-primary" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </span>
            </label>
          </div>

          {panel.sections.length === 0 ? (
            <div className="mt-6 w-full max-w-xl rounded-2xl border-2 border-white/10 bg-white/5 p-12 text-center backdrop-blur-[15px]">
              <p className="text-xl font-bold tracking-wide uppercase">Panel coming soon</p>
              <p className="mt-2 text-sm text-muted-foreground">The {panel.label} executive panel hasn't been announced yet.</p>
            </div>
          ) : (
            <>
              <div className="mb-16 grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">{row(lead.slice(0, 3), true)}</div>
              <div className="mb-4 grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">{row(lead.slice(3, 6))}</div>
              {others.map((s, idx) => {
                const isCurrentOrganizing = panel.year === "2027-28" && s.title === "Organizing Dept." && s.members.length === 7;
                return (
                  <div key={s.title ?? idx} className="flex w-full flex-col items-center">
                    {s.title && <SectionTitle title={s.title} />}
                    {isCurrentOrganizing ? (
                      <div className="w-full max-w-5xl">
                        <div className="mb-8 grid w-full grid-cols-1 gap-6 md:grid-cols-3">{row(s.members.slice(0, 3))}</div>
                        <div className="mb-6 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
                          {s.members.slice(3, 6).map((m) => <MemberCard key={m.name} m={m} />)}
                        </div>
                        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
                          {s.members[6] && <MemberCard m={s.members[6]} className="md:col-start-2" />}
                        </div>
                      </div>
                    ) : (
                      <div className={`grid w-full grid-cols-1 gap-6 sm:grid-cols-2 ${s.members.length <= 3 ? "max-w-225 md:grid-cols-3" : "lg:grid-cols-4"}`}>
                        {s.members.map((m) => (
                          <MemberCard
                            key={m.name}
                            m={m}
                            className={panel.year === "2027-28"
                              ? m.name === "Sadia Samara Zaman"
                                ? "sm:col-span-2 sm:w-[calc((100%_-_1.5rem)/2)] sm:justify-self-center lg:col-span-4 lg:w-[calc((100%_-_4.5rem)/4)]"
                                : m.name === "Taosif Rahman"
                                  ? "sm:col-span-2 sm:w-[calc((100%_-_1.5rem)/2)] sm:justify-self-center md:col-span-1 md:col-start-2 md:w-full"
                                  : ""
                              : ""}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
