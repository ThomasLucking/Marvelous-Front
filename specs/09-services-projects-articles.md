# 09 · Services, Projects, Articles

**What:** the three content sections, built from SectionHeading + the molecules.

**Port from:**
- `pocs/v3/index.html` lines 92–304.
- `pocs/v3/base.css` lines 625–640 (card spans) and responsive lines 747–795.

**Build** (`src/components/organisms/`):

| Organism | id | Heading | Body | Columns (≥1024 / 640–1023 / <640) |
|---|---|---|---|---|
| `Services` | `services` | "Our *services*" + Label "Six disciplines, one team" | 6 × ServiceRow | 1 list, full width |
| `Projects` | `projects` | "Selected *work*" + LinkCta "All projects" | 6 × Card (project) | 3 / 2 / 1 |
| `Articles` | `articles` | "From the *journal*" + LinkCta "All articles" | 4 × Card (article) | 4 / 2 / 1 |

**Rules:**
- Each section is `aria-labelledby` its h2.
- Content comes from `src/content/`, never inline in the organism.
- These sections never Refresh: always drawn.

**Done when:**
- [x] Side by side with the POC at three widths and three Themes: same layout, same copy.
- [x] Page has one h1, then h2 per section, h3 per card/row title.

**Not here:** Scanline draw on the card pictures (12).
