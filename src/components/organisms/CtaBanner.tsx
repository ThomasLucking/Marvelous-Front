import { AccentWord, LinkCta } from "@/components/atoms";
import { cta } from "@/content/site";

/** CTA banner (#contact): one heading, one line, a solid LinkCta to the mailto. */
export function CtaBanner() {
  const { title, text, link } = cta;
  return (
    <section id="contact" aria-labelledby="cta-title">
      <div className="page-container page-grid">
        <div className="cta">
          <h2 id="cta-title">
            {title.before}
            <AccentWord>{title.accent}</AccentWord>
            {title.after}
          </h2>
          <p>{text}</p>
          <LinkCta href={link.href} solid>
            {link.label}
          </LinkCta>
        </div>
      </div>
    </section>
  );
}
