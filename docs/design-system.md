# E-ink Design System — Spec

Vocabulary: see [`CONTEXT.md`](./CONTEXT.md). Why motion works this way: [ADR 0001](./adr/0001-eink-motion-model.md).

Stack: React + Vite + Bun + Tailwind v4 + Motion. Tokens live as CSS variables in `tokens.css` (Tailwind `@theme`).

Structure follows **Atomic design** (Brad Frost): small parts combine into bigger ones.

| Level | Plain meaning | Here |
|---|---|---|
| **Design tokens** | Named raw values (a grey, a size, a duration) | `--ink-7`, `--color-ink`, `--motion-flash` |
| **Atoms** | Smallest UI piece, can't be split further | LinkCta, AccentWord, DitheredImage |
| **Molecules** | A few atoms working as one unit | SectionHeading, Card, ServiceRow |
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
  g: "--ink-0 … --ink-15\n16-step grey ramp: every allowed grey"
  s: "--space-1 … --space-32\n4px base: every allowed gap"
  f: "--font-sans: Montserrat\n--font-serif: serif italic\nthe two typefaces"
  d: "--dur-80 / 120 / 600 / 2000\nevery allowed duration"
}

S: "Semantic tokens\n(raw values given a job)" {
  direction: down
  c: "--color-paper · --color-ink\n--color-ink-muted · --color-ink-faint\n--color-flash\nwhich grey for which role"
  t: "--text-display … --text-label\nwhich text size for which role"
  m: "--motion-flash · --motion-ghost-hold\n--motion-steps · --motion-page-turn\nwhich timing for which Refresh step"
}

A: "Atoms\n(smallest UI pieces)" {
  k: "LinkCta · AccentWord · Grain\nDitheredImage · LogoPlaceholder"
}

M: "Molecules\n(atoms grouped into one unit)" {
  k: "SectionHeading · Card · ServiceRow"
}

O: "Organisms\n(full page sections)" {
  k: "Header · Hero · Services · Projects\nArticles · Clients · CTA banner · Footer"
}

T: "Template\n(page skeleton: section order + grid)" {
  k: "Front page layout"
}

PG: "Page\n(template + real content)" {
  k: "Front page"
}

W: "Behaviour wrappers\n(add e-ink motion, draw nothing)" {
  k: "RefreshRegion · PageTurn"
}

N: "Night theme (later):\nre-maps Semantic tokens only\n= swap colours without touching UI"

P -> S: "named by role"
S -> A: "styles"
A -> M: "combine into"
M -> O: "combine into"
O -> T: "placed in"
T -> PG: "filled with content"
W -> O: "wraps" {style.stroke-dash: 4}
N -> S: {style.stroke-dash: 4}
```

## 2. Foundations (design tokens)

### Colour: Ink shades

| Semantic token | Primitive | Use |
|---|---|---|
| `--color-paper` | `--ink-0` (~#EDEBE6) + Grain | Page surface |
| `--color-ink` | `--ink-15` (~#111) | Body text, headings |
| `--color-ink-muted` | `--ink-11` | Secondary text. **Must hit 4.5:1 on Paper** |
| `--color-ink-faint` | `--ink-3` | Borders, Ghosting |
| `--color-flash` | `--ink-7` | Refresh flash |

No colour exists. Everything else is off-limits to atoms, molecules and organisms.

### Typography

| Token | Font | Size | Use |
|---|---|---|---|
| `--text-display` | Montserrat 800 | fluid `clamp()` | Hero |
| `--text-h2` | Montserrat 800 | fluid `clamp()` | "Our *services*" |
| `--text-h3` | Montserrat 600 | fixed | Card titles |
| `--text-body` | Montserrat 400 | fixed | Paragraphs |
| `--text-small` | Montserrat 400 | fixed | Meta (author, read time) |
| `--text-label` | Montserrat 600, CAPS, wide tracking | fixed | "SEE THE PROJECT" |
| Accent word | Serif italic | inherits | One word per heading |

### Spacing & grid

- Spacing: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 px
- Grid: 12 columns, max width 1280px
- Breakpoints: 640 / 1024 / 1280

### Motion

| Token | Value | Meaning |
|---|---|---|
| `--motion-flash` | 120ms | Refresh flash length |
| `--motion-ghost-hold` | 600ms | How long Ghosting stays |
| `--motion-steps` | 2–3 | Jumps per Stepped motion |
| `--motion-page-turn` | 2000ms | Logo strip interval |

## 3. Refresh lifecycle

What one organism goes through each time it redraws.

```d2
direction: down

