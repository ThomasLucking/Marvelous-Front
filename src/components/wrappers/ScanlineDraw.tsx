import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { useWakeDrawn } from "./wakeContext";

/**
 * Behaviour wrapper: the picture it wraps draws top to bottom in
 * --scanline-bands jumps behind a 2px beam, once per page load.
 * Trigger: first time in the viewport; inside a Wake refresh, when it reaches
 * Drawn. Reduced motion: shown at once, no beam. Draws nothing itself.
 */
export function ScanlineDraw({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const wakeDrawn = useWakeDrawn();
  const inWake = wakeDrawn !== undefined;
  const seen = useInViewOnce(ref, { enabled: !inWake && !reduced });
  const scan = reduced || (inWake ? wakeDrawn : seen);

  return (
    <div ref={ref} className="scanline" data-scan={scan ? "" : undefined}>
      {children}
    </div>
  );
}
