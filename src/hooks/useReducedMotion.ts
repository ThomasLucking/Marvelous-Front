import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** `prefers-reduced-motion` right now, outside React. */
export function prefersReducedMotion() {
  return matchMedia(QUERY).matches;
}

/** Live `prefers-reduced-motion`: re-renders when the setting changes. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    prefersReducedMotion,
    () => false,
  );
}
