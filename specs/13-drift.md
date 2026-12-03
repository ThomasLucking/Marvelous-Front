# 13 · Drift

**What:** the client logo strip moves left to right forever, 45s per loop. The one smooth motion on the site.

**Port from:** `pocs/v3/base.css` lines 642–685 and the reduced-motion block (892–911).

**Build:** `src/components/wrappers/Drift.tsx` (or a CSS class on the Clients track): `translateX(-50%) → 0`, linear, infinite, `--motion-drift`.

**Rules:**
- Pauses while the pointer is over the strip (`@media (hover: hover)` only) and while anything inside has focus.
- Reduced motion: no animation; the strip scrolls sideways by hand (`overflow-x: auto`).
- This is the only `linear`/smooth animation allowed. Add a comment saying so (ADR 0003), so nobody copies it elsewhere.

**Done when:**
- [x] The loop has no visible jump at the seam.
- [x] Hover pauses, Tab into the strip pauses.
- [x] Reduced motion: still, scrollable.

**Not here:** anything else that moves.
