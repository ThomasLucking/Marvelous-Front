import { useEffect, useRef } from "react";
import { COLS, ROWS, SHAPE_COLOR, createGame, type Game } from "@/lib/fallingBlocks";

const REDUCE = "(prefers-reduced-motion: reduce)";

/**
 * The Hero picture: Piece-coloured blocks drop one row per --motion-fall tick
 * and stack (game logic in lib/fallingBlocks). Stepped, never tweened (ADR 0001).
 * - Colours: semantic tokens read from the canvas at draw time, so a Theme
 *   switch recolours it on the next tick.
 * - Runs only while on screen and the tab is visible.
 * - Reduced motion: one static stack, no loop; reacts live to the setting.
 */
export function FallingBlocks({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const game = createGame();
    const reduce = matchMedia(REDUCE);
    const token = (name: string) => getComputedStyle(canvas).getPropertyValue(name).trim();
    const ms = (name: string) => {
      const v = token(name);
      return v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000;
    };

    let dpr = 1;
    // Backing store = displayed size × devicePixelRatio. Rounding cell edges
    // (not cell sizes) keeps grid lines and Bevels on device pixels.
    const fit = () => {
      dpr = window.devicePixelRatio || 1;
      const w = Math.round((canvas.clientWidth || 480) * dpr);
      const h = Math.round((w * ROWS) / COLS);
      if (canvas.width === w && canvas.height === h) return false;
      canvas.width = w;
      canvas.height = h;
      return true;
    };

    const draw = () => draw2d(ctx, canvas, game, token, dpr);

    let visible = false;
    let timer = 0;
    const run = () => {
      clearTimeout(timer);
      if (reduce.matches || !visible || document.hidden) return;
      const wait = game.tick({ fall: ms("--motion-fall"), flash: ms("--motion-flash") });
      draw();
      timer = window.setTimeout(run, wait);
    };

    // The setting can change while the page is open: stop on reduce, resume otherwise.
    const onReduceChange = () => {
      clearTimeout(timer);
      if (reduce.matches) game.staticStack();
      else game.reset();
      draw();
      run();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    const ro = new ResizeObserver(() => fit() && draw());

    reduce.addEventListener("change", onReduceChange);
    document.addEventListener("visibilitychange", run);
    io.observe(canvas);
    ro.observe(canvas);
    fit();
    if (reduce.matches) game.staticStack();
    draw();

    return () => {
      clearTimeout(timer);
      reduce.removeEventListener("change", onReduceChange);
      document.removeEventListener("visibilitychange", run);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="falling-blocks"
      width={480}
      height={360}
      role="img"
      aria-label={label}
    />
  );
}

function draw2d(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  game: Game,
  token: (name: string) => string,
  dpr: number,
) {
  const X = (x: number) => Math.round((x * canvas.width) / COLS);
  const Y = (y: number) => Math.round((y * canvas.height) / ROWS);
  const px = (cssPx: number) => Math.max(1, Math.round(cssPx * dpr));
  const c = {
    paper: token("--color-paper"),
    faint: token("--color-ink-faint"),
    flash: token("--color-flash"),
    hi: token("--color-bevel-light"),
    lo: token("--color-bevel-dark"),
  };
  const colorOf = (k: keyof typeof SHAPE_COLOR) => token(`--color-shape-${SHAPE_COLOR[k]}`);

  ctx.fillStyle = c.paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (game.flashAll) {
    ctx.fillStyle = c.flash;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return;
  }

  // Grid: 1 CSS px lines
  const line = px(1);
  ctx.fillStyle = c.faint;
  for (let x = 1; x < COLS; x++) ctx.fillRect(X(x), 0, line, canvas.height);
  for (let y = 1; y < ROWS; y++) ctx.fillRect(0, Y(y), canvas.width, line);

  // Block: 1 CSS px gap, 2 CSS px Bevel (same as --shadow-bevel)
  const gap = px(1);
  const b = px(2);
  const block = (x: number, y: number, fill: string) => {
    if (y < 0) return;
    const l = X(x) + gap;
    const t = Y(y) + gap;
    const w = X(x + 1) - X(x) - 2 * gap;
    const h = Y(y + 1) - Y(y) - 2 * gap;
    ctx.fillStyle = fill;
    ctx.fillRect(l, t, w, h);
    ctx.fillStyle = c.hi;
    ctx.fillRect(l, t, w, b);
    ctx.fillRect(l, t + b, b, h - b);
    ctx.fillStyle = c.lo;
    ctx.fillRect(l + b, t + h - b, w - b, b);
    ctx.fillRect(l + w - b, t + b, b, h - 2 * b);
  };

  game.board.forEach((row, y) => row.forEach((k, x) => k && block(x, y, colorOf(k))));

  // Ghosting: a faint outline where the falling piece just was
  const inset = px(3);
  ctx.strokeStyle = c.flash;
  ctx.lineWidth = px(2);
  for (const [x, y] of game.ghost) {
    if (y < 0) continue;
    ctx.strokeRect(X(x) + inset, Y(y) + inset, X(x + 1) - X(x) - 2 * inset, Y(y + 1) - Y(y) - 2 * inset);
  }

  const p = game.piece;
  if (p) for (const [cx, cy] of p.cells) block(p.x + cx, p.y + cy, colorOf(p.k));

  ctx.fillStyle = c.flash;
  for (const y of game.flashRows) ctx.fillRect(0, Y(y), canvas.width, Y(y + 1) - Y(y));
}
