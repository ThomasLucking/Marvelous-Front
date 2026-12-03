# 06 · SectionHeading and Card

**What:** the two molecules the content sections share.

**Port from:**
- `pocs/v3/base.css` lines 336–354 (SectionHeading), 459–526 (Card).
- `pocs/v3/roles.css` "Project (J) and Article (S) cards" block (`--card-role`, `--card-on-role`).
- `pocs/v3/index.html` lines 221–232 (project card), 274–284 (article card).

**Build** (`src/components/molecules/`):
- `SectionHeading`: h2 with one AccentWord, optional Label or LinkCta on the right, 2px Ink rule under it.
- `Card`: one `<a>` holding GeometricArt, meta, h3 title, then either tags + "See the project" LinkCta (project) or a Label on top + author · read time (article). Prop `role: "project" | "article"`.

**Rules:**
- The `role` prop sets the Role colour for tags and the Invert fill: project → J, article → S.
- Card Invert: whole card takes the Role fill + Bevel, meta and labels take on-role text, tags and the inner LinkCta turn to outlines.
- The card bleeds out by `--gap-stack-sm` (negative margin) so the fill has room around the content.
- One heading level per card (h3), one link per card (the inner LinkCta is a `<span>`).

**Done when:**
- [x] One project card and one article card on `/system`, all states, three Themes.
- [x] Keyboard Tab lands on each card once; focus shows the fill and the nav Role ring.

**Not here:** the grid of 6 / 4 cards (09).
