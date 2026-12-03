import { Label, LogoPlaceholder } from "@/components/atoms";
import { SectionHeading } from "@/components/molecules";
import { clients, clientsHeading, clientsNote, clientsRegionLabel } from "@/content/clients";

function ClientSet({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="clients__set" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name} className="clients__cell">
          <LogoPlaceholder {...c} cell />
        </li>
      ))}
    </ul>
  );
}

/**
 * Clients: a strip of 12 placeholder logos. The set is rendered twice in one
 * track (second copy aria-hidden) so Drift (spec 13) can loop it seamlessly.
 */
export function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="page-container page-grid">
        <SectionHeading id="clients-title" title={clientsHeading.title} />
        {/* Focusable so keyboard users can pause the Drift */}
        <div className="clients__drift" role="region" aria-label={clientsRegionLabel} tabIndex={0}>
          <div className="clients__track">
            <ClientSet />
            <ClientSet hidden />
          </div>
        </div>
        <div className="clients__note">
          <Label>{clientsNote}</Label>
        </div>
      </div>
    </section>
  );
}
