# CLAUDE.md

A single agency front page (section layout modelled on marvelous.digital/en, own brand) rendered as an **e-ink display**: Paper and Ink only, moving like an e-ink panel.

## Read first

- [`docs/CONTEXT.md`](docs/CONTEXT.md): glossary. Use its terms (Paper, Ink, Refresh, Ghosting, Page-turn…) in code and docs, not the `_Avoid_` ones.
- [`docs/design-system.md`](docs/design-system.md): design tokens, atomic levels (atoms → molecules → organisms → template → page), Refresh lifecycle.
- [`docs/adr/0001-eink-motion-model.md`](docs/adr/0001-eink-motion-model.md): why motion is stepped.
- [`ARCHITECTURE.md`](ARCHITECTURE.md): how the app is laid out.
- [`docs/poc-variants.md`](docs/poc-variants.md): the static HTML/CSS Variants (`poc/`, `pocs-v2/`) being compared against the spec.

## Stack

React 19 · Vite 8 · Bun · Tailwind v4 · Motion · shadcn (base-ui) · TypeScript 7 · oxlint.

```sh
bun install
bun run dev      # Vite dev server
bun run build    # tsc -b && vite build
bun run lint     # oxlint
```

Import alias: `@/` → `src/`.

## Hard rules

1. **No colour.** Only Ink shades from the semantic tokens. No hex/oklch in atoms, molecules or organisms.
2. **Atoms, molecules and organisms use semantic tokens only** (`--color-paper`, `--color-ink`, …), never primitive tokens (`--ink-7`). Each level only builds from the levels below it (see ARCHITECTURE.md §3).
3. **No smooth motion.** No CSS `transition`, tweens, springs or easing. Motion = stepped keyframes + Refresh timing only (ADR 0001).
4. **Refresh triggers are fixed:** page load, section first enters viewport, Page-turn tick. Hover/focus = instant Invert, never a Refresh.
5. **`prefers-reduced-motion`:** no Flash, no movement, instant swaps; static Ghosting stays.
6. **Media is dithered at build time.** Client logos are placeholders, never real marks.
7. New domain term or design decision → update `docs/CONTEXT.md` or add an ADR.

## Git workflow

- **Doc changes go on their own branch.** Before the first edit to `docs/`, `CLAUDE.md` or `ARCHITECTURE.md`, run `git switch -c docs/<short-topic>` from `main` (skip if already on a fitting `docs/` branch). The owner reviews the branch diff against `main`.
- Commit or push only when asked.

## Current state

Scaffold only: `src/App.tsx` is a placeholder, `src/index.css` still holds the default shadcn tokens and Geist font. The e-ink tokens (Montserrat, Ink ramp) are not in code yet.
