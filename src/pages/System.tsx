import {
  ROLES,
  SHAPES,
  SURFACES,
  THEMES,
  TYPE_SCALE,
} from "@/constants/themes";
import { SystemAtoms } from "./SystemAtoms";
import { SystemMolecules } from "./SystemMolecules";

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
    <section
      data-theme={id ?? "none"}
      className="flex flex-col gap-12 bg-paper bg-grain p-6 text-ink"
    >
      <h2 className="type-h3">
        {name}{" "}
        <code className="type-small text-ink-muted">
          data-theme={id ?? "none"}
        </code>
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
            <li
              key={role}
              className={`flex items-baseline justify-between p-3 ${swatch}`}
            >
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
            <code className="type-small text-ink-muted">--font-numeral (numbers, Accent word)</code>
            <span className="font-numeral text-3xl">01 02 03 04 05 06</span>
          </li>
          <li className="flex flex-col gap-1">
            <code className="type-small text-ink-muted">
              --font-accent (brand mark)
            </code>
            <span className="type-h2">
              Make it{" "}
              <span className="font-accent font-normal italic">marvelous</span>
            </span>
          </li>
        </ul>
      </div>

      <h2 className="type-h3 border-t border-ink-faint pt-6">Atoms</h2>
      <SystemAtoms />

      <h2 className="type-h3 border-t border-ink-faint pt-6">Molecules</h2>
      <SystemMolecules />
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
