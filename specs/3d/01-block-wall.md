# 3D · 01 · Block wall

**What:** a front-page section between Articles and Clients, headed "Built block by block": the seven pieces tiled into a 3D wall of Clay pieces with Ink outlines ([ADR 0004](../../docs/adr/0004-block-wall-smooth-motion.md)).

**Start from:** the `/example_3d` sketch: `BlockWall3d.tsx`, `lib/blockWall.ts`, `constants/blockWall.ts`. The demo page stays and shares the atom.

**Behaviour:**
1. Pieces are Clay (`--color-paper`, so a resting front matches the page) with `--color-ink` outlines; a piece shows its `--color-shape-N` colour only while it glides.
2. The camera Sways ±15°; on hover devices it also follows the pointer the same way, up to 10° (cursor right → camera right, cursor up → camera up).
3. three.js loads only when the section nears the viewport; the band is empty Paper until then, and the wall appears with a Scanline draw.
4. Band: 21:9 on desktop, 4:3 under 768px.
5. Calm and clickable (`interactive`): a depth step every 550ms, a slow glide; a clicked piece pops out one cell in ~150ms, lit, holds 0.7s, then sinks back and fades. Reduced motion: a click toggles the colour only.

**Done when:**
- [x] Section sits between Articles and Clients, in three Themes.
- [x] The front page's first-load bundle does not grow (three.js is its own chunk; the section adds ~1 kB).
- [x] Reduced motion: one still wall. Touch: no pointer follow.
- [x] Docs updated: CLAUDE.md rules 3–4, ARCHITECTURE.md, Drift in CONTEXT.md.
