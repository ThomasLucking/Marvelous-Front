import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AccentWordProps = {
  children: ReactNode;
  /** In the brand mark: accent colour, no fill. */
  mark?: boolean;
};

/** Serif italic word on the accent Role fill + Bevel. */
export function AccentWord({ children, mark }: AccentWordProps) {
  return (
    <span className={cn("accent", mark && "is-mark")}>
      {children}
    </span>
  );
}
