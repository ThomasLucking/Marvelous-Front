import { useCallback, useSyncExternalStore } from "react";
import { THEMES } from "@/constants/themes";

/** A Theme id; undefined is the default (Bauhaus Light). */
export type ThemeId = (typeof THEMES)[number]["id"];

const STORAGE_KEY = "theme";
const root = () => document.documentElement;

/**
 * The first pick happens before first paint, in index.html (?theme= wins,
 * then the saved choice). This hook reads `data-theme` on <html> and changes it.
 */
function read(): ThemeId {
  const t = root().dataset.theme;
  return THEMES.find((theme) => theme.id === t)?.id;
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** The current Theme, and a setter that applies it at once and saves it. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => undefined);

  const setTheme = useCallback((next: ThemeId) => {
    if (next) root().dataset.theme = next;
    else delete root().dataset.theme;
    try {
      if (next) localStorage.setItem(STORAGE_KEY, next);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage blocked (private mode): the choice lasts until reload.
    }
  }, []);

  return [theme, setTheme] as const;
}
