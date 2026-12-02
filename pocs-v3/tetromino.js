// pocs-v3 Hero media: blocks fall and stack in stepped motion (ADR 0001:
// one row per tick, no tweens). A greedy autoplayer picks where each piece lands.
// - Ghosting: the cells a piece just left keep a faint outline for one tick.
// - Full row: one Flash frame, then it clears.
// - Stack reaches the top: whole board Flashes, then clears and play restarts.
// - prefers-reduced-motion: one static stack, no loop (re-checked live).
// Colours come from tokens.css, so ?theme= changes them.
// The backing store matches the displayed size × devicePixelRatio, and cell
// edges are rounded to device pixels, so grid lines and bevels stay crisp.

(() => {
  const canvas = document.querySelector("canvas.tetromino-fall");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const COLS = 12;
  const ROWS = 9;
  let dpr = 1;
  // Cell edges in device pixels: rounding the edges (not the cell size) keeps
  // every cell within 1px of the others and the board exactly canvas-wide.
  const X = (x) => Math.round((x * canvas.width) / COLS);
  const Y = (y) => Math.round((y * canvas.height) / ROWS);
  const px = (cssPx) => Math.max(1, Math.round(cssPx * dpr));

  function fit() {
    dpr = window.devicePixelRatio || 1;
    const w = Math.round((canvas.clientWidth || 480) * dpr);
    const h = Math.round((w * ROWS) / COLS);
    if (canvas.width === w && canvas.height === h) return false;
    canvas.width = w;
    canvas.height = h;
    return true;
  }

  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const token = (n) => getComputedStyle(root).getPropertyValue(n).trim();
  const ms = (n) => {
    const v = token(n);
    return v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000;
  };

  const SHAPES = {
    i: [[0, 0], [1, 0], [2, 0], [3, 0]],
    o: [[0, 0], [1, 0], [0, 1], [1, 1]],
    t: [[0, 0], [1, 0], [2, 0], [1, 1]],
    s: [[1, 0], [2, 0], [0, 1], [1, 1]],
    z: [[0, 0], [1, 0], [1, 1], [2, 1]],
    j: [[0, 0], [0, 1], [1, 1], [2, 1]],
    l: [[2, 0], [0, 1], [1, 1], [2, 1]],
  };

  const normalize = (cells) => {
    const mx = Math.min(...cells.map((c) => c[0]));
    const my = Math.min(...cells.map((c) => c[1]));
    return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  };
  const ROT = {};
  for (const [k, cells] of Object.entries(SHAPES)) {
    const seen = new Map();
    let c = cells;
    for (let r = 0; r < 4; r++) {
      c = normalize(c.map(([x, y]) => [-y, x]));
      seen.set(JSON.stringify(c), c);
    }
    ROT[k] = [...seen.values()];
  }

  const emptyBoard = () => Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  let board = emptyBoard();
  let bag = [];
  let piece = null; // { k, cells, x, y }
  let ghost = []; // cells the piece left last tick
  let flashRows = [];
  let flashAll = false;

  const nextKind = () => {
    if (!bag.length) {
      bag = Object.keys(SHAPES);
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    return bag.pop();
  };

  const fits = (cells, x, y) =>
    cells.every(([cx, cy]) => {
      const X = x + cx;
      const Y = y + cy;
      return X >= 0 && X < COLS && Y < ROWS && (Y < 0 || !board[Y][X]);
    });

  // Greedy placement: lowest stack, fewest holes, most lines.
  function plan(k) {
    let best = null;
    for (const cells of ROT[k]) {
      const w = Math.max(...cells.map((c) => c[0])) + 1;
      const h = Math.max(...cells.map((c) => c[1])) + 1;
      for (let x = 0; x <= COLS - w; x++) {
        let y = -h;
        if (!fits(cells, x, y)) continue;
        while (fits(cells, x, y + 1)) y++;
        if (cells.some(([, cy]) => y + cy < 0)) continue;
        const b = board.map((row) => row.slice());
        for (const [cx, cy] of cells) b[y + cy][x + cx] = k;
        const lines = b.filter((row) => row.every(Boolean)).length;
        const kept = b.filter((row) => !row.every(Boolean));
        while (kept.length < ROWS) kept.unshift(Array(COLS).fill(null));
        let agg = 0;
        let holes = 0;
        let bump = 0;
        let prev = null;
        for (let c = 0; c < COLS; c++) {
          let top = kept.findIndex((row) => row[c]);
          const height = top < 0 ? 0 : ROWS - top;
          if (top >= 0) for (let r = top + 1; r < ROWS; r++) if (!kept[r][c]) holes++;
          agg += height;
          if (prev !== null) bump += Math.abs(height - prev);
          prev = height;
        }
        const score = -0.51 * agg + 0.76 * lines - 0.36 * holes - 0.18 * bump + Math.random() * 0.2;
        if (!best || score > best.score) best = { score, cells, x, h };
      }
    }
    return best;
  }

  const lock = () => {
    for (const [cx, cy] of piece.cells) board[piece.y + cy][piece.x + cx] = piece.k;
    piece = null;
    ghost = [];
    flashRows = board.map((row, i) => (row.every(Boolean) ? i : -1)).filter((i) => i >= 0);
  };

  const clearRows = () => {
    board = board.filter((_, i) => !flashRows.includes(i));
    while (board.length < ROWS) board.unshift(Array(COLS).fill(null));
    flashRows = [];
  };

  // ---- drawing -----------------------------------------------------------
  function draw() {
    const c = {
      paper: token("--color-paper"),
      faint: token("--color-ink-faint"),
      flash: token("--color-flash"),
      hi: token("--bevel-light"),
      lo: token("--bevel-dark"),
    };
    const colorOf = (k) => token(`--piece-${k}`);

    ctx.fillStyle = c.paper;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (flashAll) {
      ctx.fillStyle = c.flash;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    // Matrix grid: 1 CSS px lines
    const line = px(1);
    ctx.fillStyle = c.faint;
    for (let x = 1; x < COLS; x++) ctx.fillRect(X(x), 0, line, canvas.height);
    for (let y = 1; y < ROWS; y++) ctx.fillRect(0, Y(y), canvas.width, line);

    // Block: 1 CSS px gap, 2 CSS px bevel (same as --shadow-bevel)
    const gap = px(1);
    const b = px(2);
    const block = (x, y, fill) => {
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

    board.forEach((row, y) => row.forEach((k, x) => k && block(x, y, colorOf(k))));

    // Ghosting: faint outline where the falling piece just was
    const inset = px(3);
    ctx.strokeStyle = c.flash;
    ctx.lineWidth = px(2);
    for (const [x, y] of ghost) {
      if (y < 0) continue;
      ctx.strokeRect(X(x) + inset, Y(y) + inset, X(x + 1) - X(x) - 2 * inset, Y(y + 1) - Y(y) - 2 * inset);
    }

    if (piece) for (const [cx, cy] of piece.cells) block(piece.x + cx, piece.y + cy, colorOf(piece.k));

    ctx.fillStyle = c.flash;
    for (const y of flashRows) ctx.fillRect(0, Y(y), canvas.width, Y(y + 1) - Y(y));
  }

  // ---- loop ----------------------------------------------------------------
  // Returns the wait before the next tick.
  function tick() {
    const fall = ms("--motion-fall");
    const flash = ms("--motion-flash");

    if (flashAll) {
      flashAll = false;
      board = emptyBoard();
      return fall * 2;
    }
    if (flashRows.length) {
      clearRows();
      return fall;
    }
    if (!piece) {
      const k = nextKind();
      const p = plan(k);
      if (!p) {
        flashAll = true; // stack hit the top: Refresh the board
        return flash;
      }
      piece = { k, cells: p.cells, x: p.x, y: -p.h };
      ghost = [];
      return fall;
    }
    ghost = piece.cells.map(([cx, cy]) => [piece.x + cx, piece.y + cy]);
    if (fits(piece.cells, piece.x, piece.y + 1)) {
      piece.y++;
      const now = new Set(piece.cells.map(([cx, cy]) => `${piece.x + cx},${piece.y + cy}`));
      ghost = ghost.filter(([x, y]) => !now.has(`${x},${y}`));
      return fall;
    }
    lock();
    return flashRows.length ? flash * 2 : fall;
  }

  const reset = () => {
    board = emptyBoard();
    piece = null;
    ghost = [];
    flashRows = [];
    flashAll = false;
  };

  // Static stack: place pieces without animating, clear any full rows.
  function staticStack() {
    reset();
    for (let i = 0; i < 14; i++) {
      const k = nextKind();
      const p = plan(k);
      if (!p) break;
      let y = -p.h;
      while (fits(p.cells, p.x, y + 1)) y++;
      piece = { k, cells: p.cells, x: p.x, y };
      lock();
      clearRows();
    }
  }

  let visible = false;
  let timer = 0;
  const run = () => {
    clearTimeout(timer);
    if (reduceMotion.matches || !visible || document.hidden) return;
    const wait = tick();
    draw();
    timer = setTimeout(run, wait);
  };

  // Preference can change while the page is open: stop on reduce, resume on no-preference.
  reduceMotion.addEventListener("change", () => {
    clearTimeout(timer);
    if (reduceMotion.matches) staticStack();
    else reset();
    draw();
    run();
  });

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run();
  }).observe(canvas);
  document.addEventListener("visibilitychange", run);
  new ResizeObserver(() => fit() && draw()).observe(canvas);

  fit();
  if (reduceMotion.matches) staticStack();
  draw();
})();
