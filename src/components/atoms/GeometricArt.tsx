import { ART_HEIGHT, RING_WIDTH, SHAPE_FILL, SHAPE_STROKE } from "@/constants/geometric-art";
import type { Shape } from "@/content/types";
import { cn } from "@/lib/utils";

type GeometricArtProps = {
  /** 4/3 for project cards, 8/5 for article cards. */
  ratio: "4/3" | "8/5";
  shapes: Shape[];
  className?: string;
};

function ShapeEl({ shape, boxH }: { shape: Shape; boxH: number }) {
  const { kind, color, rot } = shape;
  // Box in viewBox units: x, w are % of the width (100), y, h % of the height.
  const x = shape.x;
  const y = (shape.y * boxH) / 100;
  const w = shape.w;
  const h = shape.h === undefined ? w : (shape.h * boxH) / 100; // default: square
  const cx = x + w / 2;
  const cy = y + h / 2;
  const transform = rot ? `rotate(${rot} ${cx} ${cy})` : undefined;
  const fill = SHAPE_FILL[color];

  switch (kind) {
    case "rect":
      return <rect x={x} y={y} width={w} height={h} className={fill} transform={transform} />;
    case "circle":
      return <ellipse cx={cx} cy={cy} rx={w / 2} ry={h / 2} className={fill} transform={transform} />;
    case "ring":
      return (
        <ellipse
          cx={cx}
          cy={cy}
          rx={w / 2 - RING_WIDTH / 2}
          ry={h / 2 - RING_WIDTH / 2}
          strokeWidth={RING_WIDTH}
          className={cn("fill-none", SHAPE_STROKE[color])}
          transform={transform}
        />
      );
    case "half": {
      // Top half of a disc: round top corners, radius capped by width/2 and height.
      const r = Math.min(w / 2, h);
      const d = `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h}Z`;
      return <path d={d} className={fill} transform={transform} />;
    }
    case "quarter": {
      // Quarter disc: one elliptical corner at the top left.
      const d = `M${x} ${y + h}A${w} ${h} 0 0 1 ${x + w} ${y}V${y + h}Z`;
      return <path d={d} className={fill} transform={transform} />;
    }
    case "triangle":
      return (
        <polygon
          points={`${cx},${y} ${x + w},${y + h} ${x},${y + h}`}
          className={fill}
          transform={transform}
        />
      );
    case "diamond":
      return (
        <polygon
          points={`${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}`}
          className={fill}
          transform={transform}
        />
      );
  }
}

/**
 * Card picture: flat shapes in the shape colours inside a 1px Ink frame.
 * The Theme recolours it; no image files. Decorative.
 * SVG so the data-driven geometry lives in attributes, not inline styles.
 */
export function GeometricArt({ ratio, shapes, className }: GeometricArtProps) {
  const boxH = ART_HEIGHT[ratio];
  return (
    <div className={cn("art-frame", className)} aria-hidden="true">
      <svg className="art" viewBox={`0 0 100 ${boxH}`} preserveAspectRatio="none">
        {shapes.map((shape, i) => (
          <ShapeEl key={i} shape={shape} boxH={boxH} />
        ))}
      </svg>
    </div>
  );
}
