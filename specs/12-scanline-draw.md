# 12 · Scanline draw

**What:** a picture draws top to bottom in 8 bands behind a 2px Ink line, once, the first time it enters the viewport.

**Port from:**
- `pocs/v3/refresh.js` lines 21–37 and 63–67 (IntersectionObserver, once, huge top margin).
- `pocs/v3/base.css` lines 797–838 (clip-path keyframes + beam, both `steps(8, jump-start)` over 640ms).

**Build:**
- `src/hooks/useInViewOnce.ts`.
- `src/components/wrappers/ScanlineDraw.tsx`: wraps a picture frame; hidden until triggered, then plays the stepped clip + beam once.
- Wrap every Card's GeometricArt. The Hero has no Scanline draw: its picture is the Falling blocks canvas (14), and the POC's scanline keyframes only target `img` and `.art`.

**Rules:**
- Trigger: threshold 0.25, root margin `100000px 0 0 0`, so a picture skipped by a fast scroll or an anchor jump still draws (above the viewport counts as seen).
- Stepped only: `steps(var(--scanline-bands), jump-start)`. No fade.
- Plays once per picture per page load. Scrolling back does nothing.
- Reduced motion: picture shown at once, no beam.
- No JS: pictures visible.

**Done when:**
- [x] Scrolling to Projects draws each card picture once, in 8 visible jumps.
- [x] Clicking the "Journal" nav link jumps past Projects; Projects pictures are drawn when you scroll back up.
- [x] Reduced motion: all pictures visible, no beam.

**Not here:** the Falling blocks canvas (it has its own motion, 14).
