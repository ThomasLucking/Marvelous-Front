// Behaviour wrappers for POC v2.
// - Wake refresh: Header + Hero redraw once on page load (Ghost → Flash → Drawn → Clearing → Settled).
// - Scanline draw: each DitheredImage draws once, when it first enters the viewport.
// Sections no longer Refresh on scroll (v2, docs/poc-variants.md). The Drift
// logo strip is pure CSS. Timing comes from the semantic motion tokens in base.css.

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

// ---- Scanline draw -----------------------------------------------------------
const scan = (el) => {
  el.dataset.scan = "";
};

const scanObserver = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      scanObserver.unobserve(e.target);
      scan(e.target);
    }
  },
  // The huge top margin counts everything above the viewport as "seen", so an
  // image skipped by a fast scroll or an anchor jump is drawn, not left blank.
  { threshold: 0.25, rootMargin: "100000px 0px 0px 0px" },
);

// ---- Wake refresh ------------------------------------------------------------
async function refresh(el) {
  const images = el.querySelectorAll(".dithered");
  if (reduceMotion.matches) {
    el.dataset.state = "settled";
    images.forEach(scan);
    return;
  }
  const flash = ms("--motion-flash");
  const steps = Number(token("--motion-steps")) || 3;
  el.dataset.state = "ghost";
  await wait(flash);
  el.dataset.state = "flash";
  await wait(flash);
  el.dataset.state = "drawn";
  images.forEach(scan); // images in a waking region draw once the region is Drawn
  await wait(ms("--motion-ghost-hold"));
  el.dataset.state = "clearing";
  await wait(steps * flash);
  el.dataset.state = "settled";
}

document.querySelectorAll('[data-refresh="wake"]').forEach(refresh);

document.querySelectorAll(".dithered").forEach((el) => {
  if (el.closest('[data-refresh="wake"]')) return;
  if (reduceMotion.matches) scan(el);
  else scanObserver.observe(el);
});
