# E-ink Agency Front Page

A single agency front page, modelled on the section structure of marvelous.digital/en but with its own brand. It is rendered as an e-ink display: Paper, Ink and seven Piece colours, each with one Role, and it moves the way an e-ink screen does.

## Visual language

**Paper**:
The background surface of the page, the unlit e-ink sheet.
_Avoid_: Background, canvas, white

**Ink**:
Any mark drawn on Paper: text, borders, rules. Ink is grey or black, never coloured; colour comes only from Piece colours.
_Avoid_: Foreground, text colour, black

**Ink shades**:
The Ink tones: Ink (text), Ink-muted (secondary text), Ink-faint (borders and Ghosting) and Flash-grey (Refresh flash). Each Theme sets its own values.
_Avoid_: Grey-500, secondary colour

**Surface**:
A panel raised slightly off Paper (one step lighter in the light Theme, lighter than Paper in the dark ones), used for the ServiceRow cards.
_Avoid_: Card background, elevated layer

**Piece colour**:
One of the seven saturated colours named after the seven tetromino pieces (I, O, T, S, Z, J, L). The only colours on the page besides Ink shades.
_Avoid_: Brand colour, accent colour, palette

**Role**:
The one job a Piece colour does on the page: nav (I), accent (O), service (T), article (S), alert (Z), project (J), cta (L). A Role colour is a fill, rule or large type, never small text on its own (see [ADR 0002](adr/0002-colour-by-role.md)).
_Avoid_: Section colour, colour category

**Bevel**:
The light top-left and dark bottom-right inner edge on every Role fill, so it reads as a block. Pressing flips it so the block reads pushed in. Ink fills have no Bevel.
_Avoid_: Shadow, 3D effect, emboss

**Grain**:
The faint static noise on Paper that makes it read as a panel rather than a screen.
_Avoid_: Texture, noise overlay

**Accent word**:
The single word in a heading set in the pixel font (Jersey 10) in the accent Role colour, no fill (for example "Our *services*"), the page's second typographic voice. In the Hero it is typed in by a Typewriter.
_Avoid_: Emphasis, highlight, italic word

**Theme**:
A full set of Paper, Ink shade and Piece colour values. Three ship: **Bauhaus Light** (default, dark Ink on light Paper), **Arcade** (high-contrast dark) and **Cartridge** (softened dark). A Theme changes primitive tokens only.
_Avoid_: Light mode, dark mode, skin

**Invert**:
The instant swap of an element's fill for hover, focus and press: to its Role colour with a Bevel, or to Paper-on-Ink where it has no Role. It is a state, not a Refresh.
_Avoid_: Hover effect, highlight

**Dithered media**:
Any photo or video reduced to a few Ink shades with a dither pattern at build time, once per Theme, so it sits on Paper like e-ink output. The front page currently has none: its pictures are Geometric art and Falling blocks.
_Avoid_: Greyscale image, filtered image

**Geometric art**:
A card picture built from a few flat shapes (circle, half or quarter disc, square, bar, triangle, diamond, ring) filled with Piece colours: the picture on every project and article card. It is drawn in CSS, so it changes colour with the Theme and needs no image files.
_Avoid_: Illustration, icon, clip art

## E-ink behaviour

**Refresh**:
The moment a region of the page redraws its content, the way an e-ink panel updates.
_Avoid_: Transition, re-render, update

**Refresh flash**:
The brief mid-grey frame a region shows during a Refresh, before its new content is drawn. Never a full black inversion.
_Avoid_: Blink, flicker, inversion

**Wake refresh**:
The Refresh of the Header and Hero on first load, and the only Refresh on the page (sections do not Refresh on scroll, see [ADR 0003](adr/0003-wake-only-refresh-scanline-drift.md)).
_Avoid_: Intro animation, splash

**Ghosting**:
A faint Ink-faint trace left on Paper around a Refresh. In the Wake refresh it is the outline of the Header and Hero layout (shown before the flash, cleared shortly after in Stepped motion); in Falling blocks it is the cells a piece just left, for one tick.
_Avoid_: Afterimage, trail, echo

**Page-turn**:
Content that advances one slot at a time with a small Refresh, like turning e-reader pages. Retired by ADR 0003: the client logo strip uses Drift. Kept as a term for the POC v1 history.
_Avoid_: Marquee, carousel, slider

