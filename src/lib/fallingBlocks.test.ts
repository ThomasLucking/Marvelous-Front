import { describe, expect, test } from "bun:test";
import { COLS, ROWS } from "@/constants/fallingBlocks";
import { createGame, emptyBoard } from "./fallingBlocks";

const timing = { fall: 200, flash: 120 };
const filled = (board: ReturnType<typeof emptyBoard>) => board.flat().filter(Boolean).length;

describe("line clear", () => {
  test("a full row Flashes for one tick, then clears and the stack drops", () => {
    const game = createGame(() => 0.5);
    // Bottom row full except the first four cells; one block on the row above.
    game.board[ROWS - 1] = Array.from({ length: COLS }, (_, x) => (x < 4 ? null : "o"));
    game.board[ROWS - 2][6] = "t";
    // A flat I piece resting in the gap: the next tick locks it.
    game.piece = { k: "i", cells: [[0, 0], [1, 0], [2, 0], [3, 0]], x: 0, y: ROWS - 1 };

    const wait = game.tick(timing);
    expect(game.flashRows).toEqual([ROWS - 1]);
    expect(wait).toBe(timing.flash * 2);

    game.tick(timing);
    expect(game.flashRows).toEqual([]);
    expect(game.board[ROWS - 1][6]).toBe("t");
    expect(filled(game.board)).toBe(1);
  });
});

describe("game over", () => {
  test("a board with no room Flashes whole, then restarts empty", () => {
    const game = createGame(() => 0.5);
    game.board = emptyBoard().map((row, y) => row.map((_, x) => (y === 0 && x === 0 ? null : "z")));

    const wait = game.tick(timing);
    expect(game.flashAll).toBe(true);
    expect(wait).toBe(timing.flash);

    game.tick(timing);
    expect(game.flashAll).toBe(false);
    expect(filled(game.board)).toBe(0);
  });
});

describe("play", () => {
  test("a spawned piece falls one row per tick and leaves a Ghost", () => {
    const game = createGame(() => 0.5);
    game.tick(timing);
    const piece = game.piece!;
    const y = piece.y;
    game.tick(timing);
    expect(game.piece!.y).toBe(y + 1);
    expect(game.ghost.length).toBeGreaterThan(0);
  });

  test("the static stack never leaves a full row", () => {
    const game = createGame();
    game.staticStack();
    expect(game.board.some((row) => row.every(Boolean))).toBe(false);
    expect(filled(game.board)).toBeGreaterThan(0);
  });
});
