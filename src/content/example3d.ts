import type { Link } from "./types";
import { header } from "./site";

/** Copy for the /example_3d page. */
export const example3d = {
  title: "Block wall",
  lede: "The seven Falling blocks pieces as a wall of Clay. Pieces drift in and out in colour. Click one to pop it out.",
  back: { label: "Front page", href: "./" } satisfies Link,
  picture: { label: "A wall of pale blocks; pieces gliding in and out light up in colour" },
  themeLabel: header.themeLabel,
  themes: header.themes,
};
