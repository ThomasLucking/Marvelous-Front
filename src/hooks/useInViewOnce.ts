import { useEffect, useState, type RefObject } from "react";
import { SCANLINE_TRIGGER } from "@/constants/motion";

/**
 * True once the element has entered the viewport, then stays true.
 * Defaults to SCANLINE_TRIGGER (spec 12).
 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  {
    enabled = true,
    threshold = SCANLINE_TRIGGER.threshold,
    rootMargin = SCANLINE_TRIGGER.rootMargin,
  }: { enabled?: boolean; threshold?: number; rootMargin?: string } = {},
) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || seen || !el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setSeen(true);
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, enabled, seen, threshold, rootMargin]);

  return seen;
}
