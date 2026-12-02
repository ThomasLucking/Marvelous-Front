/** GeometricArt (spec 05): SVG viewBox height for a box 100 units wide. */
export const ART_HEIGHT = { "4/3": 75, "8/5": 62.5 } as const;

/** Shape colour N → --color-shape-N. Static class names so Tailwind sees them. */
export const SHAPE_FILL = {
  1: "fill-shape-1",
  2: "fill-shape-2",
  3: "fill-shape-3",
  4: "fill-shape-4",
  5: "fill-shape-5",
  6: "fill-shape-6",
  7: "fill-shape-7",
} as const;

export const SHAPE_STROKE = {
  1: "stroke-shape-1",
  2: "stroke-shape-2",
  3: "stroke-shape-3",
  4: "stroke-shape-4",
  5: "stroke-shape-5",
  6: "stroke-shape-6",
  7: "stroke-shape-7",
} as const;

/** Ring band in viewBox units: the POC's 0.9rem border on a 409px-wide project art box. */
export const RING_WIDTH = 3.52;
