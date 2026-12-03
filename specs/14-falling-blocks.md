# 14 · Falling blocks

**What:** the Hero picture: a 12 × 9 canvas where Piece-coloured blocks drop one row per 200ms tick and stack. A full row Flashes and clears; a full board Flashes and restarts.

**Port from:** `pocs/v3/tetromino.js` (whole file), `pocs/v3/roles.css` "Hero media" block.

**Build:**
- `src/components/atoms/FallingBlocks.tsx`: a `<canvas role="img" aria-label="Coloured blocks falling and stacking, one row at a time">`.
- Pure logic in `src/lib/fallingBlocks.ts` (board, 7-bag, rotations, greedy autoplayer, line clear) with no DOM, so it can be unit-tested.

**Behaviour:**
1. Board 12 cols × 9 rows. Pieces come from a shuffled bag of all seven.
2. An autoplayer tries every rotation and column and keeps the best score: `-0.51·height +0.76·lines -0.36·holes -0.18·bumpiness + small random`.
3. Each tick (`--motion-fall`) the piece drops one row. The cells it just left keep an Ink-faint outline for one tick (Ghosting).
4. Full row: one Flash frame (`--color-flash`), then cleared.
5. Stack reaches the top: whole board Flashes, clears, play restarts.

**Rules:**
- Colours read from semantic tokens at draw time, so the Theme recolours it live: Paper, `--color-ink-faint`, `--color-flash`, the Bevel tokens, and each piece via `--color-shape-N` (z→1, o→2, j→3, s→4, t→5, l→6, i→7).
- **Fix from the POC:** `tetromino.js` reads `--piece-*` directly, which breaks hard rule 2. Do not copy that line.
- Crisp pixels: backing store = displayed size × devicePixelRatio, cell edges rounded to device pixels; refit on resize.
- Runs only while the Hero is on screen and the tab is visible.
- Reduced motion: one static stack, no loop. Reacts live when the setting changes.
- Hidden during the Ghost state of the Wake refresh.

**Done when:**
- [ ] Looks and ticks like the POC side by side, in three Themes.
- [ ] Switching Theme recolours it at once, mid-run or as the static stack (reduced motion).
- [ ] Scrolling away stops the timer (no ticks in the Performance panel).
- [ ] Unit tests for line clear and game-over restart pass.

Do it in two passes if it helps: (a) static stack only (that is the reduced-motion version), (b) the loop.

**Not here:** Scanline draw (the canvas does not use it).
