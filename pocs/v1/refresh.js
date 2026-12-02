// Behaviour wrappers for the POC: RefreshRegion and PageTurn.
// Triggers (hard rule 4): page load (Wake refresh), section first enters viewport,
// Page-turn tick. Hover/focus never trigger a Refresh.
// All timing comes from the semantic motion tokens in base.css.

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

function token(name) {
  return getComputedStyle(root).getPropertyValue(name).trim();
}

function ms(name) {
  const v = token(name);
  return v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000;
}

const wait = (t) => new Promise((r) => setTimeout(r, t));

// One Refresh of one region: Ghost → Flash → Drawn → Clearing → Settled.
async function refresh(el) {
  if (reduceMotion.matches) {
    el.dataset.state = "settled";
    return;
  }
  const flash = ms("--motion-flash");
  const steps = Number(token("--motion-steps")) || 3;
  el.dataset.state = "ghost";
  await wait(flash);
  el.dataset.state = "flash";
  await wait(flash);
  el.dataset.state = "drawn";
  await wait(ms("--motion-ghost-hold"));
  el.dataset.state = "clearing";
  await wait(steps * flash);
  el.dataset.state = "settled";
}

// ---- RefreshRegion ---------------------------------------------------------
// Wake refresh: everything marked data-refresh="wake" redraws once on load.
// Sections (data-refresh="scroll") redraw once, when they first enter the viewport.

function initRefreshRegions() {
  document.querySelectorAll('[data-refresh="wake"]').forEach(refresh);

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        refresh(e.target);
      }
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll('[data-refresh="scroll"]').forEach((el) => io.observe(el));
}

// ---- PageTurn --------------------------------------------------------------
// Client logo strip: every --motion-page-turn one slot shows the next logo.
// The previous logo stays as Ghosting until the new one has settled.
// Paused on hover/focus and while the strip is off-screen.

function initPageTurn(strip) {
  const pool = [...strip.querySelectorAll("template")].map((t) => t.content.firstElementChild);
  const slots = [...strip.querySelectorAll("[data-slot]")];
  if (!pool.length || !slots.length) return;

  let next = 0; // pool starts with the logos not yet on screen
  let slot = 0;
  let paused = false;
  let visible = false;

  const pause = () => (paused = true);
  const resume = () => (paused = strip.matches(":hover") || strip.contains(document.activeElement));
  strip.addEventListener("pointerenter", pause);
  strip.addEventListener("pointerleave", resume);
  strip.addEventListener("focusin", pause);
  strip.addEventListener("focusout", () => setTimeout(resume));

  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(strip);

  async function tick() {
    if (paused || !visible || document.hidden) return;
    const el = slots[slot];
    const current = el.querySelector(".logo:not(.logo--ghost)");
    const incoming = pool[next % pool.length].cloneNode(true);

    el.querySelector(".logo--ghost")?.remove();
    if (current) {
      current.classList.add("logo--ghost");
      current.setAttribute("aria-hidden", "true");
    }
    el.append(incoming);

    const prevGhost = current;
    slot = (slot + 1) % slots.length;
    next += 1;

    await refresh(el);
    // Motion allowed: Ghosting of the previous item clears with the region.
    // Reduced motion: static Ghosting stays until the next turn of this slot.
    if (!reduceMotion.matches) prevGhost?.remove();
  }

  setInterval(tick, ms("--motion-page-turn"));
}

initRefreshRegions();
document.querySelectorAll("[data-page-turn]").forEach(initPageTurn);
