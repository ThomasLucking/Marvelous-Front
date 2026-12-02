import type { ThemeId } from "@/hooks/useTheme";
import type { Accented, Link } from "./types";

/** Copy for Header, Hero, CTA banner, Footer (pocs/v3/index.html). */

export const skipLink: Link = { label: "Skip to content", href: "#main" };

export const header = {
  brand: { name: "Margin", accent: "." },
  navLabel: "Main",
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#projects" },
    { label: "Journal", href: "#articles" },
    { label: "Contact", href: "#contact" },
  ] satisfies Link[],
  themeLabel: "Theme",
  themes: [
    { id: undefined, label: "Light" },
    { id: "arcade", label: "Arcade" },
    { id: "cartridge", label: "Cartridge" },
  ] satisfies { id: ThemeId; label: string }[],
  languageLabel: "Language",
  languages: [
    { code: "fr", label: "FR", href: "#", current: false },
    { code: "en", label: "EN", href: "#", current: true },
  ],
};

export const hero = {
  label: "Digital agency · Lausanne",
  title: { before: "Digital products, built to ", accent: "last", after: "." } satisfies Accented,
  lede:
    "We design and build websites, apps and online shops for brands that would rather be read than shouted at. Strategy, design and code, under one roof.",
  primary: { label: "Start a project", href: "#contact" } satisfies Link,
  secondary: { label: "See our work", href: "#projects" } satisfies Link,
  picture: {
    label: "Coloured blocks falling and stacking, one row at a time",
    caption: "Fig. 1: falling blocks, stepped",
  },
};

export const cta = {
  title: { before: "Let's begin your ", accent: "digital", after: " journey" } satisfies Accented,
  text: "Tell us what you want to build. We reply within one working day.",
  link: { label: "hello@margin.example", href: "mailto:hello@margin.example" } satisfies Link,
};

export const footer = {
  studio: { label: "Studio", lines: ["Rue de l'Encre 12", "1003 Lausanne"] },
  columns: [
    {
      label: "Contact",
      links: [
        { label: "hello@margin.example", href: "mailto:hello@margin.example" },
        { label: "+41 21 000 00 00", href: "tel:+41210000000" },
      ],
    },
    {
      label: "Legal",
      links: [
        { label: "Privacy", href: "#" },
        { label: "Imprint", href: "#" },
      ],
    },
    {
      label: "Follow",
      links: [
        { label: "LinkedIn", href: "#" },
        { label: "Instagram", href: "#" },
        { label: "Behance", href: "#" },
      ],
    },
  ] satisfies { label: string; links: Link[] }[],
  legal: "© 2026 Margin. A proof of concept: brand, clients and work are invented.",
};
