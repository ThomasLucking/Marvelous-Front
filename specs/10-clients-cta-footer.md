# 10 · Clients, CTA banner, Footer

**What:** the last three sections. Clients is built still here; Drift comes in 13.

**Port from:**
- `pocs/v3/index.html` lines 306–387.
- `pocs/v3/base.css` lines 641–745 (Clients, CTA, Footer) and responsive lines 747–795.
- `pocs/v3/roles.css` "Accent (O)" (Clients rules, cell hover) and `.cta` border.

**Build** (`src/components/organisms/`):
- `Clients`: "They *trust* us", a strip of 12 LogoPlaceholder cells (min 240×120, 1px Ink left rule), note Label under it. Rendered twice in a track (second copy `aria-hidden`) so Drift can loop later. The strip is a focusable `region` labelled "Client logos (placeholders)".
- `CtaBanner` (`id="contact"`): "Let's begin your *digital* journey", one line, solid LinkCta to the mailto. Frame: 4px cta Role border (one border, not border + shadow: forced-colors drops shadows).
- `Footer`: four columns (Studio address, Contact, Legal, Follow) + the "proof of concept" legal line. Links Invert to Ink.

**Rules:**
- Client logos are invented placeholders. Never a real mark.
- Clients section has 2px accent Role rules top and bottom; a cell Inverts to accent Role fill on hover.
- Footer: 4 columns ≥1024, 2 at 640–1023, 1 below.

**Done when:**
- [x] All three match the POC at three widths and three Themes (static strip, first set visible).
- [x] Screen reader reads the 12 logos once, not 24.

**Not here:** Drift (13).
