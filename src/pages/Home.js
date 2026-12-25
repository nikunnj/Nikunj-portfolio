import { useEffect } from "react";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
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
        document.title = "Nikunj Mistri — Marketing × Business × Creativity";
    }, []);

    return (
        <main>
            <Hero />
            <div className="relative z-20 overflow-hidden py-6 -my-3">
                <div className="rotate-[-1.2deg] scale-[1.03] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)]">
                    <div className="bg-[#1D4DFF] text-white border-y-[3px] border-[#111827]">
                        <Marquee items={hero.marquee} />
                    </div>
                </div>
            </div>
            <About />
            <Projects />
            <Exploring />
            <Initiatives />
            <Experience />
            <Ideas />
            <Skills />
            <Contact />
        </main>
    );
}
