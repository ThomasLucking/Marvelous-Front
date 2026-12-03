# Margin. An agency front page drawn as an e-ink display

**Live:** <https://thomaslucking.github.io/Marvelous-Front/> · component showcase: [`/system`](https://thomaslucking.github.io/Marvelous-Front/system/) · Block wall playground: [`/example_3d`](https://thomaslucking.github.io/Marvelous-Front/example_3d/)

A digital-agency homepage (section layout modelled on marvelous.digital, with its own invented brand "Margin.") that looks and moves like an e-ink panel: warm Paper with grain, Ink text, seven colours with one job each, and motion that jumps in steps instead of gliding. Three Themes, switchable in the header.

![Hero in the Bauhaus Light Theme: the headline with the pixel Accent word and the Falling blocks canvas](docs/screenshots/hero.png)

## Highlights

- **Design system, not just a page.** Primitive → semantic design tokens in CSS variables, mapped into Tailwind v4 `@theme`. A Theme re-maps primitives only, so no component changes per Theme ([`docs/design-system.md`](docs/design-system.md)). Components are layered with Atomic design (atoms → molecules → organisms → template → page), and each layer imports only from the ones below it ([`ARCHITECTURE.md`](ARCHITECTURE.md)).
- **E-ink motion engine.** On load, the Header and Hero run a Refresh state machine (Blank → Ghost → Flash → Drawn → Clearing → Settled) whose timing is read from CSS tokens at run time. Then the Hero's pixel Accent word types in, one letter per tick behind a line cursor. Pictures draw in 8 stepped scanline bands the first time they enter the viewport. No CSS `transition`, tween or easing anywhere, with two deliberate exceptions: the client-logo Drift and the Block wall ([ADR 0001](docs/adr/0001-eink-motion-model.md), [0003](docs/adr/0003-wake-only-refresh-scanline-drift.md), [0004](docs/adr/0004-block-wall-smooth-motion.md), [0005](docs/adr/0005-typewriter-accent-word.md)).
- **A small game in the Hero.** A canvas where tetromino-style blocks fall one row per 200ms tick and a greedy autoplayer stacks them (it scores height, cleared lines, holes and bumpiness). The game logic is pure TypeScript with no DOM, and unit-tested ([`src/lib/fallingBlocks.ts`](src/lib/fallingBlocks.ts)). The canvas reads Theme colours at draw time, renders crisp at any devicePixelRatio and pauses off-screen.
- **A 3D Block wall.** A three.js section where the seven pieces tile into a wall of Paper-coloured Clay with Ink outlines. Pieces glide in and out, the camera sways and follows the pointer, and a click pops a piece out towards you in its colour. three.js is its own chunk, fetched only when the section nears the viewport, so the first load stays small ([`src/lib/blockWall.ts`](src/lib/blockWall.ts), [ADR 0004](docs/adr/0004-block-wall-smooth-motion.md)).
- **Colour with a rule.** Seven colours, each with exactly one Role (nav, accent, service, article, alert, project, cta), so colour carries meaning. Small text sits on a Role fill with a contrast-checked text pair ([ADR 0002](docs/adr/0002-colour-by-role.md)). Card pictures are CSS shapes, so they recolour with the Theme and ship no image files.
- **Accessibility built in.** `prefers-reduced-motion` turns off the Flash, Scanline, Drift and Typewriter, freezes the game into a static stack and holds the Block wall still. The Theme switch is a keyboard radiogroup with roving `tabindex`. The Theme is set before the first paint (no flash of the wrong Theme). Hover styles apply only on hover-capable pointers, and the page has a skip link and a visible focus ring.

## How it was built

1. **Exploration.** Three static HTML/CSS proofs of concept (`pocs/v1` → `v3`), each with Variants that turn the e-ink effect up or down, reviewed side by side ([`docs/poc-variants.md`](docs/poc-variants.md)). v3 won and became the spec.
2. **Decisions written down.** A glossary of the domain terms ([`docs/CONTEXT.md`](docs/CONTEXT.md)) and five ADRs for the calls that shaped the build.
3. **Port to React in 16 specs.** Each spec has its source lines in the POC, the files to build, the rules that apply and a "Done when" checklist. Each one shipped as its own pull request ([`specs/README.md`](specs/README.md)).
4. **Extras after the port.** The 3D Block wall ([`specs/3d/01-block-wall.md`](specs/3d/01-block-wall.md)) and the Hero Typewriter.
5. **Ship.** A GitHub Actions workflow builds with Bun and deploys `dist/` to GitHub Pages on every push to `main`.

## Stack

React 19 · TypeScript 7 · Vite 8 · Bun · Tailwind CSS v4 · three.js (Block wall) · Motion (reduced-motion hook) · oxlint · GitHub Actions + Pages

## Run it

```sh
bun install
bun run dev      # Vite dev server
bun run build    # tsc -b && vite build
bun run lint     # oxlint
bun run test     # bun test (Falling blocks and Block wall logic)
bun run preview  # serve the build under /Marvelous-Front/, like GitHub Pages
```

Try `?theme=arcade` or `?theme=cartridge` on any URL, or use the switch in the header.

## Read more

- [`ARCHITECTURE.md`](ARCHITECTURE.md): layers, folder layout, the Refresh engine.
- [`docs/design-system.md`](docs/design-system.md): tokens, Themes, type, motion, states.
- [`docs/adr/`](docs/adr/): the five design decisions.
- [`specs/`](specs/README.md): the build plan, spec by spec, with the PR that shipped each one.
- [`CLAUDE.md`](CLAUDE.md): the hard rules the code follows.

The brand, copy and client logos are invented placeholders. No real marks are used.
