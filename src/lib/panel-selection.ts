import { panels } from "@/data/panels";

// Missing year uses the established default; an unknown year must not show another session.
export function selectPanel(year?: string) {
  return year === undefined ? panels[0] : panels.find((panel) => panel.year === year);
}
