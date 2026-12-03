/**
 * Block wall logic (/example_3d). No DOM, no three.js: the BlockWall3d atom
 * draws it, the tests drive it.
 *
 * tileWall packs the seven Falling blocks pieces into a cols × rows grid.
 * Cells no piece fits are left as holes. Each piece then sits at its own
 * depth and steps in or out one Step per tick.
 */

import { WALL_DEPTH_STEPS, WALL_MOVE_SHARE } from "@/constants/blockWall";
import { SHAPES } from "@/constants/fallingBlocks";
import { ROTATIONS, type Cell, type PieceKind } from "./fallingBlocks";

export type WallPiece = {
  k: PieceKind;
  /** Absolute cells on the wall. */
  cells: Cell[];
  /** Steps back from the front: 0 = front. */
  depth: number;
  /** The depth this piece is stepping towards. */
  target: number;
};

export type Wall = { cols: number; rows: number; pieces: WallPiece[]; holes: Cell[] };

const shuffle = <T>(list: T[], random: () => number) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function tileWall(cols: number, rows: number, random: () => number = Math.random): Wall {
  const kinds = Object.keys(SHAPES) as PieceKind[];
  const grid: (PieceKind | null)[][] = Array.from({ length: rows }, () => Array(cols).fill(null));
  const pieces: WallPiece[] = [];
  const holes: Cell[] = [];
  const free = (x: number, y: number) => x >= 0 && x < cols && y >= 0 && y < rows && !grid[y][x];
  const touchesSame = (k: PieceKind, cells: Cell[]) =>
    cells.some(([x, y]) =>
      [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => grid[y + dy]?.[x + dx] === k),
    );

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (grid[y][x]) continue;
      // Rotations are sorted by row then column, so their first cell is the
      // top-left one: put it on the first free cell in reading order.
      const fits: { k: PieceKind; cells: Cell[] }[] = [];
      for (const k of shuffle(kinds, random)) {
        for (const rot of shuffle(ROTATIONS[k], random)) {
          const [ax, ay] = rot[0];
          const cells = rot.map(([cx, cy]): Cell => [x + cx - ax, y + cy - ay]);
          if (cells.every(([cx, cy]) => free(cx, cy))) fits.push({ k, cells });
        }
      }
      // Prefer a piece that does not touch one of its own colour.
      const pick = fits.find((f) => !touchesSame(f.k, f.cells)) ?? fits[0];
      if (!pick) {
        holes.push([x, y]);
        continue;
      }
      for (const [cx, cy] of pick.cells) grid[cy][cx] = pick.k;
      const depth = Math.floor(random() * WALL_DEPTH_STEPS);
      pieces.push({ ...pick, depth, target: depth });
    }
  }
  return { cols, rows, pieces, holes };
}

/** One tick: a few pieces get a new depth, every moving piece steps once. */
export function stepWall(wall: Wall, random: () => number = Math.random) {
  for (const p of wall.pieces) {
    if (p.depth === p.target && random() < WALL_MOVE_SHARE) {
      p.target = Math.floor(random() * WALL_DEPTH_STEPS);
    }
    if (p.depth !== p.target) p.depth += Math.sign(p.target - p.depth);
  }
}

/**
 * For each cell of a piece, which of its 8 neighbours are in the same piece:
 * [right, left, up, down, up-right, up-left, down-right, down-left], 1 or 0.
 * Up is y - 1 (rows count down). The outline uses it to draw the piece's
 * outer edges and inner creases, not the lines between its own cells.
 */
export function cellNeighbours(cells: Cell[]): number[][] {
  const has = new Set(cells.map(([x, y]) => `${x},${y}`));
  const at = (x: number, y: number) => (has.has(`${x},${y}`) ? 1 : 0);
  return cells.map(([x, y]) => [
    at(x + 1, y),
    at(x - 1, y),
    at(x, y - 1),
    at(x, y + 1),
    at(x + 1, y - 1),
    at(x - 1, y - 1),
    at(x + 1, y + 1),
    at(x - 1, y + 1),
  ]);
}
