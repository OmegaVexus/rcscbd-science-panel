import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LeadershipRow } from "@/components/LeadershipRow";
import { useIsMobile } from "@/hooks/use-mobile";

vi.mock("@/hooks/use-mobile", () => ({ useIsMobile: vi.fn() }));
afterEach(cleanup);
const members = [
  { name: "Left VP", role: "Vice President", alt: "Vice President", img: "" },
  { name: "Center President", role: "President", alt: "President", img: "" },
  { name: "Right VP", role: "Vice President", alt: "Vice President", img: "" },
];

describe("leadership reading order", () => {
  it("keeps the president between the VPs on desktop", () => {
    vi.mocked(useIsMobile).mockReturnValue(false);
    render(<LeadershipRow members={members} />);
    expect(screen.getAllByRole("article").map((card) => card.getAttribute("aria-label"))).toEqual(["Left VP", "Center President", "Right VP"]);
  });
  it("places the president first in document order on phones", () => {
    vi.mocked(useIsMobile).mockReturnValue(true);
    render(<LeadershipRow members={members} />);
    expect(screen.getAllByRole("article").map((card) => card.getAttribute("aria-label"))).toEqual(["Center President", "Left VP", "Right VP"]);
  });
});