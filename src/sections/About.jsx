import { profile, about } from "../data/content";
import { Reveal } from "../components/Reveal";

export default function About() {
    return (
        <section id="about" className="relative bg-[#F5F3EF] text-[#111827]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <Reveal>
                                <p className="font-mono-x text-[11px] tracking-[0.28em] uppercase text-[#111827]/50">
                                    {about.label}
                                </p>
                            </Reveal>
                            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02]">
                                <Reveal delay={0.1}>
                                    <span className="block">{about.title[0]}</span>
                                </Reveal>
                                <Reveal delay={0.2}>
                                    <span className="block font-serif-edit italic font-medium text-[#1D4DFF]">
                                        {about.title[1]}
                                    </span>
                                </Reveal>
                            </h2>
                            <Reveal delay={0.3}>
                                <div className="mt-8 inline-flex items-center gap-3 border border-[#111827]/15 rounded-full px-5 py-2.5">
                                    <span className="w-2 h-2 rounded-full bg-[#FF8A3D] animate-pulse" />
                                    <span className="font-mono-x text-[11px] tracking-[0.18em] uppercase">
                                        {profile.role}
                                    </span>
                                </div>
                            </Reveal>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        {about.paragraphs.map((p, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <p className="text-lg sm:text-xl leading-relaxed text-[#111827]/75 mb-7">
                                    {i === 0 ? (
                                        <>
                                            <span className="float-left font-serif-edit italic text-6xl sm:text-7xl leading-[0.8] pr-3 pt-1 text-[#1D4DFF]">
                                                {p.charAt(0)}
                                            </span>
                                            {p.slice(1)}
                                        </>
                                    ) : (
                                        p
                                    )}
                                </p>
                            </Reveal>
                        ))}

                        <Reveal delay={0.15}>
                            <div className="mt-10 flex flex-wrap gap-2.5">
                                {about.interests.map((tag) => (
                                    <span
                                        key={tag}
                                        data-testid="about-interest-chip"
                                        className="rounded-full border border-[#111827]/15 bg-white px-4 py-2 text-sm font-semibold transition-all duration-300 hover:bg-[#1D4DFF] hover:text-white hover:border-[#1D4DFF] cursor-default"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <div className="mt-12 grid sm:grid-cols-2 gap-x-8 border-t-2 border-[#111827]/10">
                                {about.quickFacts.map((f) => (
                                    <div key={f.k} className="border-b border-[#111827]/10 py-5">
                                        <p className="font-mono-x text-[10px] tracking-[0.25em] text-[#FF8A3D] font-bold">
                                            {f.k}
                                        </p>
                                        <p className="mt-2 font-bold tracking-tight text-base sm:text-lg">
                                            {f.v}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
