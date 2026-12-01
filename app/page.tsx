import {
  Approach,
  HowIWork,
  Impact,
  Philosophy,
  Questions,
  SelectedWork,
  Specialties,
  WhyMe,
  Writing,
} from "./components/HomeSections";
import { ALL_CLIENTS, projectSlug } from "./content";
import { ClientBelt } from "./components/ClientBelt";
import { Intro } from "./components/Intro";
import { HomeMotion } from "./components/HomeMotion";

export default function Home() {
  const clients = ALL_CLIENTS.map(({ name }) => ({ name, slug: projectSlug(name) }));
  return (
    <HomeMotion>
      <Intro />
      <ClientBelt clients={clients} id="consulting" />
      <Approach />
      <SelectedWork />
      <WhyMe />
      <Specialties />
      <HowIWork />
      <Philosophy />
      <Impact />
      <Questions />
      <Writing />
      <ClientBelt clients={clients} />
    </HomeMotion>
  );
}
