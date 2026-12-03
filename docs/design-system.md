# E-ink Design System — Spec

Vocabulary: see [`CONTEXT.md`](./CONTEXT.md). Why motion works this way: [ADR 0001](./adr/0001-eink-motion-model.md), amended by [ADR 0003](./adr/0003-wake-only-refresh-scanline-drift.md), [ADR 0004](./adr/0004-block-wall-smooth-motion.md) (Block wall) and [ADR 0005](./adr/0005-typewriter-accent-word.md) (Typewriter). Why there is colour: [ADR 0002](./adr/0002-colour-by-role.md).

**Reference build:** the POC v3 Control, `pocs/v3/` with no `?v=` (serve it and compare). Where this spec and the reference disagree, the reference wins and this spec gets fixed, unless the reference breaks a hard rule in `CLAUDE.md`: then the rule wins. Order: hard rules > reference > spec.

Stack: React + Vite + Bun + Tailwind v4 + Motion. Tokens live as CSS variables in `src/styles/tokens.css`; `src/index.css` maps the semantic ones into Tailwind `@theme`.

Structure follows **Atomic design** (Brad Frost): small parts combine into bigger ones.

| Level | Plain meaning | Here |
|---|---|---|
| **Design tokens** | Named raw values (a colour, a size, a duration) | `--piece-t`, `--color-role-service`, `--motion-flash` |
| **Atoms** | Smallest UI piece, can't be split further | LinkCta, AccentWord, GeometricArt, FallingBlocks, SettledStack, LogoPlaceholder, Grain, Label, SkipLink |
| **Molecules** | A few atoms working as one unit | SectionHeading, Card, ServiceRow, ThemeSwitch |
| **Organisms** | A full page section built from molecules | Hero, Services, Footer |
| **Templates** | The page skeleton: which organisms, in what order | Front page layout |
| **Pages** | A template filled with real content | The front page itself |

---

## 1. Atomic levels

Atoms, molecules and organisms never reach past the semantic tokens.

```d2
direction: right

P: "Primitive tokens\n(raw values, no meaning)" {
  direction: down
  g: "--ink-0/1/3/7/11/15\nPaper, Surface and Ink shades"
  c: "--piece-i/o/t/s/z/j/l\nthe 7 Piece colours"
  s: "--space-1 … --space-32\n4px base: every allowed gap"
  f: "Montserrat · Instrument Serif italic (brand mark)\nJersey 10 (numerals, Accent word)"
  d: "--dur-120 / 200 / 600 / 640 / 45000\nevery allowed duration"
}

S: "Semantic tokens\n(raw values given a job)" {
  direction: down
  c: "--color-paper · --color-surface · --color-ink\n--color-ink-muted · --color-ink-faint · --color-flash"
  r: "--color-role-* · --color-on-role-*\n--color-shape-1 … 7\nwhich colour for which Role"
  t: "--text-display … --text-label · --text-service\n--font-numeral"
  m: "--motion-flash · --motion-ghost-hold · --motion-steps\n--motion-scanline · --motion-drift · --motion-fall\n--motion-type"
}

TH: "Themes\nBauhaus Light (default) · Arcade · Cartridge\nre-map primitives only"

A: "Atoms\n(smallest UI pieces)" {
  k: "LinkCta · AccentWord · Grain · Label\nGeometricArt · LogoPlaceholder · FallingBlocks\nSettledStack · SkipLink"
}

M: "Molecules\n(atoms grouped into one unit)" {
  k: "SectionHeading · Card · ServiceRow\nThemeSwitch"
}

O: "Organisms\n(full page sections)" {
  k: "Header · Hero · Services · Projects\nArticles · Block wall · Clients\nCTA banner · Footer"
}

T: "Template\n(page skeleton: section order + grid)" {
  k: "Front page layout"
}

PG: "Page\n(template + real content)" {
  k: "Front page"
}

W: "Behaviour wrappers\n(add e-ink motion, draw nothing)" {
  k: "WakeRefresh · ScanlineDraw · Drift\nTypewriter"
}

TH -> P: "sets values" {style.stroke-dash: 4}
P -> S: "named by role"
S -> A: "styles"
A -> M: "combine into"
M -> O: "combine into"
O -> T: "placed in"
T -> PG: "filled with content"
W -> O: "wraps" {style.stroke-dash: 4}
```

## 2. Foundations (design tokens)

### Colour: Ink shades and Surface

| Semantic token | Primitive | Use |
|---|---|---|
| `--color-paper` | `--ink-0` + Grain | Page surface |
| `--color-surface` | `--ink-1` | ServiceRow card |
| `--color-ink` | `--ink-15` | Body text, headings, rules |
| `--color-ink-muted` | `--ink-11` | Secondary text. **Must hit 4.5:1 on Paper** |
| `--color-ink-faint` | `--ink-3` | Borders, Ghosting |
| `--color-flash` | `--ink-7` | Refresh flash |

### Colour: Piece colours by Role

