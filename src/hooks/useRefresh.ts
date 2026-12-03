import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motionMs, motionToken } from "@/lib/motionTokens";

/** Refresh lifecycle (design-system §3). Blank is `undefined`: nothing set yet. */
export type RefreshState = "ghost" | "flash" | "drawn" | "clearing" | "settled";

/**
 * The Refresh state machine, run once on mount:
 * Blank → Ghost → Flash → Drawn → Clearing → Settled.
 * Timing comes from --motion-flash, --motion-ghost-hold and --motion-steps.
 * Reduced motion at load: Settled from the first render, no Flash.
 */
export function useRefresh() {
  const reduced = useReducedMotion();
  const [state, setState] = useState<RefreshState | undefined>(() =>
    reduced ? "settled" : undefined,
  );
  const skip = state === "settled";

  useEffect(() => {
    if (skip) return;
    const flash = motionMs("--motion-flash");
    const hold = motionMs("--motion-ghost-hold");
    const steps = Number(motionToken("--motion-steps")) || 3;
    const timeline: [RefreshState, number][] = [
      ["ghost", 0],
      ["flash", flash],
      ["drawn", 2 * flash],
      ["clearing", 2 * flash + hold],
      ["settled", 2 * flash + hold + steps * flash],
    ];
    // Cleared on unmount, so StrictMode's dev re-mount starts one clean run.
    const timers = timeline.map(([next, at]) => setTimeout(() => setState(next), at));
    return () => timers.forEach(clearTimeout);
    // Runs once on mount: the Wake refresh never replays.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
