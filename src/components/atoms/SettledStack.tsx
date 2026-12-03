import type { CSSProperties } from "react";
import { SHAPE_COLOR } from "@/constants/fallingBlocks";
import { STACK_COLS, STACK_PIECES, STACK_ROWS } from "@/constants/settledStack";
import { cn } from "@/lib/utils";

/**
 * Settled stack: Falling blocks pieces at rest, drawn as bevelled CSS cells
 * in their --color-shape-N colours. Still, no motion of its own. Decorative.
 */
export function SettledStack({ className }: { className?: string }) {
  return (
    <div
      className={cn("settled-stack", className)}
      style={{ "--cols": STACK_COLS, "--rows": STACK_ROWS } as CSSProperties}
      aria-hidden="true"
    >
      {STACK_PIECES.flatMap(({ k, cells, x, y }) =>
        cells.map(([cx, cy]) => (
          <span
            key={`${k}-${cx}-${cy}`}
            className="settled-stack__cell"
            data-color={SHAPE_COLOR[k]}
            style={{ "--x": x + cx + 1, "--y": y + cy + 1 } as CSSProperties}
          />
        )),
      )}
    </div>
  );
}
