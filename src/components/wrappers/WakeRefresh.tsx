import type { ReactNode } from "react";
import { useRefresh } from "@/hooks/useRefresh";
import { WakeDrawnContext } from "./wakeContext";

/**
 * Behaviour wrapper: runs the Wake refresh once on page load and draws nothing.
 * It holds the Refresh state in `data-state`; wrappers.css draws each state.
 * Children read "reached Drawn" through WakeDrawnContext (Scanline draw, spec 12).
 * Wraps the Header and the Hero only (ADR 0003).
 */
export function WakeRefresh({ children }: { children: ReactNode }) {
  const state = useRefresh();
  const drawn = state === "drawn" || state === "clearing" || state === "settled";
  return (
    <div className="wake" data-refresh="wake" data-state={state}>
      <WakeDrawnContext value={drawn}>{children}</WakeDrawnContext>
    </div>
  );
}
