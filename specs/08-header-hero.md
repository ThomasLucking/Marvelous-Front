# 08 · Header and Hero (static)

**What:** the top bar and the Hero, fully drawn, no motion yet.

**Port from:**
- `pocs/v3/index.html` lines 48–90.
- `pocs/v3/base.css` lines 527–623 (Header, nav, FR/EN, Hero) and responsive lines 747–795.
- `pocs/v3/roles.css` "Nav (I)" block.

**Build** (`src/components/organisms/`):
- `Header`: brand "Margin." (period is the AccentWord in brand style), nav (Services, Work, Journal, Contact → section anchors), FR/EN group.
- `Hero`: Label, h1 with AccentWord, lede in Ink-muted, two LinkCta (solid "Start a project", outline "See our work"), and a `<figure>` with an empty picture frame + caption "Fig. 1: falling blocks, stepped". Copy 7 columns, picture 5.

**Rules:**
- Header rule: 2px nav Role colour. Nav links and FR/EN Invert to nav Role fill + Bevel; current language stays filled.
- Below 640px the nav links hide; brand and FR/EN stay.
- Below 1024px the Hero stacks (copy, then picture).
- FR/EN: EN only for now; FR is a link that does nothing yet (open question: real FR copy?).
- Mark the elements that get a Ghost outline later (`data-ghost` in the POC): brand, nav list, FR/EN, Label, h1, lede, each CTA, picture frame. A prop or data attribute is enough.

**Done when:**
- [x] Header and Hero match the POC at 375, 800 and 1440px in three Themes (POC with JS disabled shows the static state).
- [x] Nav anchors scroll to their sections.

**Not here:** Wake refresh (11), Falling blocks canvas (14).