**Scanline draw**:
The way a Dithered media item, Geometric art or the Block wall appears on a page: drawn top to bottom in a few visible bands behind a moving line, like an analog screen painting the image. It plays once per item and is Stepped motion.
_Avoid_: Image reveal, fade-in, wipe

**Drift**:
The continuous left-to-right movement of the client logo strip, one of the two smooth motions on the page, with the Block wall (ADR 0003, ADR 0004). It stops while the reader points at or focuses the strip, and for readers who ask for less motion.
_Avoid_: Marquee, ticker, carousel

**Falling blocks**:
The Hero picture: a canvas where Piece-coloured blocks drop one row per tick and stack, a full row Flashes and clears, and a full board Flashes and restarts. Stepped motion.
_Avoid_: Tetris, game, animation loop

**Settled stack**:
The CTA banner picture: a still pile of Falling blocks pieces in their Piece colours, with Bevels, resting on the banner's bottom edge. No motion.
_Avoid_: Tetris stack, block art

**Typewriter**:
The Hero's Accent word typing in, one letter per `--motion-type` tick behind a line cursor, once the Wake refresh reaches Drawn. The cursor goes as the last letter lands. Stepped motion (ADR 0005); under reduced motion the word shows at once.
_Avoid_: Typing animation, text reveal

**Block wall**:
A front-page section between Articles and Clients: the seven Falling blocks pieces tiled into a 3D wall of Clay pieces with Ink outlines. Pieces glide calmly in and out, and a piece shows its Piece colour only while it glides or after a click (a clicked piece pops out towards the viewer like a piano key, holds, then sinks back), the camera Sways, and it follows the pointer (cursor right, camera right; cursor up, camera up). With Drift, the only smooth motion on the page (ADR 0004); still under reduced motion. The `/example_3d` page is its full-screen playground.
_Avoid_: Tetris wall, 3D animation

**Clay**:
The Block wall's main material: pieces in the Theme's Paper, so a resting piece's front matches the page background (dark Clay on the dark Themes) and its shape reads only from shading, shadows and Ink outlines.
_Avoid_: White, matte, untextured

**Sway**:
The Block wall camera's slow swing left and right around the wall, so piece sides and shadows shift.
_Avoid_: Orbit, rotate, pan

**Stepped motion**:
Movement in a few discrete jumps instead of a smooth glide, the kind of motion the page uses everywhere except Drift and the Block wall.
_Avoid_: Easing, tween, smooth animation

## Exploration

**Variant**:
One proof-of-concept version of the front page that keeps the agency structure fixed and changes only how strongly the e-ink look shows. Each Variant is compared against the documented spec (the Control). A Variant is an experiment, not a shipping theme.
_Avoid_: Theme, skin, version

**Control**:
The Variant built exactly to the documented spec, used as the baseline the other Variants are judged against.
_Avoid_: Default, original

## Design system levels (atomic design)

**Primitive token**:
A raw named value (a specific grey, a size, a duration) with no meaning attached.
_Avoid_: Base variable, raw value

**Semantic token**:
A named role (for example "text on Paper", "Refresh duration") that points to a Primitive token. Atoms, Molecules and Organisms may use only Semantic tokens.
_Avoid_: Alias token, theme variable

**Atom**:
The smallest UI piece that can't be split further (for example LinkCta, AccentWord, GeometricArt).
_Avoid_: Primitive component, element

**Molecule**:
A few Atoms grouped into one unit with one job (for example SectionHeading, Card, ServiceRow).
_Avoid_: Composite, widget

**Organism**:
A full page section built from Molecules and Atoms (for example Hero, Services, Footer).
_Avoid_: Section component, block

**Template**:
The page skeleton: which Organisms appear, in what order, on the grid. No real content.
_Avoid_: Layout, wireframe

**Page**:
A Template filled with real content. Here: the front page.
_Avoid_: Screen, view

**Behaviour wrapper**:
A component that draws nothing itself and only adds e-ink motion to what it wraps (WakeRefresh, ScanlineDraw, Drift, Typewriter). Sits outside the atomic levels.
_Avoid_: HOC, provider
