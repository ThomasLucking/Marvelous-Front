# 01 · Tokens, Themes, fonts

**What:** replace the shadcn defaults in `src/index.css` with the v3 tokens, the three Themes and the three fonts.

**Port from:**
- `pocs/v3/tokens.css`: Ink primitives, `--piece-*`, `--color-role-*`, `--color-on-role-*`, `--color-shape-*`, Bevel, the two dark Themes.
- `pocs/v3/base.css` lines 9–112: spacing, type, gap roles, rules, motion, Grain. Ignore its 16-step grey ramp: `tokens.css` overrides it with `--ink-0/1/3/7/11/15`.
- `pocs/v3/fonts/`: Jersey 10 + its OFL licence.

**Build:**
- `src/styles/tokens.css`: three layers, in this order: primitives (`:root`), semantic (`:root`), Themes (`[data-theme="arcade"]`, `[data-theme="cartridge"]`, primitives only).
- Tailwind v4 `@theme` mapping the semantic tokens, so classes like `bg-paper`, `text-ink-muted` exist.
- `public/fonts/` or `src/assets/fonts/`: Jersey 10 woff2 + `Jersey10-OFL.txt`. Montserrat 400/600/800 and Instrument Serif italic (Fontsource or self-hosted).
- Remove: Geist, `.dark`, oklch, chart and sidebar colours, `tw-animate-css` (it brings transitions).

**Rules:**
- A Theme block sets primitives only (plus the two `--color-on-role-service/project` swaps the POC makes).
- `--radius-block: 0`; map Tailwind's radius scale to it so `rounded-*` can't sneak in.
- Body gets Paper + Grain (`--paper-grain`).

**Done when:**
- [ ] `bun run build` passes.
- [ ] `grep -rE "#[0-9a-f]{3,6}|oklch|--ink-|--piece-" src/components` finds nothing.
- [ ] Setting `data-theme="arcade"` on `<html>` in devtools turns the page dark with no other change.
- [ ] Jersey 10 loads (Network tab) and the licence file ships.

**Not here:** the Theme switch control (15). Any component (04+).
