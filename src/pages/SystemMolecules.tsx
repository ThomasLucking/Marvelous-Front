import { Label, LinkCta } from "@/components/atoms";
import { Card, SectionHeading } from "@/components/molecules";
import { FORCED_STATES } from "@/constants/system";
import { articleMeta, articles, articlesHeading } from "@/content/articles";
import {
  projectCta,
  projectMeta,
  projects,
  projectsHeading,
} from "@/content/projects";
import { Block } from "./SystemAtoms";
import { useId } from "react";
/** Spec 06: SectionHeading, then one project and one article Card in every state. */
export function SystemMolecules() {
  const project = projects[0];
  const article = articles[0];
  return (
    <>
      <Block title="SectionHeading + LinkCta">
        <SectionHeadingDemo />
      </Block>

      <Block title="Card project (J)">
        <ul className="grid grid-cols-2 gap-8 p-3">
          {FORCED_STATES.map((state) => (
            <li key={state ?? "live"} className="flex flex-col gap-4">
              <code className="type-small text-ink-muted">
                {state ?? "live"}
              </code>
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
              <code className="type-small text-ink-muted">
                {state ?? "live"}
              </code>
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
    </>
  );
}

function SectionHeadingDemo() {
  const id = useId();

  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        id={`${id}-projects`}
        title={projectsHeading.title}
        aside={
          <LinkCta href={projectsHeading.link.href}>
            {projectsHeading.link.label}
          </LinkCta>
        }
      />
      <SectionHeading
        id={`${id}-projects`}
        title={articlesHeading.title}
        aside={<Label as="span">{articlesHeading.link.label}</Label>}
      />
    </div>
  );
}
