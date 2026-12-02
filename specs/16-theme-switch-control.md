# 16 · Theme switch control

**What:** a segmented Theme control in the Header, right of FR/EN: three square buttons, `Light` · `Arcade` · `Cartridge`. The picked one is filled.

**Port from:**
- Design canvas, variation A "Segmented, in the Header": https://claude.ai/artifact/RN2iAxzHDrKfdD5UKFD94L#artboard-Main (variations B–E are dropped).
- The FR/EN switch, which it copies: `pocs/v3/base.css` lines 558–585 (`.lang`), `pocs/v3/roles.css` lines 20–39 and 209–215 (nav Role fill, Bevel, pressed Bevel).

**Build:**
- `src/components/molecules/ThemeSwitch.tsx`: reads and sets the Theme through `useTheme` (spec 15). No Theme logic of its own.
- Markup: `<div role="radiogroup" aria-label="Theme">` holding three `<button type="button" role="radio" aria-checked>`. Arrow keys move the choice and focus (roving `tabindex`: only the checked button is in the Tab order).
- Header (spec 08): render it inside the nav, after the FR/EN group, same gap.
- `/system` block: the control in each Theme column, in every state (default, checked, hover, focus, press).

**Rules:**
- nav Role, exactly like FR/EN: a `--rule` border in `--color-role-nav` around the group; the checked button is `--color-role-nav` fill, `--color-on-role-nav` text, `--shadow-bevel`.
- Hover (inside `@media (hover: hover)`) and focus look like checked; focus adds the `--focus-ring` outline. Press flips to `--shadow-bevel-pressed`. All instant, never a Refresh.
- A click swaps the Theme at once: `data-theme` on `<html>` changes, nothing animates.
- Labels are `type-label` (uppercase, tracked). Each button is at least 44 px tall. Square corners.
- At phone width the group stays on one line and wraps with FR/EN, not apart from it.

**Done when:**
- [ ] Clicking each button switches the page Theme instantly, and the checked button matches the live Theme after a reload and with `?theme=`.
- [ ] Keyboard: Tab lands on the checked button, arrows change the Theme, focus ring shows.
- [ ] Screen reader reads "Theme, radio group, Arcade, checked, 2 of 3".
- [ ] It looks right in all three Themes on `/system` (on-role text readable on the fill).

**Not here:** `useTheme`, `?theme=`, saving the choice and the no-flash script (15). New Themes (an ADR).
