// /system: every token (and later every atom, molecule and organism) in all
// three Themes side by side. Each spec adds its block here (specs/02).

const THEMES = [
  { id: undefined, name: "Bauhaus Light" },
  { id: "arcade", name: "Arcade" },
  { id: "cartridge", name: "Cartridge" },
] as const;

const SURFACES = [
  { token: "--color-paper", swatch: "bg-paper" },
  { token: "--color-surface", swatch: "bg-surface" },
  { token: "--color-ink", swatch: "bg-ink" },
  { token: "--color-ink-muted", swatch: "bg-ink-muted" },
  { token: "--color-ink-faint", swatch: "bg-ink-faint" },
  { token: "--color-flash", swatch: "bg-flash" },
];

const ROLES = [
  { role: "nav", swatch: "bg-role-nav text-on-role-nav" },
  { role: "accent", swatch: "bg-role-accent text-on-role-accent" },
  { role: "service", swatch: "bg-role-service text-on-role-service" },
  { role: "article", swatch: "bg-role-article text-on-role-article" },
  { role: "alert", swatch: "bg-role-alert text-on-role-alert" },
  { role: "project", swatch: "bg-role-project text-on-role-project" },
  { role: "cta", swatch: "bg-role-cta text-on-role-cta" },
];

const SHAPES = [
  { token: "--color-shape-1", swatch: "bg-shape-1" },
  { token: "--color-shape-2", swatch: "bg-shape-2" },
  { token: "--color-shape-3", swatch: "bg-shape-3" },
  { token: "--color-shape-4", swatch: "bg-shape-4" },
  { token: "--color-shape-5", swatch: "bg-shape-5" },
  { token: "--color-shape-6", swatch: "bg-shape-6" },
  { token: "--color-shape-7", swatch: "bg-shape-7" },
];

const TYPE_SCALE = [
  { token: "--text-display", sample: "type-display", text: "Display" },
  { token: "--text-h2", sample: "type-h2", text: "Heading 2" },
  { token: "--text-h3", sample: "type-h3", text: "Heading 3" },
  { token: "--text-service", sample: "type-service", text: "Service" },
  { token: "--text-body", sample: "type-body", text: "Body text, the default." },
  { token: "--text-small", sample: "type-small", text: "Small text for captions." },
  { token: "--text-label", sample: "type-label", text: "Label" },
];

function BlockTitle({ children }: { children: string }) {
  return <h3 className="type-label text-ink-muted">{children}</h3>;
}

function Swatch({ swatch, token }: { swatch: string; token: string }) {
  return (
    <li className="flex items-center gap-3">
      <span className={`size-10 shrink-0 border border-ink-faint ${swatch}`} />
      <code className="type-small">{token}</code>
    </li>
  );
}

function ThemeColumn({ id, name }: (typeof THEMES)[number]) {
  return (
    <section data-theme={id} className="flex flex-col gap-12 bg-paper bg-grain p-6 text-ink">
      <h2 className="type-h3">
        {name} <code className="type-small text-ink-muted">data-theme={id ?? "none"}</code>
      </h2>

      <div className="flex flex-col gap-3">
        <BlockTitle>Paper, Surface and Ink</BlockTitle>
        <ul className="flex flex-col gap-2">
          {SURFACES.map((s) => (
            <Swatch key={s.token} {...s} />
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <BlockTitle>Roles, with on-role text</BlockTitle>
        <ul className="flex flex-col gap-2">
          {ROLES.map(({ role, swatch }) => (
            <li key={role} className={`flex items-baseline justify-between p-3 ${swatch}`}>
              <span className="type-label">{role}</span>
              <code className="type-small">--color-role-{role}</code>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <BlockTitle>Geometric art shapes</BlockTitle>
        <ul className="flex flex-col gap-2">
          {SHAPES.map((s) => (
            <Swatch key={s.token} {...s} />
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <BlockTitle>Type scale</BlockTitle>
        <ul className="flex flex-col gap-4">
          {TYPE_SCALE.map(({ token, sample, text }) => (
            <li key={token} className="flex flex-col gap-1">
              <code className="type-small text-ink-muted">{token}</code>
              <span className={sample}>{text}</span>
            </li>
          ))}
          <li className="flex flex-col gap-1">
            <code className="type-small text-ink-muted">--font-numeral</code>
            <span className="font-numeral text-3xl">01 02 03 04 05 06</span>
          </li>
          <li className="flex flex-col gap-1">
            <code className="type-small text-ink-muted">--font-accent (Accent word)</code>
            <span className="type-h2">
              Make it <span className="font-accent font-normal italic">marvelous</span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default function System() {
  return (
    <main className="flex flex-col gap-6 py-6">
      <h1 className="type-h2 px-6">System</h1>
      <div className="grid gap-px bg-ink-faint lg:grid-cols-3">
        {THEMES.map((t) => (
          <ThemeColumn key={t.name} {...t} />
        ))}
      </div>
    </main>
  );
}
