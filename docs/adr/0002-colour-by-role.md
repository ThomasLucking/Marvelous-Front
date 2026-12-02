# Colour by role: Ink shades plus seven Piece colours

Supersedes the "no colour" rule (Paper and Ink only) for the whole site. Decided 2026-12-02, when the POC v3 Control (`pocs-v3/`) became the spec.

Text, rules and Paper stay in Ink shades. On top of them the page uses seven **Piece colours** (`--piece-i/o/t/s/z/j/l`), and each one gets exactly one element **Role** (`--color-role-nav`, `-accent`, `-service`, `-article`, `-alert`, `-project`, `-cta`). A Role colour is used only for fills, rules and large type. Small text never sits on a Role colour by itself: it goes on a Role fill with that Role's `--color-on-role-*` pair, which is whichever of dark or light text has the higher contrast. Card pictures are Geometric art in the Piece colours instead of Dithered media.

We chose this because the v3 POC read as a confident agency site while keeping the e-ink motion and Paper surface. One colour per Role keeps the colour meaningful (a reader learns "purple = services") instead of decorative.

## Considered Options

- **Keep Paper and Ink only (v1, v2 Controls)**: rejected because the page read as flat and lacked the brand presence of an agency homepage.
- **Free use of the palette per section**: rejected because colour without a fixed Role turns into decoration and makes contrast hard to check.
- **Light text on every Piece colour**: rejected because it fails WCAG AA on orange in the light Theme and on every Piece colour in both dark Themes.

## Consequences

- Three Themes ship: Bauhaus Light (default), Arcade (high-contrast dark) and Cartridge (softened dark). A Theme re-maps primitive tokens only, so atoms, molecules and organisms never change per Theme.
- Atoms, molecules and organisms still use semantic tokens only: `--color-role-*`, `--color-on-role-*`, `--color-shape-*`, `--color-surface` and the Ink shades. A `--piece-*` or hex value in a component breaks this decision.
- `--piece-z` (alert) is 4.1:1 at best on the light Theme, so it is limited to bold label-size text and larger.
- Every Role fill carries `--shadow-bevel`, and pressing flips it to `--shadow-bevel-pressed`. Ink fills have no bevel.
- Photos or videos added later are still dithered at build time, once per Theme, in that Theme's Ink shades.
