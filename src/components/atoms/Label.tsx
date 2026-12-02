import type { ElementType, ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  as?: ElementType;
  id?: string;
  /** Gets a Ghost outline in the Wake refresh. */
  ghost?: boolean;
};

/** Small caps line: wide tracking, Ink-muted. */
export function Label({ children, as: Tag = "p", id, ghost }: LabelProps) {
  return (
    <Tag id={id} className="label" data-ghost={ghost || undefined}>
      {children}
    </Tag>
  );
}
