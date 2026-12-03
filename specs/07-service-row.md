# 07 · ServiceRow

**What:** one expandable service card: number · title · round toggle; open shows a lead, a paragraph and three deliverables.

**Port from:**
- `pocs/v3/base.css` lines 356–457 (+ responsive lines 747–785).
- `pocs/v3/roles.css` "Service (T)" block and the `.service-row__num` block at the end.
- `pocs/v3/index.html` lines 101–117 (one row) and 99–214 (the six).

**Build:** `src/components/molecules/ServiceRow.tsx` with props `num, title, lead, body, deliverables[3]`. Content in `src/content/services.ts`.

**Rules:**
- Native `<details>`/`<summary>`. Several can be open at once. Opening is instant: no height animation.
- Card: Surface fill, 1px Ink-faint border, square corners.
- Number: Jersey 10 (`--font-numeral`, 1.75rem), service Role colour.
- Toggle: the page's one circle. service Role fill + Bevel, "+" closed, "−" open. Hover/focus: Invert to Ink, no Bevel. Card border turns service Role on hover.
- Open: two columns (lead + Ink-muted paragraph | "What you get" + 3 deliverables with service-Role "→" and Ink-faint rules). Below 1024px they stack.
- Deliverables list labelled by its "What you get" Label (`aria-labelledby`).

**Done when:**
- [x] One closed and one open row on `/system`, three Themes.
- [x] Enter/Space toggles it; screen reader announces expanded/collapsed.
- [x] At 375px the number, title and toggle fit on one row.

**Not here:** the Services section around it (09).
