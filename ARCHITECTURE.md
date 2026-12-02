# Architecture

A static, single-page React app. No backend, no router beyond the `/system` check page, no data fetching: all content is local and any photo is pre-processed at build time.

Vocabulary: [`docs/CONTEXT.md`](docs/CONTEXT.md). Visual rules: [`docs/design-system.md`](docs/design-system.md). Decisions: [ADR 0001](docs/adr/0001-eink-motion-model.md) (stepped motion), [ADR 0002](docs/adr/0002-colour-by-role.md) (colour by Role, 3 Themes), [ADR 0003](docs/adr/0003-wake-only-refresh-scanline-drift.md) (Wake-only Refresh, Scanline draw, Drift, Falling blocks).

**Reference build:** `pocs/v3/` (Control, no `?v=`) is the static HTML/CSS version of this app. Port from it; its `tokens.css`, `roles.css` and `shapes.css` map onto the token and atom layers below.

> **Status:** only the scaffold exists today (`main.tsx`, a placeholder `App.tsx`, shadcn `button.tsx`). Everything marked _planned_ below is the target layout derived from the design system.

---

## 1. Big picture

```d2
direction: right

build: "Build time (only if photos are added)" {
  media: "Source images / videos"
  dither: "Dither step\n(4-grey PNG, one per Theme)"
  media -> dither
}

app: "Runtime (browser)" {
  tokens: "tokens.css\n(Tailwind @theme)\nInk shades, Piece colours, Roles,\nsizes, timings · 3 Themes via data-theme"
  atoms: "Atoms\nsmallest pieces: link, Accent word,\nGeometric art, Falling blocks"
  molecules: "Molecules\natoms grouped: Card, SectionHeading"
  organisms: "Organisms\nfull page sections: Hero, Footer…"
  wrappers: "Behaviour wrappers\nadd e-ink motion, draw nothing"
  template: "Template\nsection order + grid"
  page: "Page: App (front page)\ntemplate + real copy"
  sys: "/system page\nshowcase to check every piece"

  tokens -> atoms: "styles"
  atoms -> molecules -> organisms: "combine into"
  wrappers -> organisms: "wrap" {style.stroke-dash: 4}
  organisms -> template: "placed in"
  template -> page: "filled with content"
  atoms -> sys
  molecules -> sys
  organisms -> sys
}

build.dither -> app.atoms: "static assets in public/\n(used by DitheredImage)" {style.stroke-dash: 4}
```

- **Vite** bundles the app; **Bun** runs scripts and installs deps.
- **Tailwind v4** reads tokens from CSS variables (`@theme`), so tokens are the single source of styling.
- **Motion** is used only for stepped keyframes and Refresh timing. Drift is plain CSS.
- Output is a static `dist/`, intended for GitHub Pages.

## 2. Folder layout

```
src/
├── main.tsx                 entry: mounts <App/> in StrictMode
├── App.tsx                  front page composition
├── index.css                Tailwind + shadcn imports, base layer
├── lib/
│   └── utils.ts             cn() class merger
└── components/
    └── ui/                  shadcn primitives (button.tsx)

planned:
├── styles/tokens.css        design tokens: primitive + semantic, 3 Themes
├── components/
│   ├── atoms/               LinkCta, AccentWord, GeometricArt,
│   │                        FallingBlocks, LogoPlaceholder, Grain,
│   │                        Label, SkipLink
│   ├── molecules/           SectionHeading, Card, ServiceRow
│   ├── organisms/           Header, Hero, Services, Projects, Articles,
│   │                        Clients, CtaBanner, Footer
│   └── wrappers/            WakeRefresh, ScanlineDraw, Drift (behaviour wrappers)
├── templates/FrontPage.tsx  section order + grid, no copy
├── hooks/                   useRefresh, useReducedMotion, useInViewOnce, useTheme
├── content/                 static copy (FR/EN), services, projects, articles
├── constants/               every module-level constant (lookup tables, class maps, magic numbers)
└── pages/System.tsx         /system showcase: tokens, atoms, molecules, organisms
```

## 3. Layers

Each layer may only depend on the ones below it.

