// basically a token is a value within tokens.css and swatch is said element being applied to it.

export const THEMES = [
  { id: undefined, name: "Bauhaus Light" },
  { id: "arcade", name: "Arcade" },
  { id: "cartridge", name: "Cartridge" },
] as const;

/** localStorage key for the saved Theme. index.html reads the same key before first paint. */
export const THEME_STORAGE_KEY = "theme";

export const SURFACES = [
  { token: "--color-paper", swatch: "bg-paper" },
  { token: "--color-surface", swatch: "bg-surface" },
  { token: "--color-ink", swatch: "bg-ink" },
  { token: "--color-ink-muted", swatch: "bg-ink-muted" },
  { token: "--color-ink-faint", swatch: "bg-ink-faint" },
  { token: "--color-flash", swatch: "bg-flash" },
];

export const ROLES = [
  { role: "nav", swatch: "bg-role-nav text-on-role-nav" },
  { role: "accent", swatch: "bg-role-accent text-on-role-accent" },
  { role: "service", swatch: "bg-role-service text-on-role-service" },
  { role: "article", swatch: "bg-role-article text-on-role-article" },
  { role: "alert", swatch: "bg-role-alert text-on-role-alert" },
  { role: "project", swatch: "bg-role-project text-on-role-project" },
  { role: "cta", swatch: "bg-role-cta text-on-role-cta" },
];

export const SHAPES = [
  { token: "--color-shape-1", swatch: "bg-shape-1" },
  { token: "--color-shape-2", swatch: "bg-shape-2" },
  { token: "--color-shape-3", swatch: "bg-shape-3" },
  { token: "--color-shape-4", swatch: "bg-shape-4" },
  { token: "--color-shape-5", swatch: "bg-shape-5" },
  { token: "--color-shape-6", swatch: "bg-shape-6" },
  { token: "--color-shape-7", swatch: "bg-shape-7" },
];

export const TYPE_SCALE = [
  { token: "--text-display", sample: "type-display", text: "Display" },
  { token: "--text-h2", sample: "type-h2", text: "Heading 2" },
  { token: "--text-h3", sample: "type-h3", text: "Heading 3" },
  { token: "--text-service", sample: "type-service", text: "Service" },
  { token: "--text-body", sample: "type-body", text: "Body text, the default." },
  { token: "--text-small", sample: "type-small", text: "Small text for captions." },
  { token: "--text-label", sample: "type-label", text: "Label" },
];