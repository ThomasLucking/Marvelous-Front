import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AccentWordProps = {
  children: ReactNode;
  /** In the brand mark: serif italic, body size. */
  mark?: boolean;
};

/** Pixel (Jersey 10) word in the accent Role colour, no fill. Brand mark: serif italic. */
export function AccentWord({ children, mark }: AccentWordProps) {
  return (
    <span className={cn("accent", mark && "is-mark")}>
      {children}
    </span>
  );
}
