import type { ReactNode } from "react";

type FrontPageProps = {
  header: ReactNode;
  hero: ReactNode;
  services: ReactNode;
  projects: ReactNode;
  articles: ReactNode;
  blockWall: ReactNode;
  clients: ReactNode;
  cta: ReactNode;
  footer: ReactNode;
};

/**
 * Template: section order and section spacing only, no copy.
 * Each organism brings its own landmark and uses `page-container page-grid`
 * inside it. `#main` is the skip link target.
 * Spacing (pocs/v3/base.css): --gap-section between sections and before the
 * Footer; the Hero sets its own top padding.
 */
export function FrontPage({
  header,
  hero,
  services,
  projects,
  articles,
  blockWall,
  clients,
  cta,
  footer,
}: FrontPageProps) {
  return (
    <>
      {header}
      <main
        id="main"
        className="flex flex-col gap-(--gap-section) pb-(--gap-section)"
      >
        {hero}
        {services}
        {projects}
        {articles}
        {blockWall}
        {clients}
        {cta}
      </main>
      {footer}
    </>
  );
}
