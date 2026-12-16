import { describe, expect, it } from "vitest";

import { panels, type Member } from "@/data/panels";

const panel = panels.find((p) => p.year === "2027-28");
const members: Member[] = panel?.sections.flatMap((s) => s.members) ?? [];
const byName = (name: string) => members.find((m) => m.name === name);

describe("2027-2028 executive panel", () => {
  it("holds all 27 submitted members", () => {
    expect(panel).toBeDefined();
    expect(members).toHaveLength(27);
    expect(new Set(members.map((m) => m.name)).size).toBe(27);
  });

  it("gives the leadership posts to the submitted people", () => {
    expect(byName("Muammar Daiyan Aritro")?.role).toBe("President");
    expect(byName("Arib Muhtasim")?.role).toBe("Vice President");
    expect(byName("Tasfia Rahman Labiba")?.role).toBe("Vice President");
    expect(byName("Awwab Bin Omar")?.role).toBe("General Secretary");
    expect(byName("Nazifa Zaman")?.role).toBe("Asst. General Secretary");
    expect(byName("Zunairah Zaid")?.role).toBe("Asst. General Secretary");
    expect(members.filter((m) => m.role === "President")).toHaveLength(1);
  });

  it("places leadership in the same left-to-right order as the 2026-2027 panel", () => {
    expect(panel?.sections[0]?.members.map((m) => [m.name, m.role])).toEqual([
      ["Arib Muhtasim", "Vice President"],
      ["Muammar Daiyan Aritro", "President"],
      ["Tasfia Rahman Labiba", "Vice President"],
      ["Nazifa Zaman", "Asst. General Secretary"],
      ["Awwab Bin Omar", "General Secretary"],
      ["Zunairah Zaid", "Asst. General Secretary"],
    ]);
  });

  it("gives the organizing posts to the submitted people", () => {
    expect(byName("Atia Afsara Arshi")?.role).toBe("Sr. Organizing Secretary");
    expect(byName("Sharika Tasnim")?.role).toBe("Organizing Secretary");
    expect(byName("Abdul Majid")?.role).toBe("Organizing Secretary");
    expect(byName("Ridita Reja")?.role).toBe("Treasurer");
    for (const name of ["Tasfia Hayat Fatiha", "Mst. Afiath Fatema Chowdhury Wasifa", "Raksan Kader"]) {
      expect(byName(name)?.role).toBe("Asst. Organizing Secretary");
    }
  });

  it("orders the organizing department in senior, assistant, and treasurer rows", () => {
    expect(panel?.sections[1]?.members.map((m) => [m.name, m.role])).toEqual([
      ["Sharika Tasnim", "Organizing Secretary"],
      ["Atia Afsara Arshi", "Sr. Organizing Secretary"],
      ["Abdul Majid", "Organizing Secretary"],
      ["Tasfia Hayat Fatiha", "Asst. Organizing Secretary"],
      ["Mst. Afiath Fatema Chowdhury Wasifa", "Asst. Organizing Secretary"],
      ["Raksan Kader", "Asst. Organizing Secretary"],
      ["Ridita Reja", "Treasurer"],
    ]);
  });

  it("matches the previous panel's joint secretary order and role labels", () => {
    expect(panel?.sections[2]?.members.map((m) => [m.name, m.role])).toEqual([
      ["Mohammad Zawad", "Olympiads | Math"],
      ["Mahir Areeb", "Olympiads | Physics"],
      ["Iyas Mahrus Khan", "Olympiads | Biology"],
      ["Masrur Chowdhury Eshan", "IT and Tech"],
      ["Abu Musa Ashyari", "Photography"],
      ["Tabassum Akter Tithi", "Public Relations"],
      ["Jannatul Bakia Hiya", "Public Relations"],
      ["Farhana Jannat Maisha", "Content Management"],
      ["Mashrafee Islam", "Content Management"],
      ["Misbahul Hasan", "Graphics"],
      ["Zuairia Tuli", "Logistics"],
      ["Syed Muhammad Adib", "Logistics"],
      ["Sadia Samara Zaman", "Publications"],
    ]);
  });

  it("adds the photography co-executive", () => {
    expect(byName("Taosif Rahman")?.role).toBe("Co-executive | Photography");
  });

  it("uses all 26 supplied portraits only in the 2027-2028 panel", () => {
    const suppliedPortraits = members.filter((m) => m.name !== "Muammar Daiyan Aritro");
    expect(suppliedPortraits).toHaveLength(26);
    for (const member of suppliedPortraits) {
      expect(member.img).toMatch(/^\/__l5e\/assets-v1\/.+\.webp$/);
    }

    const previousMembers = panels.find((p) => p.year === "2026-27")?.sections.flatMap((s) => s.members) ?? [];
    expect(previousMembers).toHaveLength(29);
    for (const member of previousMembers) {
      expect(member.img).not.toContain("/__l5e/assets-v1/");
    }
  });

  it("keeps class codes and private response fields off the cards", () => {
    for (const m of members) {
      expect(m.name).not.toMatch(/EMDS|EMMS|BMDS|BMMS/i);
      expect(m.role).not.toMatch(/EMDS|EMMS|BMDS|BMMS/i);
      expect(Object.keys(m).sort()).toEqual(["alt", "img", "name", "role", ...(m.facebook ? ["facebook"] : []), ...(m.instagram ? ["instagram"] : [])].sort());
    }
  });
});
