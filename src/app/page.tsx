import type { ComponentType } from "react";
import { sections, type SectionId } from "@/data/sections";
import Chrome from "@/components/layout/Chrome";
import Motion from "@/components/layout/Motion";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import ClientWork from "@/components/sections/ClientWork";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import About from "@/components/sections/About";
import Beyond from "@/components/sections/Beyond";
import Contact from "@/components/sections/Contact";

/** Which component renders each section. The order comes from src/data/sections.ts. */
const components: Record<SectionId, ComponentType> = {
  work: Work,
  clients: ClientWork,
  experience: Experience,
  skills: Skills,
  about: About,
  beyond: Beyond,
  contact: Contact,
};

export default function Home() {
  return (
    <>
      <Chrome />
      <main id="content">
        <Hero />
        {sections.map(({ id }) => {
          const Section = components[id];
          return <Section key={id} />;
        })}
      </main>
      <Motion />
    </>
  );
}
