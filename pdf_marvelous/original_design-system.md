# E-ink Design System — Spec

Vocabulary: see [`CONTEXT.md`](./CONTEXT.md). Why motion works this way: [ADR 0001](./adr/0001-eink-motion-model.md).

Stack: React + Vite + Bun + Tailwind v4 + Motion. Tokens live as CSS variables in `tokens.css` (Tailwind `@theme`).

---

## 1. Token tiers

Components never reach past the semantic tier.

```mermaid
flowchart LR
  subgraph P[Tier 1 · Primitive tokens]
    direction TB
    g["--ink-0 … --ink-15<br/>(16-step grey ramp)"]
    s["--space-1 … --space-32<br/>(4px base)"]
    f["--font-sans: Montserrat<br/>--font-serif: serif italic"]
    d["--dur-80 / 120 / 600 / 2000"]
  end
  subgraph S[Tier 2 · Semantic tokens]
    direction TB
    c["--color-paper · --color-ink<br/>--color-ink-muted · --color-ink-faint<br/>--color-flash"]
    t["--text-display … --text-label"]
    m["--motion-flash · --motion-ghost-hold<br/>--motion-steps · --motion-page-turn"]
  end
  subgraph C[Tier 3 · Components]
    direction TB
    k["SectionHeading · LinkCta · Card<br/>ServiceRow · PageTurn · RefreshRegion"]
  end
  P --> S --> C
  N["Night theme (later):<br/>re-maps Tier 2 only"] -.-> S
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

```mermaid
stateDiagram-v2
  [*] --> Blank
  Blank --> Ghost: trigger (Wake / scroll-in / Page-turn tick)
  Ghost --> Flash: layout outline in Ink-faint
  Flash --> Drawn: --motion-flash (120ms grey)
  Drawn --> Clearing: --motion-ghost-hold (600ms)
  Clearing --> Settled: ghost cleared in --motion-steps
  Settled --> Ghost: Page-turn only (next item)
  Settled --> [*]

  note right of Blank
    prefers-reduced-motion:
    Blank → Settled instantly,
    static Ghost kept, no Flash
  end note
```

Triggers, and nothing else:

```mermaid
flowchart LR
  W[Page load] -->|once| R((Refresh))
  V[Section enters viewport] -->|once per section| R
  T[Page-turn tick, every 2s] -->|paused on hover/focus| R
  H[Hover / focus / touch press] --> I[Invert: instant state, NOT a Refresh]
```

## 4. Component map (front page)

```mermaid
flowchart TB
  Page --> Header["Header<br/>nav · FR/EN"]
  Page --> Hero["Hero<br/>display + Accent word · Dithered media"]
  Page --> Services["Services<br/>6 × ServiceRow (01–06)"]
  Page --> Projects["Projects<br/>6 × Card · LinkCta"]
  Page --> Articles["Articles<br/>4 × Card (tag, author, read time)"]
  Page --> Clients["Clients<br/>PageTurn of placeholder logos"]
  Page --> Cta["CTA banner<br/>'Let's begin your *…* journey'"]
  Page --> Footer["Footer<br/>address · contact · legal · socials"]

  Services & Projects & Articles & Clients & Cta -.wrapped in.-> RR[RefreshRegion]
  Services & Projects & Articles -.headed by.-> SH[SectionHeading]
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
