import { describe, expect, it } from "vitest";
import { selectPanel } from "@/lib/panel-selection";

describe("academic year selection", () => {
  it("preserves the existing default when no year is requested", () => {
    expect(selectPanel()?.year).toBe("2026-27");
  });
  it("shows only the explicitly selected academic year", () => {
    expect(selectPanel("2027-28")?.year).toBe("2027-28");
    expect(selectPanel("2026-27")?.year).toBe("2026-27");
  });
  it("does not substitute another year's data for an unknown year", () => {
    expect(selectPanel("2030-31")).toBeUndefined();
    expect(selectPanel("")).toBeUndefined();
  });
});
