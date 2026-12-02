import type { ReactNode } from "react";
import { AccentWord } from "@/components/atoms";
import type { Accented } from "@/content/types";

type SectionHeadingProps = {
  /** id of the h2, for the section's aria-labelledby. */
  id: string;
  title: Accented;
  /** Right side: a Label or a LinkCta. */
  aside?: ReactNode;
};

/** h2 with one Accent word, optional Label or LinkCta on the right, 2px Ink rule under it. */
export function SectionHeading({ id, title, aside }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={id}>
        {title.before}
        <AccentWord>{title.accent}</AccentWord>
        {title.after}
      </h2>
      {aside}
    </div>
  );
}
