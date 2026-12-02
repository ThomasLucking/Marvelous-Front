# 05 · Geometric art

**What:** the card picture: a few flat CSS shapes in the shape colours, inside a 1px Ink frame. Recoloured by the Theme, no image files.

**Port from:**
- `pocs/v3/shapes.css` (whole file: box, 7 shape kinds, the `--x --y --w --h --c --rot` API).
- `pocs/v3/base.css` lines 285–292 (the `.dithered` frame: Paper fill, 1px Ink border).
- `pocs/v3/index.html` lines 227–298: the 10 compositions (6 projects at 4:3, 4 articles at 8:5).

**Build:**
- `src/components/atoms/GeometricArt.tsx`: props `ratio: "4/3" | "8/5"` and `shapes: Shape[]`.
- `type Shape = { kind: "rect" | "circle" | "half" | "quarter" | "triangle" | "diamond" | "ring"; x; y; w; h?; color: 1..7; rot? }`.
- The 10 compositions as data in `src/content/projects.ts` and `articles.ts`.

**Rules:**
- `color` is a number 1–7 that maps to `--color-shape-N`. Never a colour value in content.
- Square shapes by default (`aspect-ratio: 1`); `h` overrides.
- Decorative: `aria-hidden="true"`.

**Done when:**
- [ ] All 10 compositions match the POC side by side (screenshot at 1440px).
- [ ] Switching Theme recolours them.
- [ ] On `/system` in all three Themes.

**Not here:** Scanline draw (12). The card around it (06).
