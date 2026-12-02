import type { Accented, Link, Shape } from "./types";

/** Articles section copy + Geometric art at 8:5 (pocs/v3/index.html, #articles). */

export const articlesHeading = {
  id: "articles",
  title: {
    before: "From the ",
    accent: "journal",
    after: "",
  } satisfies Accented,
  link: { label: "All articles", href: "#" } satisfies Link,
};

export type Article = {
  category: string;
  title: string;
  author: string;
  readMinutes: number;
  href: string;
  art: Shape[];
};

/** Card meta line: "author · read time". */
export const articleMeta = (a: Article) => `${a.author} · ${a.readMinutes} min read`;

export const articles: Article[] = [
  {
    category: "Design",
    title: "Why slow pages lose more than speed",
    author: "Léa Martin",
    readMinutes: 5,
    href: "#",
    art: [
      { kind: "circle", x: 10, y: 10, w: 40, color: 7 },
      { kind: "rect", x: 29, y: 22, w: 2, h: 32, color: 1 },
      { kind: "triangle", x: 58, y: 14, w: 32, h: 72, rot: 180, color: 6 },
    ],
  },
  {
    category: "Team",
    title: "Our first year as a four-day-week studio",
    author: "Noah Keller",
    readMinutes: 7,
    href: "#",
    art: [
      { kind: "rect", x: 8, y: 30, w: 18, color: 4 },
      { kind: "rect", x: 30, y: 30, w: 18, color: 3 },
      { kind: "rect", x: 52, y: 30, w: 18, color: 5 },
      { kind: "rect", x: 74, y: 30, w: 18, color: 2 },
      { kind: "circle", x: 78, y: 36, w: 10, color: 1 },
    ],
  },
  {
    category: "Accessibility",
    title: "WCAG 2.2 in plain words, for clients",
    author: "Sara Rossi",
    readMinutes: 9,
    href: "#",
    art: [
      { kind: "circle", x: 6, y: 20, w: 28, color: 1 },
      { kind: "rect", x: 38, y: 20, w: 26, color: 2 },
      { kind: "triangle", x: 68, y: 16, w: 28, h: 64, color: 3 },
    ],
  },
  {
    category: "E-commerce",
    title: "Five checkout fixes that pay for themselves",
    author: "Léa Martin",
    readMinutes: 4,
    href: "#",
    art: [
      { kind: "diamond", x: 4, y: 56, w: 18, color: 7 },
      { kind: "diamond", x: 22, y: 45, w: 18, color: 4 },
      { kind: "diamond", x: 40, y: 34, w: 18, color: 2 },
      { kind: "diamond", x: 58, y: 23, w: 18, color: 6 },
      { kind: "diamond", x: 76, y: 12, w: 18, color: 1 },
    ],
  },
];
