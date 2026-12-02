import type { CSSProperties } from "react";
import type { Shape } from "@/content/types";
import { cn } from "@/lib/utils";

type GeometricArtProps = {
  /** 4/3 for project cards, 8/5 for article cards. */
  ratio: "4/3" | "8/5";
  shapes: Shape[];
  className?: string;
};

/**
 * Card picture: flat CSS shapes in the shape colours inside a 1px Ink frame.
 * The Theme recolours it; no image files. Decorative.
 */
export function GeometricArt({ ratio, shapes, className }: GeometricArtProps) {
  return (
    <div className={cn("art-frame", className)} aria-hidden="true">
      <div className={cn("art", ratio === "8/5" && "art--wide")}>
        {/* Geometry as custom properties (% of the box); atoms.css places the shape. */}
        {shapes.map(({ kind, color, x, y, w, h, rot }, i) => (
          <span
            key={i}
            className="shape"
            data-kind={kind}
            data-color={color}
            style={
              {
                "--x": `${x}%`,
                "--y": `${y}%`,
                "--w": `${w}%`,
                "--h": h === undefined ? undefined : `${h}%`,
                "--rot": rot === undefined ? undefined : `${rot}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
