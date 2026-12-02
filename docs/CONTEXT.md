# E-ink Agency Front Page

A single agency front page, modelled on the section structure of marvelous.digital/en but with its own brand. It is rendered as an e-ink display: paper and ink only, and it moves the way an e-ink screen does.

## Visual language

**Paper**:
The background surface of the page, the unlit e-ink sheet.
_Avoid_: Background, canvas, white

**Ink**:
Any mark drawn on Paper: text, borders, illustrations. Ink is grey or black, never coloured.
_Avoid_: Foreground, text colour, black

**Ink shades**:
The only Ink tones roles may use: Ink (text), Ink-muted (secondary text), Ink-faint (borders and Ghosting) and Flash-grey (Refresh flash), all picked from a 16-step panel grey ramp.
_Avoid_: Grey-500, secondary colour

**Grain**:
The faint static noise on Paper that makes it read as a panel rather than a screen.
_Avoid_: Texture, noise overlay

**Accent word**:
The single word in a heading set in serif italic (for example "Our *services*"), the page's second typographic voice.
_Avoid_: Emphasis, highlight, italic word

**Paper theme**:
The only theme that ships: dark Ink on light Paper. A future inverted **Night theme** swaps the two.
_Avoid_: Light mode, dark mode

**Invert**:
The instant swap of an element to Paper-on-Ink, used for hover and focus. It is a state, not a Refresh.
_Avoid_: Hover effect, highlight

**Dithered media**:
Any photo, thumbnail or video reduced to a few Ink greys with a dither pattern, so it sits on Paper like e-ink output.
_Avoid_: Greyscale image, filtered image

## E-ink behaviour

**Refresh**:
The moment a region of the page redraws its content, the way an e-ink panel updates.
_Avoid_: Transition, re-render, update

**Refresh flash**:
The brief mid-grey frame a region shows during a Refresh, before its new content is drawn. Never a full black inversion.
_Avoid_: Blink, flicker, inversion

**Wake refresh**:
The one full-page Refresh on first load. Apart from it, Refreshes happen only when a section first scrolls into view and on each Page-turn step.
_Avoid_: Intro animation, splash

**Ghosting**:
A faint Ink-faint trace left on Paper around a Refresh. For a section it is the outline of its own layout (shown before the flash, cleared shortly after in Stepped motion); for a Page-turn it is the previous item.
_Avoid_: Afterimage, trail, echo

**Page-turn**:
Content that advances one slot at a time with a small Refresh, like turning e-reader pages (for example the client logo strip in the spec; POC v2 tests Drift instead).
_Avoid_: Marquee, carousel, slider

**Scanline draw**:
The way a Dithered media item appears on a page: drawn top to bottom in a few visible bands behind a moving line, like an analog screen painting the image. It plays once per item and is Stepped motion.
_Avoid_: Image reveal, fade-in, wipe

**Drift**:
The continuous left-to-right movement of the client logo strip, the one smooth motion tested in POC v2. It stops while the reader points at or focuses the strip, and for readers who ask for less motion.
_Avoid_: Marquee, ticker, carousel

**Stepped motion**:
Movement in a few discrete jumps instead of a smooth glide, the only kind of motion the page uses.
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
The smallest UI piece that can't be split further (for example LinkCta, AccentWord, DitheredImage).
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
A component that draws nothing itself and only adds e-ink motion to what it wraps (RefreshRegion, PageTurn). Sits outside the atomic levels.
_Avoid_: HOC, provider
