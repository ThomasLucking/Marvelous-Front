# 11 · Wake refresh

**What:** on page load, the Header and Hero go Blank → Ghost → Flash → Drawn → Clearing → Settled, once. The only Refresh on the page.

**Port from:**
- `pocs/v3/refresh.js` lines 39–61 (the state sequence and its timings).
- `pocs/v3/base.css` lines 840–890 (what each state looks like) and 892–911 (reduced motion).

**Build:**
- Reduced motion: `useReducedMotion` from `motion/react`, no custom hook. It reads the setting once, on the first render: enough for a Refresh that runs once.
- `src/hooks/useRefresh.ts`: the state machine. Reads `--motion-flash`, `--motion-ghost-hold`, `--motion-steps` from CSS at run time.
- `src/components/wrappers/WakeRefresh.tsx`: draws nothing. Takes one child element and sets `data-refresh="wake"` and `data-state` on it with `cloneElement` (no wrapping element), like the POC's `<header>` and Hero `<section>`.

**Timeline** (flash = 120ms):

| State | Lasts | Looks like |
|---|---|---|
| Blank | until JS runs | hidden (only when JS is on: no JS = drawn) |
| Ghost | 1 × flash | all colour/border/bevel transparent, canvas hidden, Ink-faint outline on marked elements |
| Flash | 1 × flash | mid-grey `--color-flash` cover over the region |
| Drawn | ghost-hold (600ms) | content visible, outlines still on |
| Clearing | steps × flash | outlines drop out in 3 jumps (`steps()`) |
| Settled | — | static |

**Rules:**
- Wraps Header and Hero only. Never a section, never on scroll, hover or focus.
- Reduced motion: Blank → Settled at once, no Flash; pictures show at once.
- Must not flash the content before Ghost: hide from the first paint (a class on `<html>` set before React mounts, like the POC's `.js`).
- Motion (the library) only if it makes stepped keyframes simpler; timers + `data-state` + CSS is what the POC does and is enough.

**Done when:**
- [ ] Recorded load (devtools Performance, screenshots) shows each state in order, no smooth frames.
- [ ] Reduced motion on: no grey frame at all.
- [ ] Runs once in StrictMode dev (no double Flash).

**Not here:** Scanline draw itself (12).
