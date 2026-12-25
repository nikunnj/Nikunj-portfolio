import { skills } from "../data/content";
import { Reveal, SectionHeading } from "../components/Reveal";

export default function Skills() {
    return (
        <section id="skills" className="relative bg-[#F5F3EF] text-[#111827]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeading label={skills.label} title={skills.title} dark={false} />
                    <Reveal delay={0.2}>
                        <p className="max-w-sm text-[#111827]/60 leading-relaxed lg:text-right">
                            Tools I'm actively sharpening — honestly labelled at
                            student-and-rising level, not guru level.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {skills.groups.map((g, i) => (
                        <Reveal key={g.k} delay={i * 0.08} className="h-full">
                            <div className="h-full rounded-2xl border border-[#111827]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-18px_rgba(17,24,39,0.25)]">
                                <p className="font-mono-x text-[11px] tracking-[0.25em] font-bold text-[#1D4DFF]">
                                    {g.k}
                                </p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {g.items.map((item) => (
                                        <span
                                            key={item}
                                            data-testid="skill-competency-pill"
                                            className="rounded-full bg-[#F5F3EF] border border-[#111827]/10 px-3.5 py-1.5 text-[13px] font-semibold"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
