import type { ReactNode } from "react";

/**
 * Static panel noise on Paper, filling its parent. The page already has it
 * on <body> (index.css); use this for a block that sits on its own Paper fill.
 */
export function Grain({ children }: { children?: ReactNode }) {
  return <div className="size-full bg-paper bg-grain">{children}</div>;
}
