import { useRef, type KeyboardEvent } from "react";
import type { ForcedState } from "@/components/atoms";
import type { ThemeOption } from "@/content/types";
import { useTheme } from "@/hooks/useTheme";

type ThemeSwitchProps = {
  /** Accessible name of the group, e.g. "Theme". */
  label: string;
  themes: ThemeOption[];
  /** /system only: forces an Invert state on the first unchecked button. */
  state?: ForcedState;
};

const NEXT: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

/**
 * Segmented Theme control: a radiogroup of square buttons, the picked one
 * filled. Reads and sets the Theme through useTheme; a click swaps it at once.
 * Roving tabindex: only the checked button is in the Tab order, arrows move.
 */
export function ThemeSwitch({ label, themes, state }: ThemeSwitchProps) {
  const [theme, setTheme] = useTheme();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const checked = Math.max(
    0,
    themes.findIndex((t) => t.id === theme),
  );
  const forced = state ? themes.findIndex((_, i) => i !== checked) : -1;

  const onKeyDown = (e: KeyboardEvent) => {
    const step = NEXT[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (checked + step + themes.length) % themes.length;
    setTheme(themes[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <div
      className="theme-switch"
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      data-ghost
    >
      {themes.map((t, i) => (
        <button
          key={t.label}
          ref={(el) => {
            buttons.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={i === checked}
          tabIndex={i === checked ? 0 : -1}
          data-state={i === forced ? state : undefined}
          onClick={() => setTheme(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
