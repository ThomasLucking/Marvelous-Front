import { useId } from "react";
import { Label } from "@/components/atoms";
import { SectionHeading, ServiceRow } from "@/components/molecules";
import { deliverablesLabel, services, servicesHeading } from "@/content/services";

/** Services: SectionHeading + Label, then the six ServiceRows in one full-width list. */
export function Services() {
  const { id, title, label } = servicesHeading;
  const titleId = useId();
  return (
    <section id={id} aria-labelledby={titleId}>
      <div className="page-container page-grid">
        <SectionHeading id={titleId} title={title} aside={<Label>{label}</Label>} />
        <ul className="services__list">
          {services.map((service) => (
            <li key={service.num}>
              <ServiceRow {...service} deliverablesLabel={deliverablesLabel} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
