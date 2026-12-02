# 15 · Theme switch and deploy

**What:** let the reader pick a Theme, and publish the site on GitHub Pages.

**Port from:** `pocs/v3/index.html` lines 28–41 (the `?theme=` picker). The POC has no visible control.

**Build:**
- `src/hooks/useTheme.ts`: reads `?theme=` first, then saved choice (`localStorage`), sets `data-theme` on `<html>` before first paint (inline script in `index.html`, so there is no wrong-Theme flash).
- The Theme control itself is spec 16 (segmented, in the Header next to FR/EN).
- `vite.config.ts` `base` for the Pages path, and a GitHub Actions workflow: `bun install` → `bun run build` → deploy `dist/`.
- `/system` must work on Pages too (404.html fallback or hash route).

**Rules:**
- Three values only: none (Bauhaus Light), `arcade`, `cartridge`.
- The control is a Role element like any other: nav Role, instant Invert.
- Dithered media per Theme only matters once photos exist (the page has none now; skip).

**Done when:**
- [ ] `?theme=arcade` works; a choice made through `useTheme` survives a reload.
- [ ] No flash of the light Theme when loading in a dark one.
- [ ] The Pages URL serves `/` and `/system`.

**Not here:** the Theme control (16). New Themes (that is an ADR, not a spec).
