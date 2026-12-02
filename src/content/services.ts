import type { Accented } from "./types";

/** Services section copy (pocs/v3/index.html, #services). */

export const servicesHeading = {
  id: "services",
  title: { before: "Our ", accent: "services", after: "" } satisfies Accented,
  label: "Six disciplines, one team",
};

export const deliverablesLabel = "What you get";

export type Service = {
  num: string;
  title: string;
  lead: string;
  body: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    num: "01",
    title: "Strategy",
    lead: "Workshops, audits and roadmaps that turn a vague brief into a plan.",
    body: "We start with two days in a room with your team: what the product is for, who uses it, and what success looks like in numbers. You leave with a roadmap the whole company can read on one page.",
    deliverables: ["Discovery workshop", "Analytics & UX audit", "12-month product roadmap"],
  },
  {
    num: "02",
    title: "UX & UI design",
    lead: "Research, wireframes and interfaces, tested with real people.",
    body: "We interview your users, sketch the flows that matter, and test clickable prototypes before anyone writes code. The interface ships with a component library your developers can reuse.",
    deliverables: ["User interviews & testing", "Wireframes & prototypes", "Design system in Figma"],
  },
  {
    num: "03",
    title: "Web development",
    lead: "Fast, accessible websites and web apps on a stack you can maintain.",
    body: "Sites that load in under a second, pass WCAG 2.2 AA, and run on tools your own team can pick up. We hand over the code, the docs and the keys.",
    deliverables: ["Marketing sites & CMS", "Web apps & dashboards", "Accessibility audit (WCAG 2.2)"],
  },
  {
    num: "04",
    title: "Mobile apps",
    lead: "iOS and Android apps from one codebase, published and supported.",
    body: "One codebase, two stores. We handle store listings, review rejections and the first year of OS updates, so the app keeps working after launch day.",
    deliverables: ["iOS & Android build", "Store publishing", "Push & offline support"],
  },
  {
    num: "05",
    title: "E-commerce",
    lead: "Online shops that load quickly and check out cleanly.",
    body: "Shops built around the checkout: fewer steps, clear delivery costs, and payment methods your customers already use. Connected to your stock and accounting from day one.",
    deliverables: ["Shop setup & migration", "Checkout optimisation", "Stock & ERP integration"],
  },
  {
    num: "06",
    title: "Care & hosting",
    lead: "Updates, monitoring and Swiss hosting, with a person on the phone.",
    body: "We host in Switzerland, patch security updates within 48 hours, and watch uptime around the clock. When something breaks, you call a person who knows your site.",
    deliverables: ["Swiss hosting & backups", "Security updates in 48h", "Uptime monitoring"],
  },
];
