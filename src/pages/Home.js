import { useEffect } from "react";
import Hero from "../sections/Hero";
import Marquee from "../components/Marquee";
import { hero } from "../data/content";
import About from "../sections/About";
import Projects from "../sections/Projects";
import DecapSections from "../sections/DecapSections";
import Exploring from "../sections/Exploring";
import Experience from "../sections/Experience";
import Ideas from "../sections/Ideas";
import Initiatives from "../sections/Initiatives";
import Skills from "../sections/Skills";
import Contact from "../sections/Contact";
import Services from "../sections/Services";
import Featured from "../sections/Featured";
export default function Home() {
  useEffect(() => {
    document.title = "Nikunj Mistri — Marketing & Business";
  }, []);

  return (
    <main>
      <Hero />
      <Marquee items={hero.marquee} />
      <About />
      <Projects />
      <DecapSections />
      <Featured />
      <Exploring />
      <Experience />
      <Ideas />
      <Initiatives />
      <Skills />
      <Services />
      <Contact />
    </main>
  );
}   