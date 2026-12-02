import {
  AccentWord,
  GeometricArt,
  Grain,
  Label,
  LinkCta,
  LogoPlaceholder,
  SkipLink,
  type ForcedState,
} from "@/components/atoms";
import { FORCED_STATES } from "@/constants/system";
import { articles } from "@/content/articles";
import { clients } from "@/content/clients";
import { projects } from "@/content/projects";
import { skipLink } from "@/content/site";

export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="type-label text-ink-muted">{title}</h3>
      {children}
    </div>
  );
}

/** One row per state; the first is live, so it also reacts to real hover/focus/press. */
function StateRow({ render }: { render: (state?: ForcedState) => React.ReactNode }) {
  return (
    <ul className="flex flex-col gap-3">
      {FORCED_STATES.map((state) => (
        <li key={state ?? "default"} className="flex items-center gap-4">
          <code className="type-small w-14 shrink-0 text-ink-muted">{state ?? "live"}</code>
          {render(state)}
        </li>
      ))}
    </ul>
  );
}

/** Spec 04: every atom in default, hover, focus and pressed state. */
export function SystemAtoms() {
  return (
    <>
      <Block title="AccentWord">
        <p className="type-h2">
          Built to <AccentWord>last</AccentWord>
        </p>
        <p className="type-h3">
          Margin<AccentWord mark>.</AccentWord> <span className="type-small text-ink-muted">(brand mark)</span>
        </p>
      </Block>

      <Block title="LinkCta">
        <StateRow render={(state) => <LinkCta href="#" state={state}>See our work</LinkCta>} />
      </Block>

      <Block title="LinkCta solid">
        <StateRow
          render={(state) => (
            <LinkCta href="#" solid state={state}>
              Start a project
            </LinkCta>
          )}
        />
      </Block>

      <Block title="Label">
        <Label>Digital agency · Lausanne</Label>
      </Block>

      <Block title="SkipLink (shown in place)">
        <StateRow
          render={(state) => <SkipLink {...skipLink} href="#" state={state ?? "default"} />}
        />
      </Block>

      <Block title="LogoPlaceholder">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {clients.slice(0, 4).map((c) => (
            <li key={c.name}>
              <LogoPlaceholder {...c} />
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap">
          <li>
            <LogoPlaceholder {...clients[0]} cell />
          </li>
          <li>
            <LogoPlaceholder {...clients[1]} cell state="hover" />
          </li>
        </ul>
        <p className="type-small text-ink-muted">In Clients: live cell, then forced hover.</p>
      </Block>

      <Block title="GeometricArt 4/3 (projects)">
        <ul className="grid grid-cols-2 gap-4">
          {projects.map((p) => (
            <li key={p.client}>
              <GeometricArt ratio="4/3" shapes={p.art} />
            </li>
          ))}
        </ul>
      </Block>

      <Block title="GeometricArt 8/5 (articles)">
        <ul className="grid grid-cols-2 gap-4">
          {articles.map((a) => (
            <li key={a.title}>
              <GeometricArt ratio="8/5" shapes={a.art} />
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Grain">
        <div className="h-16 border border-ink-faint">
          <Grain />
        </div>
      </Block>
    </>
  );
}
