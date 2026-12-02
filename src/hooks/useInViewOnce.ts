import { useEffect, useState, type RefObject } from "react";

/**
 * True once the element has entered the viewport, then stays true.
 * The huge top margin counts everything above the viewport as seen, so an
 * element skipped by a fast scroll or an anchor jump still counts (spec 12).
 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  { enabled = true, threshold = 0.25, rootMargin = "100000px 0px 0px 0px" } = {},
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
