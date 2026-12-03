# 03 · Template and grid

**What:** the FrontPage Template: container, 12-column grid, section spacing and the eight empty section slots in order.

**Port from:**
- `pocs/v3/base.css` lines 203–220 (container, grid, section), 105–110 (wider gaps at 1024px), 747–795 (responsive).
- `pocs/v3/index.html` lines 45–47 and 67 (skip link, `<main id="main">`).

**Build:**
- `src/templates/FrontPage.tsx`: takes the organisms as slots/children; owns order and grid only, no copy.
- `src/App.tsx`: the Page. Renders FrontPage with placeholder organisms for now.
- `src/content/`: one file per section for copy (`services.ts`, `projects.ts`, `articles.ts`, `clients.ts`, `site.ts`). Copy it from `index.html` now, so later specs only import.

**Rules:**
- Order: Header · Hero · Services · Projects · Articles · Clients · CTA banner · Footer.
- Max width 1280px; breakpoints 640 / 1024 / 1280. Page margin and section gap grow at 1024px.
- No scroll hijacking, normal page scroll.

**Done when:**
- [x] Eight labelled placeholder blocks stack in order with the right gaps at 375, 800 and 1440px.
- [x] Skip link (built in 04) target `#main` exists.
- [x] All copy from `index.html` is in `src/content/`.

**Not here:** what is inside each section (08–10).
