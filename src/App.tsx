import {
  Articles,
  BlockWall,
  Clients,
  CtaBanner,
  Footer,
  Header,
  Hero,
  Projects,
  Services,
} from "@/components/organisms";
import { FrontPage } from "@/templates/FrontPage";

function App() {
  return (
    <FrontPage
      header={<Header />}
      hero={<Hero />}
      services={<Services />}
      projects={<Projects />}
      articles={<Articles />}
      blockWall={<BlockWall />}
      clients={<Clients />}
      cta={<CtaBanner />}
      footer={<Footer />}
    />
  );
}

export default App;
