# Pixel Accent word and the Hero Typewriter

Amends [ADR 0003](0003-wake-only-refresh-scanline-drift.md). Decided 2026-12-03.

The Accent word moves from serif italic on an accent Role fill to the pixel font (Jersey 10, `--font-numeral`) in the accent Role colour, with no fill. In the Hero it types in, one letter per `--motion-type` tick behind a line cursor, once the Wake refresh reaches Drawn. The cursor goes as the last letter lands. We built it ourselves as a stepped Typewriter wrapper instead of Motion's Typewriter, which is a paid Motion+ component and types with smooth, human-like timing variance.

## Considered Options

- **Motion+ Typewriter**: rejected, it needs a paid access token in every build (CI included), and its timing variance is not stepped.
- **Blinking cursor after typing**: rejected, a cursor after the word pushed or covered the text that follows.

## Consequences

- The Typewriter is a new motion trigger: once per page load, Hero only, after the Wake refresh.
- The full word holds its width from the start, so the heading never reflows; screen readers get the whole word at once.
- `prefers-reduced-motion`: the word shows at once, no cursor.
- The brand mark keeps the serif italic (`--font-accent`).
