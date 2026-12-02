import { AccentWord, SkipLink } from "@/components/atoms";
import { WakeRefresh } from "@/components/wrappers";
import { header, skipLink } from "@/content/site";

/**
 * Top bar: skip link, brand "Margin.", nav to the section anchors, FR/EN group.
 * `data-ghost` marks what gets a Ghost outline in the Wake refresh.
 */
export function Header() {
  const { brand, navLabel, nav, languageLabel, languages } = header;
  return (
    <>
      <SkipLink {...skipLink} />
      <WakeRefresh>
        <header className="header">
          <div className="page-container header__bar">
            <a className="brand" href="#" data-ghost>
              {brand.name}
              <AccentWord mark>{brand.accent}</AccentWord>
            </a>
            <nav className="nav" aria-label={navLabel}>
              <ul data-ghost>
                {nav.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
              <div
                className="lang"
                role="group"
                aria-label={languageLabel}
                data-ghost
              >
                {languages.map(({ code, label, href, current }) => (
                  <a
                    key={code}
                    href={href}
                    lang={current ? undefined : code}
                    hrefLang={current ? undefined : code}
                    aria-current={current ? "true" : undefined}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </header>
      </WakeRefresh>
    </>
  );
}
