# 02 · System page

**What:** a `/system` page that shows the tokens now and every atom, molecule and organism as they get built, in all three Themes side by side.

**Port from:** nothing in the POC (it has no showcase). Spec: `design-system.md` §7.

**Build:**
- `src/pages/System.tsx`.
- Minimal routing in `main.tsx`: `/system` → System, else → App. No router library (ARCHITECTURE.md: no router beyond `/system`).
- Three columns, each a wrapper with its own `data-theme` (none, `arcade`, `cartridge`), so one screenshot shows all three.
- First content: swatches for Paper, Surface, the 4 Ink shades, the 7 Role colours with their on-role text, the 7 shape colours; the type scale (`--text-display` … `--text-label`, numeral, Accent word).

**Rules:**
- Swatches read semantic tokens, never primitives (same rule as components).
- Add a block here in every later spec: that is how each spec gets checked.

**Done when:**
- [ ] `/system` shows all swatches and the type scale in three Themes.
- [ ] On-role text is readable on every Role swatch (eyeball against the contrast notes in `tokens.css`).

**Not here:** the Theme switch on the real page (16).