Each Piece colour has exactly one Role ([ADR 0002](./adr/0002-colour-by-role.md)). A Role colour is a fill, rule or large type. Small text only sits on a Role fill, in its `--color-on-role-*` pair.

| Role token | Piece | Used on |
|---|---|---|
| `--color-role-nav` | I | Header rule, nav and FR/EN fill, focus ring |
| `--color-role-accent` | O | Accent word (large type), Clients rules |
| `--color-role-service` | T | ServiceRow number, toggle, deliverable arrows, card hover border |
| `--color-role-article` | S | Article card hover and focus fill |
| `--color-role-alert` | Z | Skip link (no badges yet). 4.1:1 at best on light: bold label size and up |
| `--color-role-project` | J | Project tags, project card hover and focus fill |
| `--color-role-cta` | L | LinkCta hover, solid CTA |

`--color-on-role-*` is whichever of dark or light text has the higher contrast. On Bauhaus Light, T and J take light text and the rest dark; on Arcade and Cartridge every Piece takes dark text.

`--color-shape-1 … 7` give Geometric art its fills (Z, O, J, S, T, L, I).

### Themes

A Theme sets the primitives; semantic tokens and components stay the same. Set with `data-theme` on `<html>`; no attribute = Bauhaus Light.

| Primitive | Bauhaus Light | Arcade | Cartridge |
|---|---|---|---|
| `--ink-0` Paper | `#f2f0ea` | `#0d0f14` | `#1a1921` |
| `--ink-1` Surface | `#f9f8f4` | `#161a22` | `#232129` |
| `--ink-3` faint | `#d5d1c7` | `#1d2230` | `#2c2a38` |
| `--ink-7` flash | `#9c978b` | `#3e475e` | `#4e4a63` |
| `--ink-11` muted | `#545149` | `#9aa3b8` | `#a6a1b5` |
| `--ink-15` Ink | `#141414` | `#f2f4f8` | `#eae6df` |
| `--piece-i` | `#0097a7` | `#00e5ff` | `#5bc0eb` |
| `--piece-o` | `#f2c200` | `#ffe600` | `#fde74c` |
| `--piece-t` | `#7e3af2` | `#b347ff` | `#b57edc` |
| `--piece-s` | `#16a34a` | `#22e568` | `#59cd90` |
| `--piece-z` | `#e12d39` | `#ff3b4e` | `#ee6352` |
| `--piece-j` | `#2563eb` | `#3b7bff` | `#5c7aea` |
| `--piece-l` | `#ea580c` | `#ff8a00` | `#f79d65` |

### Typography

| Token | Font | Size | Use |
|---|---|---|---|
| `--text-display` | Montserrat 800 | fluid `clamp()` | Hero |
| `--text-h2` | Montserrat 800 | fluid `clamp()` | "Our *services*" |
| `--text-service` | Montserrat 800 | fluid, 1.5–2.5rem | ServiceRow title |
| `--text-h3` | Montserrat 600 | fixed | Card titles |
| `--text-body` | Montserrat 400 | fixed | Paragraphs |
| `--text-small` | Montserrat 400 | fixed | Meta (author, read time) |
| `--text-label` | Montserrat 600, CAPS, wide tracking | fixed | "SEE THE PROJECT", "WHAT YOU GET" |
| `--font-numeral` | Jersey 10 (pixel, SIL OFL, self-hosted) | 1.75rem | ServiceRow numbers 01–06 |
| Accent word | Jersey 10 (`--font-numeral`) in the accent Role colour, no fill | 1.2em of its heading | One word per heading |
| `--font-accent` | Instrument Serif italic | inherits | Brand mark accent, serif placeholder logo |

### Spacing, grid and shape

- Spacing: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 px. Components use spacing roles (`--gap-*`, `--page-margin`), not `--space-*`.
- Grid: 12 columns, max width 1280px. Breakpoints: 640 / 1024 / 1280.
- Corners: square everywhere (`--radius-block: 0`). The ServiceRow toggle is the one circle.
- Bevel: `--shadow-bevel` on every Role fill, `--shadow-bevel-pressed` while pressed. Ink fills have none.
- Rules: `--rule` 1px, `--rule-strong` 2px, `--focus-ring` 3px.

### Motion

| Token | Value | Meaning |
|---|---|---|
| `--motion-flash` | 120ms | Refresh flash length |
| `--motion-ghost-hold` | 600ms | How long Ghosting stays |
| `--motion-steps` | 3 | Jumps per Stepped motion |
| `--motion-scanline` | 640ms in 8 bands | Scanline draw of a picture |
| `--motion-fall` | 200ms | One Falling blocks tick |
| `--motion-type` | 200ms | One Typewriter letter |
| `--motion-drift` | 45s per loop | Client logo strip Drift |

## 3. Refresh lifecycle

What the Header and Hero go through once, on page load (the Wake refresh).

