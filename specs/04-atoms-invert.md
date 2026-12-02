# 04 · Atoms and Invert states

**What:** the small pieces every section uses, with their instant Invert on hover, focus and press.

**Port from:**
- `pocs/v3/base.css` lines 150–200 (links, focus ring, skip link), 223–335 (AccentWord, LinkCta, Label, picture frame, LogoPlaceholder).
- `pocs/v3/roles.css`: the Role fill, Bevel and pressed Bevel of each atom.

**Build** (`src/components/atoms/`):

| Atom | Looks like | Invert |
|---|---|---|
| `AccentWord` | Serif italic word on an accent Role fill + Bevel. In the brand mark: accent colour, no fill | — |
| `LinkCta` | Label text, 2px Ink border, "→" after | cta Role fill + Bevel |
| `LinkCta solid` | cta Role fill + Bevel | Ink fill, Paper text, no Bevel |
| `Label` | Caps, wide tracking, Ink-muted | — |
| `SkipLink` | alert Role fill + Bevel, off-screen until focused | — |
| `LogoPlaceholder` | Name + optional mark glyph; styles: plain, serif, caps, heavy | accent Role fill (in Clients) |
| `Grain` | Static noise on Paper (or keep it on `body` from 01) | — |

**Rules:**
- Hover inside `@media (hover: hover)`. Focus and `:active` get the same look without it.
- Focus ring: `--focus-ring` outline in the nav Role colour.
- `:active` swaps `--shadow-bevel` for `--shadow-bevel-pressed`. No scale, no transition.
- Ink fills never carry a Bevel.
- Use Tailwind classes or a small CSS module; either way only semantic tokens.

**Done when:**
- [ ] Each atom is on `/system` in all three Themes, in default, hover, focus and pressed state.
- [ ] Tapping on a phone (or devtools touch mode) leaves no fill stuck on.
- [ ] `grep -r "transition" src/` finds nothing.

**Not here:** Geometric art (05), Card and SectionHeading (06), FallingBlocks (14).
