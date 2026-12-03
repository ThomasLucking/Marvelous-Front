# Motion follows e-ink physics, not smooth easing

> **Amended by [ADR 0003](0003-wake-only-refresh-scanline-drift.md)** (2026-12-02): only the Wake refresh remains, pictures use Scanline draw, and the logo strip uses Drift (the one smooth motion) instead of Page-turn. **Amended by [ADR 0004](0004-block-wall-smooth-motion.md)** (2026-12-03): the Block wall is a second smooth motion. **Amended by [ADR 0005](0005-typewriter-accent-word.md)** (2026-12-03): the Hero Typewriter is a new stepped trigger. Everything else below still holds.

All motion is Stepped motion. Content appears through a Refresh (a ~120ms grey Refresh flash, then Ghosting that clears in steps) and never through smooth tweens or springs. Refreshes happen only on the Wake refresh, when a section first scrolls into view, and on each Page-turn step. We chose this because the page imitates an e-ink display, and smooth easing on an e-ink look feels wrong. Motion is used only for stepped keyframes and Refresh timing.

## Considered Options

- **E-ink look, smooth motion**: rejected because it breaks the e-ink metaphor at the first scroll.
- **Full black inversion flash**: rejected because a large high-contrast flash is a photosensitivity risk and tiring, so we use a mid-grey flash.
- **Refresh on hover**: rejected because too many flashes are tiring. Hover and focus use an instant Invert instead.

## Consequences

- With `prefers-reduced-motion`, the page drops the flash and all movement and shows content with instant swaps. Static Ghosting stays.
- A contributor who adds a smooth `transition` or spring is breaking this decision, not polishing the page.
