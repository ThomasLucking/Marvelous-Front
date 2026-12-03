// Not in the atoms barrel: three.js would load with every page that uses it.
import { BlockWall3d } from "@/components/atoms/BlockWall3d";
import { ThemeSwitch } from "@/components/molecules";
import { example3d } from "@/content/example3d";

/** /example_3d: the Block wall, full screen, with a Theme switch on top. */
export default function Example3d() {
  return (
    <main className="relative h-dvh overflow-hidden bg-paper text-ink">
      <BlockWall3d label={example3d.picture.label} interactive />
      <header className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-4 p-4">
        <div className="flex max-w-md flex-col gap-2 bg-paper p-4 border border-ink">
          <h1 className="type-h3">{example3d.title}</h1>
          <p className="type-small text-ink-muted">{example3d.lede}</p>
          <a className="type-label underline" href={example3d.back.href}>
            {example3d.back.label}
          </a>
        </div>
        <div className="bg-paper p-2 border border-ink">
          <ThemeSwitch label={example3d.themeLabel} themes={example3d.themes} />
        </div>
      </header>
    </main>
  );
}
