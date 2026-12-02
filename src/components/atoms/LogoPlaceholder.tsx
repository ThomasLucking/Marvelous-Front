import { cn } from "@/lib/utils";
import type { ClientLogo } from "@/content/clients";

type LogoPlaceholderProps = ClientLogo & {
  /** In Clients: sits in a cell that takes the accent Role fill on hover. */
  cell?: boolean;
  state?: "hover";
};

/** An invented client mark: name + optional glyph. Never a real brand. */
export function LogoPlaceholder({ name, style, mark, cell, state }: LogoPlaceholderProps) {
  const logo = (
    <span className={cn("logo", style !== "plain" && `logo--${style}`)}>
      {mark && (
        <span className="logo__mark" aria-hidden="true">
          {mark}
        </span>
      )}
      {name}
    </span>
  );
  if (!cell) return logo;
  return (
    <span className="logo-cell" data-state={state}>
      {logo}
    </span>
  );
}
