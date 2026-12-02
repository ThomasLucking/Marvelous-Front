# POC Variants

Static HTML/CSS proofs of concept that test how strongly the e-ink look should show on an agency front page. They are experiments: nothing here changes the spec in [`design-system.md`](design-system.md) until a Variant wins.

## Fixed across every Variant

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

- `poc/index.html` + `poc/base.css` = the Control. Written once.
- `poc/variants/<a|b|c>.css` override semantic tokens and a few rules only. No markup changes: if a Variant needs different markup, it is a new template, not a Variant.
- Pick a Variant with `?v=a`. Review by screenshot, side by side with the Control.

## v2 (`pocs-v2/`)

Review of v1: the section Refresh on scroll read as the site lagging, and the client strip felt static next to the original site. v2 keeps every Variant's Ink shades and look (A, B, C as above) and changes these fixed rules for all four pages:

| Rule | v1 | v2 |
|---|---|---|
| Section Refresh | Each section blank until it scrolls in, then Ghost → Flash → Drawn | Removed. Text and layout are always drawn. Only the Wake refresh (Header + Hero) remains |
| Dithered media | Appears with its section | **Scanline draw**, once, when the image first enters the viewport. Variant B draws with a 1-bit dither beam |
| Client logo strip | Page-turn, one slot every 2s | **Drift**: continuous, left to right, pauses on hover and focus, still with `prefers-reduced-motion` |
| Services | Static rows, number smaller than title and indented title | Number and title on one baseline at the heading's left edge, number in the Accent serif at title size. Rows expand (several can be open, instant) to show a description and three deliverables |

Drift is the one smooth motion in v2: a deliberate, strip-only exception to [ADR 0001](adr/0001-eink-motion-model.md), tested here before anything changes in the spec. Scanline draw stays Stepped motion.

- Serve: `cd pocs-v2 && python3 -m http.server 4174`, then `/`, `?v=a`, `?v=b`, `?v=c`.
- Media: `bun pocs-v2/scripts/dither.ts`.

## Picking a winner

A winning Variant's tokens move into `src/index.css`. If it changes a documented rule (for example dropping the Refresh flash), update `design-system.md` and `CONTEXT.md` and add an ADR.
