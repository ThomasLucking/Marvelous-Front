import type { ComponentType, ReactNode } from "react";
import { GeometricArt, Label, LinkCta, type ForcedState } from "@/components/atoms";
import type { Shape } from "@/content/types";

type CardBase = {
  href: string;
  title: string;
  /** Small muted line: "client · year" (project) or "author · read time" (article). */
  meta: string;
  art: Shape[];
  /** /system only: forces an Invert state. */
  state?: ForcedState;
  /** Behaviour wrapper around the picture, passed in by the organism (e.g. ScanlineDraw). */
  artWrapper?: ComponentType<{ children: ReactNode }>;
};

type ProjectCard = CardBase & {
  role: "project";
  tags: string[];
  /** Text of the inner LinkCta, e.g. "See the project". */
  cta: string;
};

type ArticleCard = CardBase & {
  role: "article";
  /** Category Label above the title. */
  label: string;
};

export type CardProps = ProjectCard | ArticleCard;

function Plain({ children }: { children: ReactNode }) {
  return children;
}

/**
 * One link holding Geometric art, meta and an h3 title.
 * The role sets the Role colour of the tags and the Invert fill: project → J, article → S.
 */
export function Card(props: CardProps) {
  const { href, title, meta, art, role, state, artWrapper: ArtWrapper = Plain } = props;
  return (
    <a className="card" href={href} data-role={role} data-state={state}>
      <ArtWrapper>
        <GeometricArt ratio={role === "project" ? "4/3" : "8/5"} shapes={art} />
      </ArtWrapper>
      {role === "project" ? (
        <>
          <p className="card__meta">{meta}</p>
          <h3 className="card__title">{title}</h3>
          <ul className="card__tags">
            {props.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <LinkCta>{props.cta}</LinkCta>
        </>
      ) : (
        <>
          <Label>{props.label}</Label>
          <h3 className="card__title">{title}</h3>
          <p className="card__meta">{meta}</p>
        </>
      )}
    </a>
  );
}
