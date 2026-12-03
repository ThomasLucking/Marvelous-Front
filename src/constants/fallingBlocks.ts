import type { Cell, PieceKind } from "@/lib/fallingBlocks";

/** Falling blocks board: 12 columns × 9 rows (spec 14). */
export const COLS = 12;
export const ROWS = 9;

/** Piece → --color-shape-N (spec 14). */
export const SHAPE_COLOR: Record<PieceKind, number> = { z: 1, o: 2, j: 3, s: 4, t: 5, l: 6, i: 7 };

/** The seven pieces in their spawn rotation, as [x, y] cells. */
export const SHAPES: Record<PieceKind, Cell[]> = {
  i: [[0, 0], [1, 0], [2, 0], [3, 0]],
  o: [[0, 0], [1, 0], [0, 1], [1, 1]],
  t: [[0, 0], [1, 0], [2, 0], [1, 1]],
  s: [[1, 0], [2, 0], [0, 1], [1, 1]],
  z: [[0, 0], [1, 0], [1, 1], [2, 1]],
  j: [[0, 0], [0, 1], [1, 1], [2, 1]],
  l: [[2, 0], [0, 1], [1, 1], [2, 1]],
};
