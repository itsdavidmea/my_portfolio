import Chrome from "@/components/layout/Chrome";
import Motion from "@/components/layout/Motion";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Beyond from "@/components/sections/Beyond";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Chrome />
      <main id="content">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
