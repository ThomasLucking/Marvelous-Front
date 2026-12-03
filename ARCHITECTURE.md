# Architecture

A static, single-page React app. No backend, no router beyond the `/system` check page and the `/example_3d` Block wall demo, no data fetching: all content is local and any photo is pre-processed at build time.

Vocabulary: [`docs/CONTEXT.md`](docs/CONTEXT.md). Visual rules: [`docs/design-system.md`](docs/design-system.md). Decisions: [ADR 0001](docs/adr/0001-eink-motion-model.md) (stepped motion), [ADR 0002](docs/adr/0002-colour-by-role.md) (colour by Role, 3 Themes), [ADR 0003](docs/adr/0003-wake-only-refresh-scanline-drift.md) (Wake-only Refresh, Scanline draw, Drift, Falling blocks), [ADR 0004](docs/adr/0004-block-wall-smooth-motion.md) (Block wall, the second smooth motion), [ADR 0005](docs/adr/0005-typewriter-accent-word.md) (pixel Accent word, Hero Typewriter).

**Reference build:** `pocs/v3/` (Control, no `?v=`) is the static HTML/CSS version of this app. Port from it; its `tokens.css`, `roles.css` and `shapes.css` map onto the token and atom layers below.

> **Status:** complete. All 16 specs ([`specs/`](specs/README.md)) are merged on `main` and the site is live at <https://thomaslucking.github.io/Marvelous-Front/> (`/system` for the component showcase).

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
  tokens: "tokens.css + index.css @theme\nInk shades, Piece colours, Roles,\nsizes, timings · 3 Themes via data-theme"
  atoms: "Atoms\nsmallest pieces: link, Accent word,\nGeometric art, Falling blocks"
  molecules: "Molecules\natoms grouped: Card, SectionHeading"
  organisms: "Organisms\nfull page sections: Hero, Footer…"
  wrappers: "Behaviour wrappers\nadd e-ink motion, draw nothing"
  template: "Template\nsection order + grid"
  page: "Page: App (front page)\ntemplate + real copy"
  sys: "/system page\nshowcase: tokens, atoms, molecules"

  tokens -> atoms: "styles"
  atoms -> molecules -> organisms: "combine into"
  wrappers -> organisms: "wrap" {style.stroke-dash: 4}
  organisms -> template: "placed in"
  template -> page: "filled with content"
  atoms -> sys
  molecules -> sys
}

build.dither -> app.atoms: "static assets in public/\n(used by DitheredImage)" {style.stroke-dash: 4}
```

- **Vite** bundles the app; **Bun** runs scripts and installs deps.
- **Tailwind v4** reads tokens from CSS variables (`@theme`), so tokens are the single source of styling.
- **Motion** provides `useReducedMotion` only. Every keyframe (Ghost clear, Scanline draw, Drift) is CSS, and the Refresh timing is timers that read the motion tokens.
- Output is a static `dist/`, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## 2. Folder layout

```
src/
├── main.tsx                 entry: mounts <App/> in StrictMode; `/system` → System, `/example_3d` → Example3d (lazy, so three.js stays off the front page)
├── App.tsx                  the Page: FrontPage + real copy
├── index.css                Tailwind + fonts, `@theme` mapping of the semantic tokens
├── styles/tokens.css        design tokens: primitive + semantic, 3 Themes
├── lib/
│   ├── utils.ts             cn() class merger
│   ├── motionTokens.ts      reads motion tokens (ms, steps) from CSS at run time
│   ├── fallingBlocks.ts     Falling blocks game logic: board, 7-bag, autoplayer, line clear (no DOM)
│   ├── blockWall.ts         Block wall logic: tiles the 7 pieces into a wall, steps each piece's depth (no DOM)
│   └── *.test.ts            unit tests (bun test)
├── components/
│   ├── atoms/               LinkCta, AccentWord, GeometricArt, FallingBlocks,
│   │                        SettledStack, LogoPlaceholder, Grain, Label, SkipLink;
│   │                        BlockWall3d (three.js, imported by path or lazily, never via the barrel)
│   ├── molecules/           SectionHeading, Card, ServiceRow, ThemeSwitch
│   ├── organisms/           Header, Hero, Services, Projects, Articles,
│   │                        BlockWall (lazy-loads BlockWall3d), Clients, CtaBanner, Footer
│   └── wrappers/            WakeRefresh, ScanlineDraw, Drift, Typewriter; wakeContext.ts
├── hooks/                   useRefresh, useInViewOnce, useTheme; reduced motion uses Motion's useReducedMotion
├── templates/FrontPage.tsx  section order + grid, no copy
├── content/                 static copy (EN), services, projects, articles, blockWall, clients, site, example3d; types.ts
├── constants/               every module-level constant (themes, motion, fallingBlocks, settledStack, blockWall, system)
└── pages/                   /system showcase: System.tsx (tokens), SystemAtoms.tsx, SystemMolecules.tsx;
                             /example_3d: Example3d.tsx (Block wall)
