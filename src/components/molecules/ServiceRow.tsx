import { useId } from "react";
import { Label, type ForcedState } from "@/components/atoms";

type ServiceRowProps = {
  num: string;
  title: string;
  /** Bold first line of the open panel. */
  lead: string;
  body: string;
  deliverables: string[];
  /** The "What you get" Label that names the deliverables list. */
  deliverablesLabel: string;
  /** Start open. Several rows can be open at once. */
  open?: boolean;
  /** /system only: forces an Invert state on the toggle. */
  state?: ForcedState;
};

/**
 * One expandable service card on native <details>: number · title · round toggle.
 * Opens instantly (no height animation); open shows lead + body | deliverables.
 */
export function ServiceRow({
  num,
  title,
  lead,
  body,
  deliverables,
  deliverablesLabel,
  open,
  state,
}: ServiceRowProps) {
  const labelId = useId();
  return (
    <details className="service-row" open={open}>
      <summary data-state={state}>
        <span className="service-row__num">{num}</span>
        <span className="service-row__title">{title}</span>
        <span className="service-row__toggle" aria-hidden="true" />
      </summary>
      <div className="service-row__panel">
        <div className="service-row__body">
          <p className="service-row__lead">{lead}</p>
          <p>{body}</p>
        </div>
        <div className="service-row__get">
          <Label id={labelId}>{deliverablesLabel}</Label>
          <ul className="service-row__deliverables" aria-labelledby={labelId}>
            {deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </details>
  );
}
