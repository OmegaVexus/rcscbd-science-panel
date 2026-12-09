import { describe, expect, it } from "vitest";

import { panels, type Member } from "@/data/panels";

const panel = panels.find((p) => p.year === "2027-28");
const members: Member[] = panel?.sections.flatMap((s) => s.members) ?? [];
const byName = (name: string) => members.find((m) => m.name === name);

describe("2027-2028 executive panel", () => {
  it("holds the 17 announced members", () => {
    expect(panel).toBeDefined();
    expect(members).toHaveLength(17);
  });

  it("gives the leadership posts to the announced people", () => {
    expect(byName("Arib")?.role).toBe("Vice President");
    expect(byName("Nazifa")?.role).toBe("Asst. General Secretary");
    for (const name of ["Fatiha", "Wasifa", "Raksan"]) {
      expect(byName(name)?.role).toBe("Asst. Organizing Secretary");
    }
  });

  it("gives each joint secretary the announced portfolio", () => {
    const portfolios: [string, string][] = [
      ["Areeb", "Physics"],
      ["Jawad", "Math"],
      ["Musa", "Photography"],
      ["Ishan", "IT"],
      ["Misbah", "Graphics"],
      ["Tuli", "Logistics"],
      ["Adib", "Logistics"],
      ["Tithi", "Public Relations"],
      ["Hiya", "Public Relations"],
      ["Maisha", "CW"],
      ["Mashrafee", "CW"],
      ["Samara", "Publications"],
    ];
    for (const [name, role] of portfolios) {
      expect(byName(name)?.role).toBe(role);
    }
  });

  it("keeps the class codes off the shown name and post", () => {
    for (const m of members) {
      expect(m.name).not.toMatch(/EMDS|EMMS|BMDS|BMMS/);
      expect(m.role).not.toMatch(/EMDS|EMMS|BMDS|BMMS/);
    }
  });
});