```

## 3. Layers

Each layer may only depend on the ones below it.

| Layer | Holds | May use |
|---|---|---|
| Page | `App.tsx`: Template + real copy | template, content |
| Template | FrontPage: section order + grid | organisms |
| Organisms | Header, Hero, Services… (full sections) | molecules, atoms, behaviour wrappers, content |
| Molecules | SectionHeading, Card, ServiceRow, ThemeSwitch (atoms grouped) | atoms, semantic tokens, content types |
| Atoms | LinkCta, AccentWord, GeometricArt, FallingBlocks, SettledStack, LogoPlaceholder, Grain, Label, SkipLink | semantic tokens, content types |
| Behaviour wrappers | WakeRefresh, ScanlineDraw, Drift, Typewriter (add motion, draw nothing) | hooks, semantic tokens, Motion |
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
| Scanline draw | `IntersectionObserver` per picture | once per card picture and once for the Block wall (the Hero canvas has no Scanline draw) |
| Drift | CSS animation on the logo track | continuous, paused on hover/focus |
| Falling blocks | timer, `--motion-fall` (200ms) | one row per tick while the Hero is on screen |
| Typewriter | timer, `--motion-type` (200ms) | once, the Hero Accent word, one letter per tick after the Wake refresh reaches Drawn |
| Block wall | `requestAnimationFrame` loop (three.js) | continuous glide, Sway and pointer follow (smooth, ADR 0004); a click pops a piece out and lights it |

Sections do not Refresh on scroll. Hover, focus and touch press do **not** go through this engine: they are an instant Invert done in CSS.

With `prefers-reduced-motion`, the engine jumps Blank → Settled, keeps the static Ghost and skips the Flash; pictures appear at once, Drift stops, Falling blocks show one static stack, the Typewriter word shows at once and the Block wall holds still.

## 5. Front page template

Page (`App`) → Template (`FrontPage`) → organisms, with the molecules and atoms inside each:

```
App
└── FrontPage (template)
    ├── Header        WakeRefresh › nav · FR/EN
    ├── Hero          WakeRefresh › display heading + Accent word (Typewriter) · FallingBlocks
    ├── Services      SectionHeading + 6 × ServiceRow card
    ├── Projects      SectionHeading + 6 × Card (ScanlineDraw › GeometricArt) + LinkCta
    ├── Articles      SectionHeading + 4 × Card (ScanlineDraw › GeometricArt)
    ├── BlockWall     SectionHeading + ScanlineDraw › BlockWall3d (three.js, lazy)
    ├── Clients       SectionHeading + Drift › placeholder logos
    ├── CtaBanner     "Let's begin your *…* journey" + SettledStack
    └── Footer        address · contact · legal · socials
```

## 6. Known gaps

1. No dither step in the build yet (only needed once photos are added).
2. `/system` shows tokens, atoms and molecules; organisms and the FallingBlocks canvas are checked on the front page itself.
