import { useId } from "react";
import { LinkCta } from "@/components/atoms";
import { Card, SectionHeading } from "@/components/molecules";
import { ScanlineDraw } from "@/components/wrappers";
import { articleMeta, articles, articlesHeading } from "@/content/articles";

/** Articles: SectionHeading + "All articles", then 4 article Cards (4 / 2 / 1 columns). */
export function Articles() {
  const { id, title, link } = articlesHeading;
  const titleId = useId();
  return (
    <section id={id} className="articles" aria-labelledby={titleId}>
      <div className="page-container page-grid">
        <SectionHeading
          id={titleId}
          title={title}
          aside={<LinkCta href={link.href}>{link.label}</LinkCta>}
        />
        {articles.map((a) => (
          <Card
            key={a.title}
            role="article"
            href={a.href}
            title={a.title}
            meta={articleMeta(a)}
            artWrapper={ScanlineDraw}
            art={a.art}
            label={a.category}
          />
        ))}
      </div>
    </section>
  );
}
