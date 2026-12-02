import type { ElementType } from "react";
import { Header, Hero } from "@/components/organisms";
import { FrontPage } from "@/templates/FrontPage";

/** Stand-in for an organism until specs 08–10 build the real ones. */
function Placeholder({
  as: Tag = "section",
  label,
}: {
  as?: ElementType;
  label: string;
}) {
  return (
    <Tag aria-label={label}>
      <div className="page-container page-grid">
        <p className="col-span-full border border-dashed border-ink-faint p-6 type-label text-ink-muted">
          {label}
        </p>
      </div>
    </Tag>
  );
}

function App() {
  return (
    <FrontPage
      header={<Header />}
      hero={<Hero />}
      services={<Placeholder label="Services" />}
      projects={<Placeholder label="Projects" />}
      articles={<Placeholder label="Articles" />}
      clients={<Placeholder label="Clients" />}
      cta={<Placeholder label="CTA banner" />}
      footer={<Placeholder as="footer" label="Footer" />}
    />
  );
}

export default App;
