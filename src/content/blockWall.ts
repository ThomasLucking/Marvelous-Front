import type { Accented } from "./types";

/** Block wall section copy (specs/3d/01-block-wall.md). */
export const blockWallHeading = {
  id: "build",
  title: { before: "Built block by ", accent: "block", after: "" } satisfies Accented,
};

export const blockWallPicture = {
  label: "A wall of paper-coloured blocks; pieces gliding in and out light up in colour, and a clicked piece pops out",
};
