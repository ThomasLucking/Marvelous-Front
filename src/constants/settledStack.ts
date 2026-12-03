import { SHAPES } from "@/constants/fallingBlocks";
import { ROTATIONS, type Cell, type PieceKind } from "@/lib/fallingBlocks";

/** Settled stack (CTA banner): a still pile of Falling blocks pieces, in cells. */
export const STACK_COLS = 7;
export const STACK_ROWS = 5;

/** Each piece: its kind, its cells (a Falling blocks rotation) and where its top-left sits. */
export const STACK_PIECES: { k: PieceKind; cells: Cell[]; x: number; y: number }[] = [
  { k: "z", cells: SHAPES.z, x: 2, y: 0 },
  { k: "t", cells: ROTATIONS.t[1], x: 0, y: 2 },
  { k: "l", cells: ROTATIONS.l[2], x: 5, y: 2 },
  { k: "o", cells: SHAPES.o, x: 4, y: 3 },
  { k: "i", cells: SHAPES.i, x: 0, y: 4 },
];
