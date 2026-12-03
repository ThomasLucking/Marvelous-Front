/**
 * When a picture counts as seen for its Scanline draw (spec 12): a quarter of
 * it in view. The huge top margin counts everything above the viewport as seen,
 * so a picture skipped by a fast scroll or an anchor jump still counts.
 */
export const SCANLINE_TRIGGER = { threshold: 0.25, rootMargin: "100000px 0px 0px 0px" } as const;
