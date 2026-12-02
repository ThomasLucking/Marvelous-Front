import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ForcedState } from "./state";

type LinkCtaProps = {
  children: ReactNode;
  /** Omit inside a Card: the Card is the link, the LinkCta is a <span>. */
  href?: string;
  /** cta Role fill + Bevel; Inverts to an Ink block. */
  solid?: boolean;
  state?: ForcedState;
};

/** Label text in a 2px Ink border with "→" after. Invert: cta Role fill + Bevel. */
export function LinkCta({ children, href, solid, state }: LinkCtaProps) {
  const classes = cn("link-cta", solid && "link-cta--solid");
  if (href === undefined) {
    return (
      <span className={classes} data-state={state}>
        {children}
      </span>
    );
  }
  return (
    <a className={classes} href={href} data-state={state}>
      {children}
    </a>
  );
}
