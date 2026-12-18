import type { Category } from "../types/term";

export type NoteTone = "yellow" | "pink" | "blue" | "green" | "orange";

const CATEGORY_TONES: Record<Category, NoteTone> = {
  Frontend: "blue",
  Backend: "green",
  Networking: "orange",
  DevOps: "pink",
  "AI & Data": "yellow",
  "Core CS": "blue",
};

/**
 * Deterministic sticky-note tone for a glossary category. Two categories may
 * share a tone, but never two adjacent ones in the category pill bar.
 */
export function getStickyTone(category: Category): NoteTone {
  return CATEGORY_TONES[category] ?? "yellow";
}

/**
 * Deterministic tilt for a sticky note, derived from the slug so the same
 * term always tilts the same way across renders. Range: -2deg..2deg.
 */
export function getTilt(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 997;
  }
  return (hash % 5) - 2;
}