start: "" {shape: circle; width: 20; style.fill: black}
end: "" {shape: circle; width: 20; style.fill: black; style.double-border: true}

Blank: "Blank\nempty Paper, nothing drawn yet"
Ghost: "Ghost\nfaint outline of where content will go"
Flash: "Flash\nbrief grey frame: the panel 'wiping'"
Drawn: "Drawn\nreal content visible, outline still there"
Clearing: "Clearing\noutline fades out in 2–3 jumps"
Settled: "Settled\nfinished, static until next trigger"

start -> Blank
Blank -> Ghost: "trigger (Wake / scroll-in / Page-turn tick)"
Ghost -> Flash: "layout outline in Ink-faint"
Flash -> Drawn: "--motion-flash (120ms grey)"
Drawn -> Clearing: "--motion-ghost-hold (600ms)"
Clearing -> Settled: "ghost cleared in --motion-steps"
Settled -> Ghost: "Page-turn only (next item)"
Settled -> end

note: "prefers-reduced-motion:\nBlank → Settled instantly,\nstatic Ghost kept, no Flash\n(for users who asked the OS for less motion)" {
  shape: page
}
note -- Blank: {style.stroke-dash: 4}
```

Triggers, and nothing else:

```d2
direction: right

W: "Page load\nfirst visit: whole page wakes up"
V: "Section enters viewport\nuser scrolls an organism into view"
T: "Page-turn tick, every 2s\nlogo strip shows next logo"
H: "Hover / focus / touch press\nuser points at or tabs to an element"
R: "Refresh\nthe animated redraw (§3)" {shape: circle}
I: "Invert: instant state, NOT a Refresh\ncolours swap, no animation"

W -> R: "once"
V -> R: "once per section"
T -> R: "paused on hover/focus"
H -> I
```

## 4. Front page template

Which organisms the template stacks, top to bottom, and the molecules inside each.

```d2
direction: down

Page: "Front page (Template)\nthe page skeleton"

Header: "Header\ntop bar: nav · FR/EN switch"
Hero: "Hero\nfirst screen: big headline + Accent word · Dithered media"
Services: "Services\nwhat we do: 6 × ServiceRow (01–06)"
Projects: "Projects\npast work: 6 × Card · LinkCta"
Articles: "Articles\nblog teasers: 4 × Card (tag, author, read time)"
Clients: "Clients\nlogo strip: PageTurn of placeholder logos"
Cta: "CTA banner\nfinal push: 'Let's begin your *…* journey'"
Footer: "Footer\nbottom info: address · contact · legal · socials"

Page -> Header
Page -> Hero
Page -> Services
Page -> Projects
Page -> Articles
Page -> Clients
Page -> Cta
Page -> Footer

RR: "RefreshRegion\nbehaviour wrapper: plays the Refresh on scroll-in"
SH: "SectionHeading\nmolecule: title + Accent word"

Services -> RR: "wrapped in" {style.stroke-dash: 4}
Projects -> RR: "wrapped in" {style.stroke-dash: 4}
Articles -> RR: "wrapped in" {style.stroke-dash: 4}
Clients -> RR: "wrapped in" {style.stroke-dash: 4}
Cta -> RR: "wrapped in" {style.stroke-dash: 4}
Services -> SH: "headed by" {style.stroke-dash: 4}
Projects -> SH: "headed by" {style.stroke-dash: 4}
Articles -> SH: "headed by" {style.stroke-dash: 4}
```

## 5. Interactive states (atoms & molecules)

| State | Look | Animated? |
|---|---|---|
| Default | Ink on Paper | — |
| Hover / touch press | Invert (Paper on Ink) | No, instant |
| Focus | Invert + thick Ink outline | No, instant |
| Refreshing | Ghost → Flash → Drawn | Stepped |

## 6. Media rules

- All images: Dithered media, created at **build time** (1-bit or 4-grey PNG).
- Service videos: short dithered loops, or a still image.
- Client logos: placeholders only, no real third-party marks.

## 7. Where it's checked

`/system` route: every token swatch, the type scale, and each atom, molecule and organism in every state from §5, rendered on real Paper with Grain.
