import { AccentWord, LinkCta, SettledStack } from "@/components/atoms";
import { cta } from "@/content/site";

/**
 * CTA banner (#contact): one heading with an Accent word, one line, a solid LinkCta to the mailto,
 * and a Settled stack of Falling blocks pieces on the right, on the bottom edge.
 */
export function CtaBanner() {
  const { title, text, link } = cta;
  return (
    <section id="contact" aria-labelledby="cta-title">
      <div className="page-container page-grid">
        <div className="cta">
          <div className="cta__body">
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
          <SettledStack />
        </div>
      </div>
    </section>
  );
}
