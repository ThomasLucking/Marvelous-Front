import { useId } from "react";
import { LinkCta } from "@/components/atoms";
import { Card, SectionHeading } from "@/components/molecules";
import { ScanlineDraw } from "@/components/wrappers";
import { projectCta, projectMeta, projects, projectsHeading } from "@/content/projects";

/** Projects: SectionHeading + "All projects", then 6 project Cards (3 / 2 / 1 columns). */
export function Projects() {
  const { id, title, link } = projectsHeading;
  const titleId = useId();
  return (
    <section id={id} className="projects" aria-labelledby={titleId}>
      <div className="page-container page-grid">
        <SectionHeading
          id={titleId}
          title={title}
          aside={<LinkCta href={link.href}>{link.label}</LinkCta>}
        />
        {projects.map((p) => (
          <Card
            key={p.client}
            role="project"
            href={p.href}
            title={p.title}
            meta={projectMeta(p)}
            artWrapper={ScanlineDraw}
            art={p.art}
            tags={p.tags}
            cta={projectCta}
          />
        ))}
      </div>
    </section>
  );
}
