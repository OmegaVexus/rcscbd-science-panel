import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemberCard } from "@/components/MemberCard";

afterEach(cleanup);
const member = { name: "Test Member", role: "Vice President", alt: "Vice President", img: "https://example.org/portrait.webp" };

describe("member portrait fallback", () => {
  it("keeps the member and role visible when the photo fails", () => {
    render(<MemberCard m={member} />);
    fireEvent.error(screen.getByRole("img", { name: "Test Member — Vice President" }));
    expect(screen.getByRole("img", { name: "Portrait unavailable for Test Member" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Test Member" })).toBeTruthy();
    expect(screen.getByText("Vice President")).toBeTruthy();
  });
  it("uses initials instead of requesting a known placeholder image", () => {
    render(<MemberCard m={{ ...member, img: "https://placehold.co/400x400" }} />);
    expect(screen.getByRole("img", { name: "Portrait unavailable for Test Member" }).textContent).toBe("TM");
  });
});