| Layer | Holds | May use |
|---|---|---|
| Page | `App.tsx`: Template + real copy | template, content |
| Template | FrontPage: section order + grid | organisms |
| Organisms | Header, Hero, Services… (full sections) | molecules, atoms, behaviour wrappers, content |
| Molecules | SectionHeading, Card, ServiceRow (atoms grouped) | atoms, semantic tokens, content types |
| Atoms | LinkCta, AccentWord, GeometricArt, FallingBlocks, LogoPlaceholder, Grain, Label, SkipLink | semantic tokens, content types |
| Behaviour wrappers | WakeRefresh, ScanlineDraw, Drift (add motion, draw nothing) | hooks, semantic tokens, Motion |
| Hooks | Refresh state machine, reduced motion, first-in-view, Theme | React, Motion |
| Design tokens | Theme → Primitive → Semantic | nothing |

"Content types" means `import type` from `@/content/types` only (e.g. `Shape`, `Link`), never copy or data: each data shape is declared once, in `src/content/types.ts`, and components reuse it instead of redeclaring it.

Atoms, molecules and organisms never read primitive tokens (`--ink-*`, `--piece-*`). A Theme (`data-theme` on `<html>`: none = Bauhaus Light, `arcade`, `cartridge`) re-maps primitives only, so no component changes per Theme. Canvas code (FallingBlocks) reads semantic tokens at draw time, so it follows the Theme too.

## 4. The Refresh engine

The one piece of real logic. `WakeRefresh` (a behaviour wrapper) wraps the Header and Hero and runs the lifecycle from design-system §3 once, on page load:

```d2
direction: right
Blank: "Blank\nnothing drawn yet"
Ghost: "Ghost\nfaint layout outline"
Flash: "Flash\nbrief grey 'wipe'"
Drawn: "Drawn\ncontent visible"
Clearing: "Clearing\noutline fades in jumps"
Settled: "Settled\nstatic, done"

Blank -> Ghost: "trigger"
Ghost -> Flash: "outline in Ink-faint"
Flash -> Drawn: "--motion-flash 120ms"
Drawn -> Clearing: "--motion-ghost-hold 600ms"
Clearing -> Settled: "--motion-steps jumps"
```

What moves, and nothing else:

| Motion | Source | Fires |
|---|---|---|
| Wake refresh | page load | once, Header + Hero |
| Scanline draw | `IntersectionObserver` per picture | once per picture (inside the Hero: when its Wake refresh reaches Drawn) |
| Drift | CSS animation on the logo track | continuous, paused on hover/focus |
| Falling blocks | timer, `--motion-fall` (200ms) | one row per tick while the Hero is on screen |

Sections do not Refresh on scroll. Hover, focus and touch press do **not** go through this engine: they are an instant Invert done in CSS.

With `prefers-reduced-motion`, the engine jumps Blank → Settled, keeps the static Ghost and skips the Flash; pictures appear at once, Drift stops and Falling blocks show one static stack.

## 5. Front page template

Page (`App`) → Template (`FrontPage`) → organisms, with the molecules and atoms inside each:

```
App
└── FrontPage (template)
    ├── Header        WakeRefresh › nav · FR/EN
    ├── Hero          WakeRefresh › display heading + Accent word · FallingBlocks
    ├── Services      SectionHeading + 6 × ServiceRow card
    ├── Projects      SectionHeading + 6 × Card (ScanlineDraw › GeometricArt) + LinkCta
    ├── Articles      SectionHeading + 4 × Card (ScanlineDraw › GeometricArt)
    ├── Clients       SectionHeading + Drift › placeholder logos
    ├── CtaBanner     "Let's begin your *…* journey"
    └── Footer        address · contact · legal · socials
```

## 6. Known gaps (scaffold → target)

1. `src/index.css` holds default shadcn tokens (oklch, `.dark`, chart/sidebar colours). Replace with the v3 tokens: `pocs/v3/tokens.css` (Themes, Pieces, Roles) on top of the spacing, type and motion tokens in `pocs/v3/base.css`.
2. Font is Geist; the spec calls for Montserrat, Instrument Serif italic (Accent word) and Jersey 10 (numerals, self-hosted from `pocs/v3/fonts/` with its OFL licence).
3. No Theme switch yet: the POC uses `?theme=`; the app needs a control that sets `data-theme`.
4. No dither step in the build yet (only needed once photos are added).
5. No GitHub Pages deploy config (`base` in `vite.config.ts`, workflow).
