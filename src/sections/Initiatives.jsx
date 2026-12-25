import { ArrowUpRight } from "lucide-react";
import { initiatives } from "../data/content";
import { Reveal, SectionHeading } from "../components/Reveal";

export default function Initiatives() {
    return (
        <section id="initiatives" className="relative bg-[#111827] text-[#F5F3EF]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeading label={initiatives.label} title={initiatives.title} />
                    <Reveal delay={0.2}>
                        <p className="max-w-md text-[#F5F3EF]/60 leading-relaxed lg:text-right">
                            {initiatives.intro}
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 border-t border-white/10">
                    {initiatives.items.map((item, i) => (
                        <Reveal key={item.index} delay={i * 0.06}>
                            <div
                                data-testid="initiative-row"
                                className="group grid grid-cols-[auto_1fr_auto] sm:grid-cols-[70px_1fr_170px_50px] items-center gap-4 sm:gap-8 py-7 border-b border-white/10 transition-colors duration-300 hover:bg-white/[0.04] px-2 sm:px-4 rounded-lg"
                            >
                                <span className="font-mono-x text-xs text-[#FF8A3D] tracking-[0.2em]">
                                    {item.index}
                                </span>
                                <div>
                                    <h3 className="text-xl sm:text-3xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-1.5">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#F5F3EF]/60">
                                        {item.desc}
                                    </p>
                                    <span className="mt-3 inline-block sm:hidden font-mono-x text-[10px] tracking-[0.2em] text-[#F5F3EF]/45">
                                        {item.type}
                                    </span>
                                </div>
                                <span className="hidden sm:block font-mono-x text-[10px] tracking-[0.2em] text-[#F5F3EF]/45">
                                    {item.type}
                                </span>
                                <ArrowUpRight
                                    size={20}
                                    className="hidden sm:block text-[#F5F3EF]/40 transition-all duration-300 group-hover:text-[#FF8A3D] group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
