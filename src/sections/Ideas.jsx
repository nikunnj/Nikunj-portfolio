import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { posts } from "../data/content";
import { Reveal, SectionHeading } from "../components/Reveal";

export default function Ideas() {
    return (
        <section id="ideas" className="relative bg-[#111827] text-[#F5F3EF]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeading
                        label="IDEAS & OBSERVATIONS"
                        title={["A notebook,", "in public."]}
                    />
                    <Reveal delay={0.2}>
                        <p className="max-w-sm text-[#F5F3EF]/60 leading-relaxed lg:text-right">
                            Marketing breakdowns, business observations and personal
                            learnings — written to be argued with.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 border-t border-white/10">
                    {posts.map((post, i) => (
                        <Reveal key={post.slug} delay={i * 0.06}>
                            <Link
                                to={`/insights/${post.slug}`}
                                data-testid="insights-article-card"
                                className="group grid sm:grid-cols-[110px_1fr_auto] items-start gap-4 sm:gap-8 py-8 border-b border-white/10 transition-colors duration-300 hover:bg-white/[0.04] px-2 sm:px-4 rounded-lg"
                            >
                                <div className="font-mono-x text-[10px] tracking-[0.2em] text-[#F5F3EF]/45 leading-relaxed">
                                    {String(i + 1).padStart(2, "0")}
                                    <br />
                                    {post.readTime.toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-serif-edit italic text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight transition-colors duration-300 group-hover:text-[#FF8A3D]">
                                        {post.title}
                                    </h3>
                                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#F5F3EF]/60">
                                        {post.dek}
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {post.tags.map((t) => (
                                            <span key={t} className="font-mono-x text-[10px] tracking-[0.15em] uppercase rounded-full border border-white/15 px-3 py-1 text-[#F5F3EF]/55">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <span className="hidden sm:flex w-12 h-12 rounded-full border border-white/20 items-center justify-center transition-all duration-300 group-hover:bg-[#FF8A3D] group-hover:border-[#FF8A3D]">
                                    <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
                                </span>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
