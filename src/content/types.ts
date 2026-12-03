import type { THEMES } from "@/constants/themes";

/** A Theme id; undefined is the default (Bauhaus Light). */
export type ThemeId = (typeof THEMES)[number]["id"];

/** One button of the Theme switch. */
export type ThemeOption = { id: ThemeId; label: string };

/** A heading with one Accent word: `${before}<AccentWord>${accent}</AccentWord>${after}`. */
export type Accented = { before: string; accent: string; after: string };

export type Link = { label: string; href: string };

/**
 * One Geometric art shape (spec 05). x, y, w, h are % of the art box;
 * h defaults to a square. `color` N maps to --color-shape-N, never a colour value.
 */
export type Shape = {
  kind: "rect" | "circle" | "half" | "quarter" | "triangle" | "diamond" | "ring";
  x: number;
  y: number;
  w: number;
  h?: number;
  color: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  rot?: number;
};

/** One placeholder client mark, never a real brand. */
export type ClientLogo = {
  name: string;
  style: "plain" | "serif" | "caps" | "heavy";
  /** Decorative glyph before the name (aria-hidden). */
  mark?: string;
};

/** One service in the Services section (spec 07). */
export type Service = {
  num: string;
  title: string;
  /** Bold first line of the open panel. */
  lead: string;
  body: string;
  deliverables: string[];
};
