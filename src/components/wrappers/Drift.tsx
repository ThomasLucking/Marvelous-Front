import type { ReactNode } from "react";

/**
 * Behaviour wrapper: the track it wraps moves left to right forever, one loop
 * per --motion-drift. Pass the set twice (second copy aria-hidden) so the loop
 * has no seam. Pauses on hover and focus inside its parent; still with reduced
 * motion. Draws nothing itself.
 */
export function Drift({ children }: { children: ReactNode }) {
  return <div className="drift">{children}</div>;
}
