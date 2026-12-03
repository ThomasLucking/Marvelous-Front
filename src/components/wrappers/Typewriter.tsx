import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motionMs } from "@/lib/motionTokens";
import { useWakeDrawn } from "./wakeContext";

/**
 * Behaviour wrapper: types its word in, one letter per --motion-type tick,
 * behind a line cursor that goes once the word is done. Stepped, never
 * tweened (ADR 0001).
 * Trigger: inside a Wake refresh, when it reaches Drawn; elsewhere, on mount.
 * The full word holds its width from the start, so nothing around it moves.
 * Screen readers get the whole word at once.
 * Reduced motion: the word shows at once, no cursor.
 */
export function Typewriter({ children }: { children: string }) {
  const reduced = useReducedMotion() ?? false;
  const start = useWakeDrawn() ?? true;
  const [typed, setTyped] = useState(0);
  const shown = reduced ? children.length : typed;
  const done = shown >= children.length;

  useEffect(() => {
    if (reduced || !start || done) return;
    const t = window.setTimeout(() => setTyped((n) => n + 1), motionMs("--motion-type"));
    return () => clearTimeout(t);
  }, [reduced, start, done, typed]);

  return (
    <span className="typewriter" data-done={done ? "" : undefined}>
      <span className="sr-only">{children}</span>
      <span className="typewriter__space" aria-hidden="true">
        {children}
      </span>
      <span className="typewriter__typed" aria-hidden="true">
        {children.slice(0, shown)}
        <span className="typewriter__cursor" />
      </span>
    </span>
  );
}
