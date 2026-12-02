import type { ElementType, ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  as?: ElementType;
  id?: string;
};

/** Small caps line: wide tracking, Ink-muted. */
export function Label({ children, as: Tag = "p", id }: LabelProps) {
  return (
    <Tag id={id} className="label">
      {children}
    </Tag>
  );
}
