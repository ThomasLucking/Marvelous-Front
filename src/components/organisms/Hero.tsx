import { AccentWord, FallingBlocks, Label, LinkCta } from "@/components/atoms";
import { Typewriter, WakeRefresh } from "@/components/wrappers";
import { hero } from "@/content/site";

/**
 * Hero: Label, h1 with one Accent word (typed in by a Typewriter), lede, two LinkCta, and a picture
 * frame holding the Falling blocks. Copy 7 columns, picture 5.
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
              <AccentWord>
                <Typewriter>{title.accent}</Typewriter>
              </AccentWord>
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
            <div className="hero__frame" data-ghost>
              <FallingBlocks label={picture.label} />
            </div>
            <figcaption>
              <Label as="span">{picture.caption}</Label>
            </figcaption>
          </figure>
        </div>
      </section>
    </WakeRefresh>
  );
}
