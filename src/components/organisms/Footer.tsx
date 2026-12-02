import { Label } from "@/components/atoms";
import { footer } from "@/content/site";

/** Footer: Studio address, Contact, Legal, Follow (4 / 2 / 1 columns) + the legal line. */
export function Footer() {
  const { studio, columns, legal } = footer;
  return (
    <footer className="footer">
      <div className="page-container page-grid">
        <address className="footer__col">
          <Label>{studio.label}</Label>
          {studio.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        {columns.map((col) => (
          <div key={col.label} className="footer__col">
            <Label>{col.label}</Label>
            {col.links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
        ))}
        <p className="footer__legal">{legal}</p>
      </div>
    </footer>
  );
}
