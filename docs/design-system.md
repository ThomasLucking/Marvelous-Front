# E-ink Design System — Spec

Vocabulary: see [`CONTEXT.md`](./CONTEXT.md). Why motion works this way: [ADR 0001](./adr/0001-eink-motion-model.md).

Stack: React + Vite + Bun + Tailwind v4 + Motion. Tokens live as CSS variables in `tokens.css` (Tailwind `@theme`).

---

## 1. Token tiers

Components never reach past the semantic tier.

```d2
direction: right

P: "Tier 1 · Primitive tokens" {
  direction: down
  g: "--ink-0 … --ink-15\n(16-step grey ramp)"
  s: "--space-1 … --space-32\n(4px base)"
  f: "--font-sans: Montserrat\n--font-serif: serif italic"
  d: "--dur-80 / 120 / 600 / 2000"
}

S: "Tier 2 · Semantic tokens" {
  direction: down
  c: "--color-paper · --color-ink\n--color-ink-muted · --color-ink-faint\n--color-flash"
  t: "--text-display … --text-label"
  m: "--motion-flash · --motion-ghost-hold\n--motion-steps · --motion-page-turn"
}

C: "Tier 3 · Components" {
  k: "SectionHeading · LinkCta · Card\nServiceRow · PageTurn · RefreshRegion"
}

N: "Night theme (later):\nre-maps Tier 2 only"

P -> S -> C
N -> S: {style.stroke-dash: 4}
```

## 2. Foundations

### Colour: Ink shades

| Semantic token | Primitive | Use |
|---|---|---|
| `--color-paper` | `--ink-0` (~#EDEBE6) + Grain | Page surface |
| `--color-ink` | `--ink-15` (~#111) | Body text, headings |
| `--color-ink-muted` | `--ink-11` | Secondary text. **Must hit 4.5:1 on Paper** |
| `--color-ink-faint` | `--ink-3` | Borders, Ghosting |
| `--color-flash` | `--ink-7` | Refresh flash |

No colour exists. Everything else is off-limits to components.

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

```d2
direction: down

start: "" {shape: circle; width: 20; style.fill: black}
end: "" {shape: circle; width: 20; style.fill: black; style.double-border: true}

start -> Blank
Blank -> Ghost: "trigger (Wake / scroll-in / Page-turn tick)"
Ghost -> Flash: "layout outline in Ink-faint"
Flash -> Drawn: "--motion-flash (120ms grey)"
Drawn -> Clearing: "--motion-ghost-hold (600ms)"
Clearing -> Settled: "ghost cleared in --motion-steps"
Settled -> Ghost: "Page-turn only (next item)"
Settled -> end

note: "prefers-reduced-motion:\nBlank → Settled instantly,\nstatic Ghost kept, no Flash" {
  shape: page
}
note -- Blank: {style.stroke-dash: 4}
```

Triggers, and nothing else:

```d2
direction: right

W: "Page load"
V: "Section enters viewport"
T: "Page-turn tick, every 2s"
H: "Hover / focus / touch press"
R: "Refresh" {shape: circle}
I: "Invert: instant state, NOT a Refresh"

W -> R: "once"
V -> R: "once per section"
T -> R: "paused on hover/focus"
H -> I
```

## 4. Component map (front page)

```d2
direction: down

Page

Header: "Header\nnav · FR/EN"
Hero: "Hero\ndisplay + Accent word · Dithered media"
Services: "Services\n6 × ServiceRow (01–06)"
Projects: "Projects\n6 × Card · LinkCta"
Articles: "Articles\n4 × Card (tag, author, read time)"
Clients: "Clients\nPageTurn of placeholder logos"
Cta: "CTA banner\n'Let's begin your *…* journey'"
Footer: "Footer\naddress · contact · legal · socials"

Page -> Header
Page -> Hero
Page -> Services
Page -> Projects
Page -> Articles
Page -> Clients
Page -> Cta
Page -> Footer

RR: RefreshRegion
SH: SectionHeading

Services -> RR: "wrapped in" {style.stroke-dash: 4}
Projects -> RR: "wrapped in" {style.stroke-dash: 4}
Articles -> RR: "wrapped in" {style.stroke-dash: 4}
Clients -> RR: "wrapped in" {style.stroke-dash: 4}
Cta -> RR: "wrapped in" {style.stroke-dash: 4}
Services -> SH: "headed by" {style.stroke-dash: 4}
Projects -> SH: "headed by" {style.stroke-dash: 4}
Articles -> SH: "headed by" {style.stroke-dash: 4}
```

## 5. Component states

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

`/system` route: every token swatch, the type scale, and each component in every state from §5, rendered on real Paper with Grain.
