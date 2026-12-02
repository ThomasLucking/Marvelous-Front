# Architecture

A static, single-page React app. No backend, no router beyond the `/system` check page, no data fetching: all content is local and all media is pre-processed at build time.

Vocabulary: [`docs/CONTEXT.md`](docs/CONTEXT.md). Visual rules: [`docs/design-system.md`](docs/design-system.md). Motion decision: [ADR 0001](docs/adr/0001-eink-motion-model.md).

> **Status:** only the scaffold exists today (`main.tsx`, a placeholder `App.tsx`, shadcn `button.tsx`). Everything marked _planned_ below is the target layout derived from the design system.

---

## 1. Big picture

```d2
direction: right

build: "Build time" {
  media: "Source images / videos"
  dither: "Dither step\n(1-bit / 4-grey PNG)"
  media -> dither
}

app: "Runtime (browser)" {
  tokens: "tokens.css\n(Tailwind @theme)\nnamed values: greys, sizes, timings"
  atoms: "Atoms\nsmallest pieces: link, image, Accent word"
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

build.dither -> app.atoms: "static assets in public/\n(used by DitheredImage)"
```

- **Vite** bundles the app; **Bun** runs scripts and installs deps.
- **Tailwind v4** reads tokens from CSS variables (`@theme`), so tokens are the single source of styling.
- **Motion** is used only for stepped keyframes and Refresh timing.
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
├── styles/tokens.css        design tokens: primitive + semantic
├── components/
│   ├── atoms/               LinkCta, AccentWord, DitheredImage,
│   │                        LogoPlaceholder, Grain
│   ├── molecules/           SectionHeading, Card, ServiceRow
│   ├── organisms/           Header, Hero, Services, Projects, Articles,
│   │                        Clients, CtaBanner, Footer
│   └── wrappers/            RefreshRegion, PageTurn (behaviour wrappers)
├── templates/FrontPage.tsx  section order + grid, no copy
├── hooks/                   useRefresh, useReducedMotion, usePageTurn
├── content/                 static copy (FR/EN), services, projects, articles
└── pages/System.tsx         /system showcase: tokens, atoms, molecules, organisms
```

## 3. Layers

Each layer may only depend on the ones below it.

| Layer | Holds | May use |
|---|---|---|
| Page | `App.tsx`: Template + real copy | template, content |
| Template | FrontPage: section order + grid | organisms |
| Organisms | Header, Hero, Services… (full sections) | molecules, atoms, behaviour wrappers, content |
| Molecules | SectionHeading, Card, ServiceRow (atoms grouped) | atoms, semantic tokens |
| Atoms | LinkCta, AccentWord, DitheredImage, LogoPlaceholder, Grain | semantic tokens |
| Behaviour wrappers | RefreshRegion, PageTurn (add motion, draw nothing) | hooks, semantic tokens, Motion |
| Hooks | Refresh state machine, reduced motion, Page-turn timer | React, Motion |
| Design tokens | Primitive → Semantic | nothing |

Atoms, molecules and organisms never read primitive tokens. A future Night theme re-maps semantic tokens only.

## 4. The Refresh engine

The one piece of real logic. `RefreshRegion` (a behaviour wrapper) wraps an organism and runs the lifecycle from design-system §3:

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
Settled -> Ghost: "Page-turn only" {style.stroke-dash: 4}
```

Triggers, and nothing else:

| Trigger | Source | Fires |
|---|---|---|
| Wake refresh | page load | once |
| Scroll-in | `IntersectionObserver` per organism | once per organism |
| Page-turn tick | interval, `--motion-page-turn` (2s) | repeatedly, paused on hover/focus |

Hover, focus and touch press do **not** go through this engine: they are an instant Invert done in CSS.

With `prefers-reduced-motion`, the engine jumps Blank → Settled, keeps the static Ghost and skips the Flash.

## 5. Front page template

Page (`App`) → Template (`FrontPage`) → organisms, with the molecules and atoms inside each:

```
App
└── FrontPage (template)
    ├── Header        nav · FR/EN
    ├── Hero          display heading + Accent word · Dithered media
    ├── Services      RefreshRegion › SectionHeading + 6 × ServiceRow
    ├── Projects      RefreshRegion › SectionHeading + 6 × Card + LinkCta
    ├── Articles      RefreshRegion › SectionHeading + 4 × Card
    ├── Clients       RefreshRegion › PageTurn of placeholder logos
    ├── CtaBanner     RefreshRegion › "Let's begin your *…* journey"
    └── Footer        address · contact · legal · socials
```

## 6. Known gaps (scaffold → target)

1. `src/index.css` holds default shadcn tokens (oklch, `.dark`, chart/sidebar colours). Replace with the e-ink design tokens.
2. Font is Geist; the spec calls for Montserrat + a serif italic.
3. No dither step in the build yet.
4. No GitHub Pages deploy config (`base` in `vite.config.ts`, workflow).
