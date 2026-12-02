/**
 * Falling blocks game logic (spec 14), ported from pocs/v3/tetromino.js.
 * No DOM: the FallingBlocks atom draws it, the tests drive it.
 *
 * A 12 × 9 board. Pieces come from a shuffled bag of all seven; a greedy
 * autoplayer picks where each lands. One tick = one row down.
 */

export const COLS = 12;
export const ROWS = 9;

export type PieceKind = "i" | "o" | "t" | "s" | "z" | "j" | "l";
type Cell = [x: number, y: number];
export type Board = (PieceKind | null)[][];

/** Piece → --color-shape-N (spec 14). */
export const SHAPE_COLOR: Record<PieceKind, number> = { z: 1, o: 2, j: 3, s: 4, t: 5, l: 6, i: 7 };

const SHAPES: Record<PieceKind, Cell[]> = {
  i: [[0, 0], [1, 0], [2, 0], [3, 0]],
  o: [[0, 0], [1, 0], [0, 1], [1, 1]],
  t: [[0, 0], [1, 0], [2, 0], [1, 1]],
  s: [[1, 0], [2, 0], [0, 1], [1, 1]],
  z: [[0, 0], [1, 0], [1, 1], [2, 1]],
  j: [[0, 0], [0, 1], [1, 1], [2, 1]],
  l: [[2, 0], [0, 1], [1, 1], [2, 1]],
};
const KINDS = Object.keys(SHAPES) as PieceKind[];

const normalize = (cells: Cell[]): Cell[] => {
  const mx = Math.min(...cells.map((c) => c[0]));
  const my = Math.min(...cells.map((c) => c[1]));
  return cells
    .map(([x, y]): Cell => [x - mx, y - my])
    .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
};

/** Every distinct rotation of each piece. */
const ROTATIONS = Object.fromEntries(
  KINDS.map((k) => {
    const seen = new Map<string, Cell[]>();
    let c = SHAPES[k];
    for (let r = 0; r < 4; r++) {
      c = normalize(c.map(([x, y]): Cell => [-y, x]));
      seen.set(JSON.stringify(c), c);
    }
    return [k, [...seen.values()]];
  }),
) as Record<PieceKind, Cell[][]>;

export const emptyBoard = (): Board =>
  Array.from({ length: ROWS }, () => Array<PieceKind | null>(COLS).fill(null));

const isFull = (row: (PieceKind | null)[]) => row.every(Boolean);

export type Piece = { k: PieceKind; cells: Cell[]; x: number; y: number };

/** Durations in ms, read from the motion tokens by the caller. */
export type Timing = { fall: number; flash: number };

export function createGame(random: () => number = Math.random) {
  const game = {
    board: emptyBoard(),
    piece: null as Piece | null,
    /** Cells the piece left last tick: drawn with a faint outline (Ghosting). */
    ghost: [] as Cell[],
    /** Full rows showing their one Flash frame. */
    flashRows: [] as number[],
    /** The whole board Flashes before a restart. */
    flashAll: false,
    tick,
    reset,
    staticStack,
  };
  let bag: PieceKind[] = [];

  function nextKind() {
    if (!bag.length) {
      bag = [...KINDS];
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    return bag.pop()!;
  }

  const fits = (cells: Cell[], x: number, y: number) =>
    cells.every(([cx, cy]) => {
      const bx = x + cx;
      const by = y + cy;
      return bx >= 0 && bx < COLS && by < ROWS && (by < 0 || !game.board[by][bx]);
    });

  /** Greedy placement: lowest stack, most lines, fewest holes, flattest top. */
  function plan(k: PieceKind) {
    let best: { score: number; cells: Cell[]; x: number; h: number } | null = null;
    for (const cells of ROTATIONS[k]) {
      const w = Math.max(...cells.map((c) => c[0])) + 1;
      const h = Math.max(...cells.map((c) => c[1])) + 1;
      for (let x = 0; x <= COLS - w; x++) {
        let y = -h;
        if (!fits(cells, x, y)) continue;
        while (fits(cells, x, y + 1)) y++;
        if (cells.some(([, cy]) => y + cy < 0)) continue;
        const b = game.board.map((row) => row.slice());
        for (const [cx, cy] of cells) b[y + cy][x + cx] = k;
        const lines = b.filter(isFull).length;
        const kept = b.filter((row) => !isFull(row));
        while (kept.length < ROWS) kept.unshift(Array(COLS).fill(null));
        let agg = 0;
        let holes = 0;
        let bump = 0;
        let prev: number | null = null;
        for (let c = 0; c < COLS; c++) {
          const top = kept.findIndex((row) => row[c]);
          const height = top < 0 ? 0 : ROWS - top;
          if (top >= 0) for (let r = top + 1; r < ROWS; r++) if (!kept[r][c]) holes++;
          agg += height;
          if (prev !== null) bump += Math.abs(height - prev);
          prev = height;
        }
        const score = -0.51 * agg + 0.76 * lines - 0.36 * holes - 0.18 * bump + random() * 0.2;
        if (!best || score > best.score) best = { score, cells, x, h };
      }
    }
    return best;
  }

  function lock() {
    const p = game.piece!;
    for (const [cx, cy] of p.cells) game.board[p.y + cy][p.x + cx] = p.k;
    game.piece = null;
    game.ghost = [];
    game.flashRows = game.board.flatMap((row, i) => (isFull(row) ? [i] : []));
  }

  function clearRows() {
    game.board = game.board.filter((_, i) => !game.flashRows.includes(i));
    while (game.board.length < ROWS) game.board.unshift(Array(COLS).fill(null));
    game.flashRows = [];
  }

  /** One step of play. Returns the wait (ms) before the next tick. */
  function tick({ fall, flash }: Timing) {
    if (game.flashAll) {
      game.flashAll = false;
      game.board = emptyBoard();
      return fall * 2;
    }
    if (game.flashRows.length) {
      clearRows();
      return fall;
    }
    if (!game.piece) {
      const k = nextKind();
      const p = plan(k);
      if (!p) {
        game.flashAll = true; // stack hit the top: Flash the board, then restart
        return flash;
      }
      game.piece = { k, cells: p.cells, x: p.x, y: -p.h };
      game.ghost = [];
      return fall;
    }
    const p = game.piece;
    const was: Cell[] = p.cells.map(([cx, cy]) => [p.x + cx, p.y + cy]);
    if (fits(p.cells, p.x, p.y + 1)) {
      p.y++;
      const now = new Set(p.cells.map(([cx, cy]) => `${p.x + cx},${p.y + cy}`));
      game.ghost = was.filter(([x, y]) => !now.has(`${x},${y}`));
      return fall;
    }
    lock();
    return game.flashRows.length ? flash * 2 : fall;
  }

  function reset() {
    game.board = emptyBoard();
    game.piece = null;
    game.ghost = [];
    game.flashRows = [];
    game.flashAll = false;
  }

  /** The reduced-motion picture: pieces placed without falling, full rows cleared. */
  function staticStack(pieces = 14) {
    reset();
    for (let i = 0; i < pieces; i++) {
      const k = nextKind();
      const p = plan(k);
      if (!p) break;
      let y = -p.h;
      while (fits(p.cells, p.x, y + 1)) y++;
      game.piece = { k, cells: p.cells, x: p.x, y };
      lock();
      clearRows();
    }
  }

  return game;
}

export type Game = ReturnType<typeof createGame>;
