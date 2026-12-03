# Block wall: a second smooth motion

Amends [ADR 0001](0001-eink-motion-model.md) and [ADR 0003](0003-wake-only-refresh-scanline-drift.md). Decided 2026-12-03.

The front page gets a 3D Block wall section between Articles and Clients. Its pieces glide in and out, the camera Sways, and the camera follows the pointer in the same direction, all smoothly. A click pops a piece out towards the viewer and lights it, then it sinks back: the one press that is not an instant Invert. With Drift, it is the only smooth motion on the site. We chose this because stepped 3D read as a broken frame rate, not as e-ink: depth only reads when it moves continuously.

## Considered Options

- **All stepped (ADR 0001 as written)**: rejected, the wall looked like it was lagging.
- **Smooth glide, stepped camera**: rejected, the camera jumps undid the glide.

## Consequences

- Smooth motion anywhere except Drift and the Block wall still breaks ADR 0001.
- The Block wall click (pop and light) is the only press effect that is not an instant Invert. The wall runs calmer than Falling blocks (its own step timing, not `--motion-fall`) so a click stands out.
- `prefers-reduced-motion`: one still wall, no glide, no Sway, no pointer follow; a click only toggles the colour.
- three.js loads only when the section nears the viewport, so the front page's first load stays the same.
