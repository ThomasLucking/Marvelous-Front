# Specs: POC v3 → React app

The POC v3 Control (`pocs/v3/`, no `?v=`) cut into small specs. One spec = one piece of work you can finish, check and forget. Words come from [`docs/CONTEXT.md`](../docs/CONTEXT.md); values from [`docs/design-system.md`](../docs/design-system.md). Where a spec and the POC disagree, the POC wins and the spec gets fixed, unless the POC breaks a hard rule in `CLAUDE.md`: then the rule wins and the spec says so (as spec 14 does). Order: hard rules > POC > spec.

Serve the reference: `cd pocs/v3 && python3 -m http.server 4175` → `/`, `?theme=arcade`, `?theme=cartridge`.

## Order

Build top to bottom. Each spec only needs the ones above it. After the 16: [`3d/`](3d/) holds the Block wall spec.

| # | Spec | Phase | Needs | Size | Status |
|---|---|---|---|---|---|
| 01 | [Tokens, Themes, fonts](01-tokens-themes-fonts.md) | Foundation | — | 2–3 h | Done, [#7](https://github.com/ThomasLucking/Marvelous-Front/pull/7) |
| 02 | [System page](02-system-page.md) | Foundation | 01 | 1 h | Done, [#24](https://github.com/ThomasLucking/Marvelous-Front/pull/24) |
| 03 | [Template and grid](03-template-grid.md) | Foundation | 01 | 1–2 h | Done, [#26](https://github.com/ThomasLucking/Marvelous-Front/pull/26) |
| 04 | [Atoms and Invert states](04-atoms-invert.md) | Pieces | 02 | 2–3 h | Done, [#27](https://github.com/ThomasLucking/Marvelous-Front/pull/27) |
| 05 | [Geometric art](05-geometric-art.md) | Pieces | 04 | 1–2 h | Done, [#30](https://github.com/ThomasLucking/Marvelous-Front/pull/30) |
| 06 | [SectionHeading and Card](06-section-heading-card.md) | Pieces | 05 | 2 h | Done, [#32](https://github.com/ThomasLucking/Marvelous-Front/pull/32) |
| 07 | [ServiceRow](07-service-row.md) | Pieces | 04 | 2 h | Done, [#33](https://github.com/ThomasLucking/Marvelous-Front/pull/33) |
| 08 | [Header and Hero (static)](08-header-hero.md) | Sections | 03, 04 | 2 h | Done, [#34](https://github.com/ThomasLucking/Marvelous-Front/pull/34) |
| 09 | [Services, Projects, Articles](09-services-projects-articles.md) | Sections | 06, 07 | 1–2 h | Done, [#35](https://github.com/ThomasLucking/Marvelous-Front/pull/35) |
| 10 | [Clients, CTA banner, Footer](10-clients-cta-footer.md) | Sections | 04 | 2 h | Done, [#36](https://github.com/ThomasLucking/Marvelous-Front/pull/36) |
| 11 | [Wake refresh](11-wake-refresh.md) | Motion | 08 | 3–4 h | Done, [#37](https://github.com/ThomasLucking/Marvelous-Front/pull/37) |
| 12 | [Scanline draw](12-scanline-draw.md) | Motion | 11 | 2 h | Done, [#38](https://github.com/ThomasLucking/Marvelous-Front/pull/38) |
| 13 | [Drift](13-drift.md) | Motion | 10 | 30 min | Done, [#39](https://github.com/ThomasLucking/Marvelous-Front/pull/39) |
| 14 | [Falling blocks](14-falling-blocks.md) | Motion | 08 | 4–6 h | Done, [#40](https://github.com/ThomasLucking/Marvelous-Front/pull/40) |
| 15 | [Theme switch and deploy](15-theme-switch-deploy.md) | Ship | all | 2–3 h | Done, [#41](https://github.com/ThomasLucking/Marvelous-Front/pull/41) |
| 16 | [Theme switch control](16-theme-switch-control.md) | Ship | 08, 15 | 1–2 h | Done, [#43](https://github.com/ThomasLucking/Marvelous-Front/pull/43) |

Total: roughly 4–5 working days. All 16 are done and merged on `main`.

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
2. No `transition`, tween, spring or easing. Drift is the only smooth motion (later the Block wall too, ADR 0004).
3. Hover styles only inside `@media (hover: hover)`. Hover, focus, press = instant Invert.
4. Square corners. The ServiceRow toggle is the one circle.
5. Check in all three Themes (`data-theme` none / `arcade` / `cartridge`) and with reduced motion on.
