import type { ForcedState } from "./state";

type SkipLinkProps = {
  label: string;
  href: string;
  /** /system only: shows it in place instead of off-screen. */
  state?: ForcedState | "default";
};

/** alert Role fill + Bevel, off-screen until focused. */
export function SkipLink({ label, href, state }: SkipLinkProps) {
  return (
    <a className="skip-link" href={href} data-state={state}>
      {label}
    </a>
  );
}
