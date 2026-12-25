import { useEffect } from "react";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import DecapSections from "../sections/DecapSections";
import Exploring from "../sections/Exploring";
import Initiatives from "../sections/Initiatives";
import Experience from "../sections/Experience";
import Ideas from "../sections/Ideas";
import Skills from "../sections/Skills";
import Contact from "../sections/Contact";
import Marquee from "../components/Marquee";
import { hero } from "../data/content";

export default function Home() {
  useEffect(() => {
    document.title = "Nikunj Mistri — Marketing & Business";
  }, []);

  return (
    <main>
      <Hero />
      <div className="relative z-20 overflow-hidden py-6">
        <div className="rotate-[-1.2deg] scale-[1.03]">
          <div className="bg-[#1D4DFF] text-white">
            <Marquee items={hero.marquee} />
          </div>
        </div>
      </div>
      <About />
      <Projects />
      <DecapSections />
      <Exploring />
      <Initiatives />
      <Experience />
      <Ideas />
      <Skills />
      <Contact />
    </main>
  );
}