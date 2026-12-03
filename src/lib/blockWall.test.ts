import { describe, expect, test } from "bun:test";
import { WALL_DEPTH_STEPS } from "@/constants/blockWall";
import { cellNeighbours, stepWall, tileWall } from "./blockWall";

describe("tileWall", () => {
  test("every cell is covered once, by a four-cell piece or a hole", () => {
    const wall = tileWall(20, 12);
    const seen = new Set<string>();
    for (const p of wall.pieces) {
      expect(p.cells).toHaveLength(4);
      for (const [x, y] of p.cells) seen.add(`${x},${y}`);
    }
    for (const [x, y] of wall.holes) seen.add(`${x},${y}`);
    expect(seen.size).toBe(20 * 12);
    expect(wall.pieces.length * 4 + wall.holes.length).toBe(20 * 12);
  });

  test("holes stay rare", () => {
    const wall = tileWall(40, 28);
    expect(wall.holes.length).toBeLessThan(40 * 28 * 0.1);
  });
});

describe("stepWall", () => {
  test("a piece moves one Step per tick and stays in range", () => {
    const wall = tileWall(10, 8);
    const p = wall.pieces[0];
    p.depth = 0;
    p.target = 3;
    stepWall(wall, () => 0.99);
    expect(p.depth).toBe(1);
    for (let i = 0; i < 50; i++) stepWall(wall);
    for (const q of wall.pieces) {
      expect(q.depth).toBeGreaterThanOrEqual(0);
      expect(q.depth).toBeLessThan(WALL_DEPTH_STEPS);
    }
  });
});

describe("cellNeighbours", () => {
  test("an O piece: each cell sees its two sides and its diagonal", () => {
    // Cells: top-left, top-right, bottom-left, bottom-right.
    const n = cellNeighbours([[0, 0], [1, 0], [0, 1], [1, 1]]);
    // top-left: right, down, down-right
    expect(n[0]).toEqual([1, 0, 0, 1, 0, 0, 1, 0]);
    // bottom-right: left, up, up-left
    expect(n[3]).toEqual([0, 1, 1, 0, 0, 1, 0, 0]);
  });
});
