import type { Accented, Link, Shape } from "./types";

/** Projects section copy + Geometric art at 4:3 (pocs/v3/index.html, #projects). */

export const projectsHeading = {
  id: "projects",
  title: { before: "Selected ", accent: "work", after: "" } satisfies Accented,
  link: { label: "All projects", href: "#" } satisfies Link,
};

export const projectCta = "See the project";

/** Card meta line: "client · year". */
export const projectMeta = (p: Project) => `${p.client} · ${p.year}`;

export type Project = {
  client: string;
  year: number;
  title: string;
  tags: string[];
  href: string;
  art: Shape[];
};

export const projects: Project[] = [
  {
    client: "Ostra Health",
    year: 2026,
    title: "A booking app patients finish in under a minute",
    tags: ["Mobile", "UX"],
    href: "#",
    art: [
      { kind: "circle", x: 6, y: 14, w: 44, color: 2 },
      { kind: "rect", x: 54, y: 10, w: 26, h: 80, color: 3 },
      { kind: "circle", x: 60, y: 72, w: 10, color: 1 },
      { kind: "rect", x: 34, y: 66, w: 14, color: 4 },
    ],
  },
  {
    client: "Pale Fjord Travel",
    year: 2026,
    title: "A travel site that sells the quiet season",
    tags: ["Web", "Brand"],
    href: "#",
    art: [
      { kind: "half", x: 44, y: 14, w: 40, h: 27, color: 6 },
      { kind: "triangle", x: -6, y: 28, w: 62, h: 72, color: 3 },
      { kind: "triangle", x: 36, y: 41, w: 72, h: 59, color: 7 },
    ],
  },
  {
    client: "Halden Architects",
    year: 2025,
    title: "Portfolio for a studio that builds in timber",
    tags: ["Web", "CMS"],
    href: "#",
    art: [
      { kind: "triangle", x: 18, y: 6, w: 64, h: 30, color: 1 },
      { kind: "rect", x: 22, y: 38, w: 56, h: 14, color: 6 },
      { kind: "rect", x: 22, y: 56, w: 56, h: 14, color: 4 },
      { kind: "rect", x: 22, y: 74, w: 56, h: 14, color: 2 },
    ],
  },
  {
    client: "Mondo Type Foundry",
    year: 2025,
    title: "A type shop with live specimen testing",
    tags: ["E-commerce"],
    href: "#",
    art: [
      { kind: "quarter", x: 10, y: 22, w: 40, color: 5 },
      { kind: "quarter", x: 50, y: 22, w: 40, color: 1 },
      { kind: "circle", x: 42, y: 12, w: 16, color: 2 },
    ],
  },
  {
    client: "Verso Audio",
    year: 2025,
    title: "Launch site for a turntable made to be repaired",
    tags: ["Web", "Launch"],
    href: "#",
    art: [
      { kind: "rect", x: 8, y: 8, w: 84, h: 84, color: 4 },
      { kind: "ring", x: 22, y: 12, w: 56, color: 2 },
      { kind: "circle", x: 44, y: 42, w: 12, color: 1 },
      { kind: "rect", x: 78, y: 16, w: 4, h: 56, rot: 14, color: 3 },
    ],
  },
  {
    client: "Kilnworks Energy",
    year: 2024,
    title: "An energy dashboard the board actually reads",
    tags: ["Data", "UI"],
    href: "#",
    art: [
      { kind: "rect", x: 8, y: 56, w: 12, h: 36, color: 7 },
      { kind: "rect", x: 26, y: 32, w: 12, h: 60, color: 3 },
      { kind: "rect", x: 44, y: 46, w: 12, h: 46, color: 5 },
      { kind: "rect", x: 62, y: 16, w: 12, h: 76, color: 6 },
      { kind: "circle", x: 78, y: 8, w: 14, color: 2 },
    ],
  },
];
