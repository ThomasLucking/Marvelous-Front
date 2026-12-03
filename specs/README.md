# Specs: POC v3 → React app

The POC v3 Control (`pocs/v3/`, no `?v=`) cut into small specs. One spec = one piece of work you can finish, check and forget. Words come from [`docs/CONTEXT.md`](../docs/CONTEXT.md); values from [`docs/design-system.md`](../docs/design-system.md). Where a spec and the POC disagree, the POC wins and the spec gets fixed, unless the POC breaks a hard rule in `CLAUDE.md`: then the rule wins and the spec says so (as spec 14 does). Order: hard rules > POC > spec.

Serve the reference: `cd pocs/v3 && python3 -m http.server 4175` → `/`, `?theme=arcade`, `?theme=cartridge`.

## Order

Build top to bottom. Each spec only needs the ones above it.

| # | Spec | Phase | Needs | Size |
|---|---|---|---|---|
| 01 | [Tokens, Themes, fonts](01-tokens-themes-fonts.md) | Foundation | — | 2–3 h |
| 02 | [System page](02-system-page.md) | Foundation | 01 | 1 h |
| 03 | [Template and grid](03-template-grid.md) | Foundation | 01 | 1–2 h |
| 04 | [Atoms and Invert states](04-atoms-invert.md) | Pieces | 02 | 2–3 h |
| 05 | [Geometric art](05-geometric-art.md) | Pieces | 04 | 1–2 h |
| 06 | [SectionHeading and Card](06-section-heading-card.md) | Pieces | 05 | 2 h |
| 07 | [ServiceRow](07-service-row.md) | Pieces | 04 | 2 h |
| 08 | [Header and Hero (static)](08-header-hero.md) | Sections | 03, 04 | 2 h |
| 09 | [Services, Projects, Articles](09-services-projects-articles.md) | Sections | 06, 07 | 1–2 h |
| 10 | [Clients, CTA banner, Footer](10-clients-cta-footer.md) | Sections | 04 | 2 h |
| 11 | [Wake refresh](11-wake-refresh.md) | Motion | 08 | 3–4 h |
| 12 | [Scanline draw](12-scanline-draw.md) | Motion | 11 | 2 h |
| 13 | [Drift](13-drift.md) | Motion | 10 | 30 min |
| 14 | [Falling blocks](14-falling-blocks.md) | Motion | 08 | 4–6 h |
| 15 | [Theme switch and deploy](15-theme-switch-deploy.md) | Ship | all | 2–3 h |
| 16 | [Theme switch control](16-theme-switch-control.md) | Ship | 08, 15 | 1–2 h |

Total: roughly 4–5 working days.

## Why this order

1. **Tokens first.** Every component reads semantic tokens (hard rule 2). Build anything before them and you rewrite its colours later.
2. **A place to look before a page to look at.** The `/system` page shows each piece in all three Themes as soon as it exists.
3. **Static before motion.** Every section is drawn and correct with no motion. Motion only wraps finished sections (Behaviour wrappers draw nothing), and the static page is also what `prefers-reduced-motion` shows.
4. **Motion from shared to isolated.** The Wake refresh brings the shared pieces (Motion's `useReducedMotion`, timing from tokens). Scanline draw reuses the same hook. Drift is one CSS rule. Falling blocks is the biggest and stands alone, so it goes last and can slip without blocking anything.
5. **Ship last.** Theme switch and GitHub Pages need the finished page.

## Spec format

Every spec has the same six parts, so you always know where to look:

- **What**: one line.
- **Port from**: the exact POC files and lines.
- **Build**: the files it creates in `src/`.
- **Rules**: the hard rules (CLAUDE.md) that bite here.
- **Done when**: checks. All ticked = spec done.
- **Not here**: what belongs to another spec.

## Rules every spec inherits

1. Colour by Role only; components use semantic tokens only (no `--ink-*`, `--piece-*`, hex).
2. No `transition`, tween, spring or easing. Drift is the only smooth motion.
3. Hover styles only inside `@media (hover: hover)`. Hover, focus, press = instant Invert.
4. Square corners. The ServiceRow toggle is the one circle.
5. Check in all three Themes (`data-theme` none / `arcade` / `cartridge`) and with reduced motion on.