```d2
direction: down

start: "" {shape: circle; width: 20; style.fill: black}
end: "" {shape: circle; width: 20; style.fill: black; style.double-border: true}

Blank: "Blank\nempty Paper, nothing drawn yet"
Ghost: "Ghost\nfaint outline of where content will go"
Flash: "Flash\nbrief grey frame: the panel 'wiping'"
Drawn: "Drawn\nreal content visible, outline still there"
Clearing: "Clearing\noutline fades out in 3 jumps"
Settled: "Settled\nfinished, static"

start -> Blank
Blank -> Ghost: "page load"
Ghost -> Flash: "layout outline in Ink-faint"
Flash -> Drawn: "--motion-flash (120ms grey)"
Drawn -> Clearing: "--motion-ghost-hold (600ms)"
Clearing -> Settled: "ghost cleared in --motion-steps"
Settled -> end

note: "prefers-reduced-motion:\nBlank → Settled instantly,\nstatic Ghost kept, no Flash" {
  shape: page
}
note -- Blank: {style.stroke-dash: 4}
```

What moves, and when ([ADR 0003](./adr/0003-wake-only-refresh-scanline-drift.md)):

```d2
direction: right

W: "Page load"
V: "Picture first enters viewport"
L: "Always (logo strip)"
F: "Hero on screen"
H: "Hover / focus / touch press"

R: "Wake refresh\nHeader + Hero, once" {shape: circle}
S: "Scanline draw\nonce per picture, stepped"
D: "Drift\nsmooth (with the Block wall)\npaused on hover/focus"
B: "Falling blocks\none row per 200ms tick"
I: "Invert: instant state, NOT a Refresh\nRole fill + Bevel, or Paper-on-Ink"

W -> R
V -> S
L -> D
F -> B
H -> I
```

Sections do not Refresh on scroll: their text and layout are always drawn.

## 4. Front page template

Which organisms the template stacks, top to bottom, and the molecules inside each.

```d2
direction: down

Page: "Front page (Template)\nthe page skeleton"

Header: "Header\ntop bar: nav · FR/EN switch · Theme switch · nav Role rule"
Hero: "Hero\nbig headline + typed Accent word · Falling blocks"
Services: "Services\n6 × ServiceRow card (01–06), expandable"
Projects: "Projects\n6 × Card with Geometric art · LinkCta"
Articles: "Articles\n4 × Card with Geometric art (tag, author, read time)"
BlockWall: "Block wall\n3D wall of Clay pieces (three.js, lazy) · Scanline draw"
Clients: "Clients\nDrift strip of placeholder logos"
Cta: "CTA banner\n'Let's begin your *…* journey', Settled stack, no frame"
Footer: "Footer\naddress · contact · legal · socials"

Page -> Header
Page -> Hero
Page -> Services
Page -> Projects
Page -> Articles
Page -> BlockWall
Page -> Clients
Page -> Cta
Page -> Footer

WR: "WakeRefresh\nbehaviour wrapper: Header + Hero on load"
SH: "SectionHeading\nmolecule: title + Accent word"

Header -> WR: "wrapped in" {style.stroke-dash: 4}
Hero -> WR: "wrapped in" {style.stroke-dash: 4}
Services -> SH: "headed by" {style.stroke-dash: 4}
Projects -> SH: "headed by" {style.stroke-dash: 4}
Articles -> SH: "headed by" {style.stroke-dash: 4}
BlockWall -> SH: "headed by" {style.stroke-dash: 4}
Clients -> SH: "headed by" {style.stroke-dash: 4}
```

### ServiceRow card

A native `<details>` on a Surface card with a 1px Ink-faint border and square corners. Several can be open at once; opening is instant.

- **Closed:** number (Jersey 10, service Role) · title (`--text-service`) · round toggle (service Role fill + Bevel, "+" / "−").
- **Open:** under the title, two columns. Left: the one-line description as a bold lead, then the paragraph in Ink-muted. Right: "What you get" label and three deliverables, each with a service-Role arrow and an Ink-faint rule. Below 1024px the columns stack.

## 5. Interactive states (atoms & molecules)

| State | Look | Animated? |
|---|---|---|
| Default | Ink on Paper; Role colours on their fixed elements | — |
| Hover (hover-capable pointers only) | Role fill + Bevel, or Paper-on-Ink where the element has no Role | No, instant |
| Press | Bevel flips to `--shadow-bevel-pressed` | No, instant |
| Focus | As hover + `--focus-ring` outline in the nav Role colour | No, instant |
| Refreshing | Ghost → Flash → Drawn (Header and Hero, on load) | Stepped |

`:hover` styles live inside `@media (hover: hover)` so a tap never leaves a fill stuck on.

## 6. Media rules

- Card pictures: **Geometric art**, drawn in CSS from `--color-shape-*`. No image files, recoloured by the Theme.
- Hero picture: **Falling blocks** canvas, colours read from the tokens.
- Any photo or video added later: Dithered media, created at **build time**, once per Theme, in that Theme's Ink shades.
- Client logos: placeholders only, no real third-party marks.

## 7. Where it's checked

`/system` route: every token swatch in all three Themes, the type scale, and each atom and molecule in every state from §5, rendered on real Paper with Grain. Organisms and the FallingBlocks canvas are checked on the front page itself.
