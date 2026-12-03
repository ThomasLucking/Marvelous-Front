# POC Variants

Static HTML/CSS proofs of concept that test how strongly the e-ink look should show on an agency front page. They are experiments: nothing here changes the spec in [`design-system.md`](design-system.md) until a Variant wins.

> **Winner (2026-12-02): the v3 Control** (`pocs/v3/`, no `?v=`), with all three Themes. It is now the spec and the reference build: see [ADR 0002](adr/0002-colour-by-role.md) and [ADR 0003](adr/0003-wake-only-refresh-scanline-drift.md). Variants A, B and C and the v1/v2 pages stay as history.

## Fixed across every Variant (v1 and v2)

These keep the page reading as an agency homepage (show the work, confident brand, clear path to contact):

- Front page template from `design-system.md` §4: same Organisms, same order.
- 12-column grid, normal page scroll. No scroll hijacking.
- Montserrat headings with the serif-italic Accent word.
- No colour (hard rule 1), stepped motion only (hard rule 3), fixed Refresh triggers (hard rule 4).
- Project thumbnails stay readable: at least 4-grey Dithered media, never 1-bit.

## The Variants

What changes is how much e-ink shows.

| Variant | E-ink amount | Paper & Ink | Type | Refresh | Extra |
|---|---|---|---|---|---|
| **Control** | Spec | Warm Paper + Grain, Ink ramp | Montserrat + serif Accent word | Spec: Ghost → 120ms Flash → stepped clear | — |
| **A: Light touch** | Low | Warm Paper + Grain | As Control | Subtle: Ghosting + stepped reveal, no Refresh flash | Reads as a premium agency with a paper finish |
| **B: Device** | High | Warm Paper; Hero and Clients strip in 1-bit with dither-pattern Ghosting | As Control | Spec Flash, longer Ghosting hold, more steps | Project images stay 4-grey |
| **C: Editorial** | Medium | Warm Paper + Grain | Montserrat headings, Literata body | Subtle | Broadsheet-style Ink rules between sections |

## How they are built

- `pocs/v1/index.html` + `pocs/v1/base.css` = the Control. Written once.
- `pocs/v1/variants/<a|b|c>.css` override semantic tokens and a few rules only. No markup changes: if a Variant needs different markup, it is a new template, not a Variant.
- Pick a Variant with `?v=a`. Review by screenshot, side by side with the Control.

## v2 (`pocs/v2/`)

Review of v1: the section Refresh on scroll read as the site lagging, and the client strip felt static next to the original site. v2 keeps every Variant's Ink shades and look (A, B, C as above) and changes these fixed rules for all four pages:

| Rule | v1 | v2 |
|---|---|---|
| Section Refresh | Each section blank until it scrolls in, then Ghost → Flash → Drawn | Removed. Text and layout are always drawn. Only the Wake refresh (Header + Hero) remains |
| Dithered media | Appears with its section | **Scanline draw**, once, when the image first enters the viewport. Variant B draws with a 1-bit dither beam |
| Client logo strip | Page-turn, one slot every 2s | **Drift**: continuous, left to right, pauses on hover and focus, still with `prefers-reduced-motion` |
| Services | Static rows, number smaller than title and indented title | Number and title on one baseline at the heading's left edge, number in the Accent serif at title size. Rows expand (several can be open, instant) to show a description and three deliverables |

Drift is the one smooth motion in v2: a deliberate, strip-only exception to [ADR 0001](adr/0001-eink-motion-model.md), tested here before anything changes in the spec. Scanline draw stays Stepped motion.

- Serve: `cd pocs/v2 && python3 -m http.server 4174`, then `/`, `?v=a`, `?v=b`, `?v=c`.
- Media: `bun pocs/v2/scripts/dither.ts`.

## Olive (`pocs/olive/`): Reflective Olive LCD

v2 with one change: the Ink ramp and media are re-mapped to a reflective olive LCD palette (Paper `#c4cfa1`, Ink `#1f2417`), the last test with only a few shades and no Piece colours. It asked whether a tinted panel was enough brand presence for an agency. It was not, which led to v3. Made with the `poc-palette` skill.

