# CLAUDE.md

A single agency front page (section layout modelled on marvelous.digital/en, own brand) rendered as an **e-ink display**: Paper, Ink and seven Piece colours (one Role each), moving like an e-ink panel. The spec is the POC v3 Control in `pocs/v3/`, with three Themes.

## Read first

- [`docs/CONTEXT.md`](docs/CONTEXT.md): glossary. Use its terms (Paper, Ink, Role, Theme, Refresh, Drift…) in code and docs, not the `_Avoid_` ones.
- [`docs/design-system.md`](docs/design-system.md): design tokens, atomic levels (atoms → molecules → organisms → template → page), Refresh lifecycle.
- [`docs/adr/`](docs/adr/): 0001 why motion is stepped · 0002 colour by Role and the three Themes · 0003 Wake-only Refresh, Scanline draw, Drift, Falling blocks · 0004 Block wall, the second smooth motion · 0005 pixel Accent word and the Hero Typewriter.
- [`ARCHITECTURE.md`](ARCHITECTURE.md): how the app is laid out.
- [`specs/`](specs/README.md): the port cut into 16 numbered specs, in build order. Work one spec at a time; its "Done when" list is the check.
- [`docs/poc-variants.md`](docs/poc-variants.md): the static HTML/CSS Variants (`pocs/v1/`, `pocs/v2/`, `pocs/v3/`). **`pocs/v3/` with no `?v=` is the reference build**: port from it.

## Stack

React 19 · Vite 8 · Bun · Tailwind v4 · Motion · TypeScript 7 · oxlint.

```sh
bun install
bun run dev      # Vite dev server
bun run build    # tsc -b && vite build
bun run lint     # oxlint
bun run test     # bun test (Falling blocks and Block wall logic)
bun run preview  # serve the build under /Marvelous-Front/, like GitHub Pages
```

Import alias: `@/` → `src/`.

## Hard rules

1. **Colour by Role only.** Ink shades plus the seven Piece colours, each with one Role (ADR 0002). Role colours are fills, rules and large type; small text on a Role fill uses its `--color-on-role-*` pair. No hex/oklch in atoms, molecules or organisms.
2. **Atoms, molecules and organisms use semantic tokens only** (`--color-paper`, `--color-role-*`, `--color-shape-*`, …), never primitive tokens (`--ink-7`, `--piece-t`). A Theme re-maps primitives only. Each level only builds from the levels below it (see ARCHITECTURE.md §3). Data types (`Shape`, `Link`…) are declared once, in `src/content/types.ts`; atoms and molecules `import type` them, never redeclare them.
3. **No smooth motion**, except Drift on the logo strip and the Block wall (ADR 0004). No CSS `transition`, tweens, springs or easing. Motion = stepped keyframes + Refresh timing (ADR 0001, ADR 0003).
4. **Motion triggers are fixed:** Wake refresh on page load (Header + Hero only), Scanline draw when a picture first enters the viewport, Typewriter on the Hero Accent word once the Wake refresh is Drawn (ADR 0005), Falling blocks ticks, Drift, Block wall glide/Sway/pointer follow. Sections never Refresh on scroll. Hover/focus/press = instant Invert, never a Refresh; the one exception is the Block wall click (pop and light, ADR 0004).
5. **`prefers-reduced-motion`:** no Flash, no movement (no Scanline, no Drift, static Falling blocks), instant swaps; static Ghosting stays.
6. **Pictures:** cards use Geometric art (CSS shapes), the Hero uses Falling blocks. Any photo is dithered at build time, once per Theme. Client logos are placeholders, never real marks.
7. **Square corners** (`--radius-block: 0`); the ServiceRow toggle is the one circle. Hover styles only inside `@media (hover: hover)`.
8. **Docs follow the code, as you go.** When a change makes a doc wrong (a file, hook, prop, library, behaviour or decision it names in `specs/`, `docs/`, `ARCHITECTURE.md` or this file), update that doc in the same task, following the docs-branch rule below, and list the docs you changed in your reply. New domain term or design decision → update `docs/CONTEXT.md` or add an ADR.
9. **Every constant lives in `src/constants/`.** Module-level `const` values (lookup tables, class maps, magic numbers, state lists) go in a file there, named by topic (`themes.ts`, `system.ts`…), and are imported via `@/constants/…`. Never declare one at the top of a component, page or hook. Copy and content data stay in `src/content/`; values computed at runtime are not constants.

## Git workflow

- **Doc changes go on their own branch.** Before the first edit to `docs/`, `CLAUDE.md` or `ARCHITECTURE.md`, run `git switch -c docs/<short-topic>` from `main` (skip if already on a fitting `docs/` branch). The owner reviews the branch diff against `main`.
- **Each spec gets its own branch.** When asked to implement a spec, first run `git switch -c feat/<spec-file-name>` from `main` (e.g. `specs/01-tokens-themes-fonts.md` → `feat/01-tokens-themes-fonts`). Skip if already on that branch.
- Commit or push only when asked.

## Current state

Complete: all 16 specs are merged on `main` ([`specs/README.md`](specs/README.md) lists each PR), plus the Block wall (`specs/3d/`) and the Hero Typewriter, and the site deploys to GitHub Pages (<https://thomaslucking.github.io/Marvelous-Front/>) on every push to `main`. §6 of ARCHITECTURE.md lists the known gaps.
