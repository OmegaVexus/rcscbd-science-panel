import { useEffect, useRef } from "react";
import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { z } from "zod";
import { panels } from "@/data/panels";
import { selectPanel } from "@/lib/panel-selection";
import { MemberCard } from "@/components/MemberCard";
import { LeadershipRow } from "@/components/LeadershipRow";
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
  ["Home", "/"], ["Achievements", "/achievements"], ["Events", "/events"], ["About", "/about"], ["Resources", "/resources"],
] as const;
const panelLinks = [
  ["Executive Panel", "/panel/executive-panel"], ["Teachers’ Panel", "/panel/teachers-panel"], ["Advisor Panel", "/panel/advisor-panel"], ["Founder Panel", "/panel/founder-panel"],
] as const;

function PanelLinks({ year }: { year: string | undefined }) {
  return <>{panelLinks.map(([label, href], i) => i === 0 ? (
    <Link key={label} to="/panel/executive-panel" search={year === undefined ? {} : { year }} aria-current="page" onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}>{label}</Link>
  ) : <a key={label} href={`${SITE}${href}`}>{label}</a>)}</>;
}

function Nav({ year }: { year: string | undefined }) {
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => {
        if (!details.contains(event.target as Node)) details.open = false;
      });
    };
    const closeMenus = () => header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((details) => { details.open = false; });
    const breakpoint = window.matchMedia("(min-width: 1200px)");
    document.addEventListener("pointerdown", closeOutside);
    breakpoint.addEventListener("change", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      breakpoint.removeEventListener("change", closeMenus);
    };
  }, []);
  return (
    <header ref={header} className="directory-header" onBlur={(event) => {
      const details = event.target.closest("details");
      if (details && !details.contains(event.relatedTarget)) details.open = false;
    }}>
      <a href="#executive-directory" className="skip-link">Skip to executive panel</a>
      <div className="directory-nav">
        <a href={SITE} aria-label="Rajuk College Science Club home" className="club-logo"><img alt="Rajuk College Science Club" width={44} height={44} src={`${SITE}/_next/image?url=%2Flogo256x256.png&w=128&q=75`} /></a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navItems.slice(0, 2).map(([label, href]) => <a key={label} href={`${SITE}${href}`}>{label}</a>)}
          <details className="nav-disclosure" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
            <summary>Panel <span aria-hidden="true">⌄</span></summary>
            <div className="nav-popover"><PanelLinks year={year} /></div>
          </details>
          {navItems.slice(2).map(([label, href]) => <a key={label} href={`${SITE}${href}`}>{label}</a>)}
        </nav>
        <a href={`${SITE}/registration`} className="registration-link">Member Registration</a>
        <details className="mobile-nav nav-disclosure" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
          <summary aria-label="Navigation menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></summary>
          <nav aria-label="Mobile navigation" className="nav-popover">
            {navItems.map(([label, href]) => <a key={label} href={`${SITE}${href}`}>{label}</a>)}
            <span className="nav-group-label">Panels</span>
            <PanelLinks year={year} />
          </nav>
        </details>
      </div>
    </header>
  );
}

function SectionTitle({ title, description, id }: { title: string; description?: string; id: string }) {
  return (
    <div className="directory-section-heading">
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ExecutivePanel() {
  const { year } = Route.useSearch();
  const navigate = Route.useNavigate();
  const isLoading = useRouterState({ select: (state) => state.isLoading });
  const panel = selectPanel(year);
  const [top, ...others] = panel?.sections ?? [];
  const lead = top?.members ?? [];


  return (
    <div className="dark directory-page relative min-h-screen w-full font-sans text-foreground">
      <ScienceBackground />
      <Nav year={year} />
      <main id="executive-directory" tabIndex={-1} className="panel-content relative z-10">
        <div className="directory-container">
          <div className="directory-intro">
            <p className="directory-eyebrow">Rajuk College Science Club</p>
            <h1>Executive Panel <span>{panel?.label ?? year}</span></h1>
            <p className="directory-description">The people leading our community of science and discovery.</p>
            <div className="directory-toolbar">
              <label htmlFor="panel-year">Academic year</label>
              <div className="year-control">
                <select id="panel-year" aria-label="Panel year" value={panel?.year ?? year ?? ""} onChange={(event) => void navigate({ to: ".", search: { year: event.target.value } })}>
                  {!panel && <option value={year ?? ""}>Unavailable year</option>}
                  {panels.map((item) => <option key={item.year} value={item.year}>{item.label} Panel</option>)}
                </select>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </div>
              {panel && <span className="directory-member-count">{panel.sections.reduce((count, section) => count + section.members.length, 0)} members</span>}
            </div>
            <p role="status" className="sr-only">{isLoading ? "Loading panel" : panel ? `Showing ${panel.label} executive panel` : "This academic year is unavailable"}</p>
          </div>

          <div aria-busy={isLoading} className="directory-sections" key={panel?.year ?? "unavailable"}>
            {!panel || panel.sections.length === 0 ? (
              <div className="directory-empty">
                <h2>{panel ? "Panel coming soon" : "Panel unavailable"}</h2>
                <p>{panel ? `The ${panel.label} executive panel hasn't been announced yet.` : "Choose an available academic year to view its executive panel."}</p>
              </div>
            ) : (
              <>
                <section aria-labelledby="leadership-heading" className="directory-section">
                  <SectionTitle id="leadership-heading" title="President & Vice Presidents" description="Executive leadership" />
                  <LeadershipRow members={lead.slice(0, 3)} eager />
                </section>
                <section aria-labelledby="secretariat-heading" className="directory-section">
                  <SectionTitle id="secretariat-heading" title="General Secretariat" />
                  <LeadershipRow members={lead.slice(3, 6)} />
                </section>
                {others.map((section, index) => {
                  const organizing = panel.year === "2027-28" && section.title === "Organizing Dept." && section.members.length === 7;
                  const title = section.title === "Organizing Dept." ? "Organizing Department" : section.title === "Joint Secretary" ? "Joint Secretaries" : section.title ?? "Members";
                  const id = `department-${index}`;
                  return (
                    <section key={section.title ?? index} aria-labelledby={id} className="directory-section">
                      <SectionTitle id={id} title={title} />
                      {organizing ? (
                        <>
                          <LeadershipRow members={section.members.slice(0, 3)} />
                          <div className="leadership-grid organizing-assistants">{section.members.slice(3, 6).map((member) => <MemberCard key={member.name} m={member} />)}</div>
                          <SectionTitle id="treasurer-heading" title="Treasurer" />
                          <div className="leadership-grid">{section.members[6] && <MemberCard m={section.members[6]} className="md:col-start-2" />}</div>
                        </>
                      ) : (
                        <div className={section.members.length <= 3 ? "leadership-grid small-department-grid" : "department-grid"}>
                          {section.members.map((member) => <MemberCard key={member.name} m={member} className={panel.year === "2027-28" ? member.name === "Sadia Samara Zaman" ? "centered-publications" : member.name === "Taosif Rahman" ? "centered-coexecutive" : "" : ""} />)}
                        </div>
                      )}
                    </section>
                  );
                })}
              </>
            )}
          </div>
          <footer className="directory-footer"><span>Rajuk College Science Club</span><a href={`${SITE}/about`}>About the club <span aria-hidden="true">↗</span></a></footer>
        </div>
      </main>
    </div>
  );
}