- Serve: `cd pocs/olive && python3 -m http.server 4176`, then `/`, `?v=a`, `?v=b`, `?v=c`.

## v3 (`pocs/v3/`): Tetromino

Same as v2 (markup, Variants A/B/C, Wake refresh, Scanline draw, Drift). What changes is colour: Ink shades plus 7 piece colours, each given one element role. This broke the old hard rule 1 (no colour) on purpose, and won: ADR 0002 replaces that rule.

- `base.css` is v2's with two fixes: `:hover` only applies under `@media (hover: hover)` (a tap no longer leaves a fill stuck on), and Ghost hides bevels and the canvas too. `tokens.css` sets the 6 Ink primitives (`--ink-0/1/3/7/11/15`), the 7 `--piece-*` colours, `--color-role-*`, `--shadow-bevel` and `--shadow-bevel-pressed`. `roles.css` applies the roles: every role fill carries the bevel, `:active` flips it to the pressed bevel, Ink fills have none.
- Themes: default Bauhaus Light, `?theme=arcade` (high-contrast dark), `?theme=cartridge` (softened dark). Combines with `?v=`. The hero-1bit image still has a build-time dithered copy per theme in `media/<theme>/`.

| Role | Piece | Used on |
|---|---|---|
| nav | I | Header rule, nav and FR/EN fill, focus ring |
| accent | O | Accent word as a filled block, Clients rule |
| service | T | Service number, toggle and deliverable arrows, card hover border |
| article | S | Article card hover fill |
| alert | Z | Skip link (the page has no badges yet) |
| project | J | Project tags, project card hover fill |
| cta | L | LinkCta hover, solid CTA, CTA banner frame |

Role colours are fills, rules and large type only; small text always sits on a fill with a `--color-on-role-*` pair. That pair is whichever of dark/light text has the higher contrast, which differs from the source mapping in two places: L (orange) takes dark text in the light theme (5.2:1 vs 3.1:1), and both dark themes use dark text on every piece (light text fails AA there). Z on the light theme is 4.1:1 at best.

- Hero media is a canvas (`tetromino.js`) instead of the dithered still: blocks drop one row per `--motion-fall` tick (200ms) and a greedy autoplayer stacks them. The cells a piece leaves keep a Ghosting outline for one tick; a full row takes a Flash frame and clears; when the stack reaches the top, the whole board Flashes and clears. All stepped (ADR 0001). It pauses off-screen; with `prefers-reduced-motion` it shows one static stack.
- Project and article card pictures are **Geometric art** (`shapes.css`) instead of dithered PNGs: each card holds a `.art` box of positioned `.shape` spans (`--x`, `--y`, `--w`, `--h`, `--c`, `--rot`) filled with `--color-shape-1..7`, which map to the `--piece-*` colours. The pictures follow the theme with no extra media, and they appear with the same Scanline draw as images.
- ServiceRow is a **card**: Surface fill, 1px Ink-faint border, square corners. Closed it shows number · title · round toggle (service Role fill + Bevel); open it shows the description as a bold lead and the paragraph on the left, "What you get" with three arrowed deliverables on the right. See `design-system.md` §4.
- ServiceRow numbers use **Jersey 10** (pixel font, SIL OFL 1.1), self-hosted in `pocs/v3/fonts/` with its licence, via `--font-numeral`. The Accent word keeps the serif italic.
- Serve: `cd pocs/v3 && python3 -m http.server 4175`, then `/`, `?theme=arcade`, `?theme=cartridge`, plus `&v=a|b|c`.

## Picking a winner

A winning Variant's tokens move into `src/styles/tokens.css`. If it changes a documented rule (for example dropping the Refresh flash), update `design-system.md` and `CONTEXT.md` and add an ADR. Done for v3 on 2026-12-02 (ADR 0002, ADR 0003); the tokens moved into `src/` in spec 01.
