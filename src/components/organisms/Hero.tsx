import { AccentWord, Label, LinkCta } from "@/components/atoms";
import { WakeRefresh } from "@/components/wrappers";
import { hero } from "@/content/site";

/**
 * Hero, static: Label, h1 with one Accent word, lede, two LinkCta, and an empty
 * picture frame (Falling blocks fill it in spec 14). Copy 7 columns, picture 5.
 * `data-ghost` marks what gets a Ghost outline in the Wake refresh.
 */
export function Hero() {
  const { label, title, lede, primary, secondary, picture } = hero;
  return (
    <WakeRefresh>
      <section className="hero" aria-labelledby="hero-title">
        <div className="page-container page-grid">
          <div className="hero__copy">
            <Label ghost>{label}</Label>
            <h1 id="hero-title" data-ghost>
              {title.before}
              <AccentWord>{title.accent}</AccentWord>
              {title.after}
            </h1>
            <p className="hero__lede" data-ghost>
              {lede}
            </p>
            <div className="hero__actions">
              <LinkCta href={primary.href} solid ghost>
                {primary.label}
              </LinkCta>
              <LinkCta href={secondary.href} ghost>
                {secondary.label}
              </LinkCta>
            </div>
          </div>
          <figure className="hero__media">
            <div
              className="hero__frame"
              role="img"
              aria-label={picture.label}
              data-ghost
            />
            <figcaption>
              <Label as="span">{picture.caption}</Label>
            </figcaption>
          </figure>
        </div>
      </section>
    </WakeRefresh>
  );
}
