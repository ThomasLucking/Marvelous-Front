import { cloneElement, type ReactElement } from "react";
import { useRefresh } from "@/hooks/useRefresh";
import { WakeDrawnContext } from "./wakeContext";

type WakeTarget = ReactElement<{ "data-refresh"?: string; "data-state"?: string }>;

/**
 * Behaviour wrapper: runs the Wake refresh once on page load and draws nothing.
 * It sets `data-refresh="wake"` and the Refresh state in `data-state` on its one
 * child element; wrappers.css draws each state.
 * Children read "reached Drawn" through WakeDrawnContext (Scanline draw, spec 12).
 * Wraps the Header and the Hero only (ADR 0003).
 */
export function WakeRefresh({ children }: { children: WakeTarget }) {
  const state = useRefresh();
  const drawn = state === "drawn" || state === "clearing" || state === "settled";
  return (
    <WakeDrawnContext value={drawn}>
      {cloneElement(children, { "data-refresh": "wake", "data-state": state })}
    </WakeDrawnContext>
  );
}
