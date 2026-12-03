# Margin. An agency front page drawn as an e-ink display

**Live:** <https://thomaslucking.github.io/Marvelous-Front/>  
- component showcase: [`/system`](https://thomaslucking.github.io/Marvelous-Front/system/) 
- Block wall playground: [`/example_3d`](https://thomaslucking.github.io/Marvelous-Front/example_3d/)

A digital-agency homepage (section layout modelled on marvelous.digital, with its own invented brand "Margin.") that looks and moves like an e-ink panel: warm Paper with grain, Ink text, seven colours with one job each, and motion that jumps in steps instead of gliding. Three Themes, switchable in the header.

![Hero in the Bauhaus Light Theme: the headline with the pixel Accent word and the Falling blocks canvas](docs/screenshots/hero.png)

## Highlights

- **Design system.** Design tokens in CSS variables, and components built in layers (atoms → molecules → organisms). Changing the Theme only swaps the tokens, so no component changes ([design-system.md](docs/design-system.md)).
- **E-ink motion.** On load, the page "refreshes" like an e-ink screen. Pictures draw in line by line the first time you scroll to them. Everything moves in steps, never smoothly ([ADRs](docs/adr/)).
- **A mini game in the Hero.** Falling blocks stack themselves using a simple AI. The game logic is pure TypeScript and has tests ([fallingBlocks.ts](src/lib/fallingBlocks.ts)).
- **3D Block wall.** A three.js wall of blocks you can hover over and click. It only loads when you scroll near it, so the first page load stays fast ([blockWall.ts](src/lib/blockWall.ts)).
- **Colour with meaning.** Seven colours, each with one job (nav, accent, cta…). Text on a colour always has readable contrast ([ADR 0002](docs/adr/0002-colour-by-role.md)).
- **Accessible.** It respects reduced-motion settings, works with the keyboard, has a skip link and visible focus, and shows no flash of the wrong Theme.

## How it was built

1. **Exploration.** Three static HTML/CSS proofs of concept (`pocs/v1` → `v3`), each with Variants that turn the e-ink effect up or down, reviewed side by side ([`docs/poc-variants.md`](docs/poc-variants.md)). v3 won and became the spec.
2. **Decisions written down.** A glossary of the domain terms ([`docs/CONTEXT.md`](docs/CONTEXT.md)) and five ADRs for the calls that shaped the build.
3. **Port to React in 16 specs.** Each spec has its source lines in the POC, the files to build, the rules that apply and a "Done when" checklist. Each one shipped as its own pull request ([`specs/README.md`](specs/README.md)).
4. **Extras after the port.** The 3D Block wall ([`specs/3d/01-block-wall.md`](specs/3d/01-block-wall.md)) and the Hero Typewriter.
5. **Ship.** A GitHub Actions workflow builds with Bun and deploys `dist/` to GitHub Pages on every push to `main`.

## Stack

- React 19
- TypeScript 7
- Vite 8
- Bun
- Tailwind CSS v4
- three.js (Block wall)
- Motion (reduced-motion hook)
- oxlint
- GitHub Actions + Pages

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

## Internship report

[`pdf_marvelous/report.pdf`](pdf_marvelous/report.pdf) is an 11-page report on the two days of the internship: the brief,
**Its Contents page links to every section.**
- the procedure, 
- the proofs of concept, 
- the architecture, 
- the design decisions, 
- the challenges, 
- the result and a retrospective. 
- Its Contents page links to every section.

The PDF is printed from [`pdf_marvelous/template.html`](pdf_marvelous/template.html) and [`style.css`](pdf_marvelous/style.css), in the Arcade Theme colours. To edit it with live reload:

```sh
cd pdf_marvelous
bunx vite --port 5180 --strictPort --open /template.html
```

To print it again: Chrome → Print → Save as PDF, with margins None and Background graphics on.

## Read more

- [`ARCHITECTURE.md`](ARCHITECTURE.md): layers, folder layout, the Refresh engine.
- [`docs/design-system.md`](docs/design-system.md): tokens, Themes, type, motion, states.
- [`docs/adr/`](docs/adr/): the five design decisions.
- [`specs/`](specs/README.md): the build plan, spec by spec, with the PR that shipped each one.
- [`CLAUDE.md`](CLAUDE.md): the hard rules the code follows.

The brand, copy and client logos are invented placeholders. No real marks are used.
