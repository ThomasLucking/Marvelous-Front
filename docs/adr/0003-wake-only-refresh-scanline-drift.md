# Wake-only Refresh, Scanline draw, Drift and Falling blocks

> **Amended by [ADR 0004](0004-block-wall-smooth-motion.md)** (2026-12-03): the Block wall is a second smooth motion, so Drift is no longer the only one. **Amended by [ADR 0005](0005-typewriter-accent-word.md)** (2026-12-03): the Hero Typewriter is a new trigger.

Amends [ADR 0001](0001-eink-motion-model.md). Decided 2026-12-02, when the POC v3 Control (`pocs/v3/`) became the spec. The changes were first tested in POC v2 (`docs/poc-variants.md`).

1. **Refresh triggers.** Only the Wake refresh remains: the Header and Hero go Ghost → Flash → Drawn → Clearing → Settled once on page load. Sections no longer Refresh when they scroll into view: text and layout are always drawn.
2. **Scanline draw.** A picture (Dithered media or Geometric art) draws once, top to bottom in `--scanline-bands` (8) jumps over `--motion-scanline` (640ms), the first time it enters the viewport. Stepped motion.
3. **Drift.** The client logo strip moves continuously left to right over `--motion-drift` (45s). It pauses on hover and focus and stays still with `prefers-reduced-motion`. It replaces the Page-turn strip and is the **one smooth motion** on the site.
4. **Falling blocks.** The Hero picture is a canvas where Piece-coloured blocks drop one row per `--motion-fall` (200ms) tick and stack. A finished row takes one Flash frame and clears; a full board Flashes and restarts. Stepped motion.

We chose this because in the v1 POC the section Refresh on scroll read as the site lagging, and the static Page-turn strip felt lifeless next to the source agency site.

## Considered Options

- **Section Refresh on every scroll-in (ADR 0001 as written)**: rejected because it reads as slow loading.
- **Page-turn logo strip every 2s**: rejected because it felt static; Drift keeps the strip alive.
- **Smooth motion anywhere else**: still rejected. Drift is an exception for the logo strip only.

## Consequences

- Refresh triggers are fixed to page load (Wake refresh). Pictures have their own trigger (first time in the viewport, Scanline draw). Hover, focus and press stay an instant swap.
- `prefers-reduced-motion`: no Flash, no Scanline, no Drift, Falling blocks show one static stack. Static Ghosting stays.
- A contributor who adds a `transition`, tween or spring anywhere except the Drift strip is still breaking ADR 0001.
