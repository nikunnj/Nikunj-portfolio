import { experience } from "../data/content";
import { Reveal, SectionHeading } from "../components/Reveal";

const badgeStyle = {
    ONGOING: "bg-[#1D4DFF] text-white",
    INTERNSHIP: "bg-[#FF8A3D] text-[#111827]",
    "PRIOR ROLE": "border border-[#111827]/25 text-[#111827]",
};

export default function Experience() {
    return (
        <section id="experience" className="relative bg-[#F5F3EF] text-[#111827]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-28">
                            <SectionHeading label={experience.label} title={experience.title} dark={false} />
                            <Reveal delay={0.25}>
                                <p className="mt-8 max-w-xs text-[#111827]/60 leading-relaxed">
                                    No invented dates or inflated titles — just the honest
                                    sequence of a career being built.
                                </p>
                            </Reveal>
                        </div>
                    </div>

                    <div className="lg:col-span-8">
                        <div className="relative border-l-2 border-[#111827]/10 pl-8 sm:pl-12 space-y-14">
                            {experience.timeline.map((t, i) => (
                                <Reveal key={t.title} delay={i * 0.1}>
                                    <div data-testid="experience-timeline-card" className="relative">
                                        <span className="absolute -left-[42px] sm:-left-[58px] top-1.5 w-4 h-4 rounded-full bg-[#1D4DFF] ring-4 ring-[#F5F3EF]" />
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#111827]/45">
                                                {t.type}
                                            </span>
                                            <span className={`font-mono-x text-[10px] tracking-[0.2em] font-bold px-3 py-1 rounded-full ${badgeStyle[t.badge]}`}>
                                                {t.badge}
                                            </span>
                                        </div>
                                        <h3 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight">
                                            {t.title}
                                        </h3>
                                        <p className="mt-1.5 font-serif-edit italic text-lg text-[#1D4DFF]">
                                            {t.org}
                                        </p>
                                        <ul className="mt-5 space-y-2.5">
                                            {t.points.map((pt) => (
                                                <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-[#111827]/70">
                                                    <span className="mt-[9px] w-1.5 h-1.5 shrink-0 bg-[#FF8A3D]" />
                                                    {pt}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
