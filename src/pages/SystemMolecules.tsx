import { Label, LinkCta } from "@/components/atoms";
import { Card, SectionHeading, ServiceRow } from "@/components/molecules";
import { FORCED_STATES } from "@/constants/system";
import { articleMeta, articles, articlesHeading } from "@/content/articles";
import { projectCta, projectMeta, projects, projectsHeading } from "@/content/projects";
import { deliverablesLabel, services } from "@/content/services";
import { Block } from "./SystemAtoms";

const project = projects[0];
const article = articles[0];
const [service, openService] = services;

/** Specs 06–07: SectionHeading, Card and ServiceRow in every state. */
export function SystemMolecules() {
  return (
    <>
      <Block title="SectionHeading + LinkCta / Label">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="system-projects-title"
            title={projectsHeading.title}
            aside={<LinkCta href={projectsHeading.link.href}>{projectsHeading.link.label}</LinkCta>}
          />
          <SectionHeading
            id="system-articles-title"
            title={articlesHeading.title}
            aside={<Label as="span">{articlesHeading.link.label}</Label>}
          />
        </div>
      </Block>

      <Block title="Card project (J)">
        <ul className="grid grid-cols-2 gap-8 p-3">
          {FORCED_STATES.map((state) => (
            <li key={state ?? "live"} className="flex flex-col gap-4">
              <code className="type-small text-ink-muted">{state ?? "live"}</code>
              <Card
                role="project"
                href="#"
                state={state}
                title={project.title}
                meta={projectMeta(project)}
                art={project.art}
                tags={project.tags}
                cta={projectCta}
              />
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Card article (S)">
        <ul className="grid grid-cols-2 gap-8 p-3">
          {FORCED_STATES.map((state) => (
            <li key={state ?? "live"} className="flex flex-col gap-4">
              <code className="type-small text-ink-muted">{state ?? "live"}</code>
              <Card
                role="article"
                href="#"
                state={state}
                title={article.title}
                meta={articleMeta(article)}
                art={article.art}
                label={article.category}
              />
            </li>
          ))}
        </ul>
      </Block>

      <Block title="ServiceRow">
        <ul className="flex flex-col gap-3">
          {FORCED_STATES.map((state) => (
            <li key={state ?? "live"} className="flex flex-col gap-1">
              <code className="type-small text-ink-muted">{state ?? "live"}</code>
              <ServiceRow {...service} deliverablesLabel={deliverablesLabel} state={state} />
            </li>
          ))}
          <li className="flex flex-col gap-1">
            <code className="type-small text-ink-muted">open</code>
            <ServiceRow {...openService} deliverablesLabel={deliverablesLabel} open />
          </li>
        </ul>
      </Block>
    </>
  );
}
