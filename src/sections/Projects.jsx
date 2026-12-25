import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, projectImages, projectCategories } from "../data/content";
import { Reveal, SectionHeading, EASE } from "../components/Reveal";

function catKey(p) {
    const c = p.category.toLowerCase();
    if (c.includes("consumer")) return "Consumer Behaviour";
    if (c.includes("brand")) return "Brand Strategy";
    if (c.includes("performance")) return "Performance";
    return "Social & Digital";
}

function Card({ p, wide = false }) {
    return (
        <Link
            to={`/project/${p.slug}`}
            data-testid="featured-project-card"
            className={`group flex flex-col h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:border-[#1D4DFF]/60 transition-colors duration-500 ${
                wide ? "lg:flex-row" : ""
            }`}
        >
            <div className={`overflow-hidden ${wide ? "lg:w-5/12" : ""}`}>
                <img
                    src={projectImages[p.slug]}
                    alt={p.title}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                        wide ? "h-56 lg:h-full" : "h-52 sm:h-60"
                    }`}
                />
            </div>
            <div className="flex flex-col flex-1 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                    <span className="font-mono-x text-xs text-[#FF8A3D] tracking-[0.2em]">{p.index}</span>
                    <span className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-[#1D4DFF] group-hover:border-[#1D4DFF]">
                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                </div>
                <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    {p.title}
                </h3>
                <p className="mt-2 font-mono-x text-[10px] tracking-[0.2em] uppercase text-[#F5F3EF]/50">
                    {p.category}
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#F5F3EF]/65 flex-1">{p.blurb}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                        <span key={t} className="font-mono-x text-[10px] tracking-[0.15em] uppercase rounded-full border border-white/15 px-3 py-1 text-[#F5F3EF]/60">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}

export default function Projects() {
    const [cat, setCat] = useState("All");
    const shown = cat === "All" ? projects : projects.filter((p) => catKey(p) === cat);
    const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-12"];

    return (
        <section id="work" className="relative bg-[#111827] text-[#F5F3EF]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                    <SectionHeading
                        label="FEATURED PROJECTS"
                        title={["Research, teardowns", "and honest work."]}
                    />
                    <Reveal delay={0.2}>
                        <p className="max-w-sm text-[#F5F3EF]/60 leading-relaxed lg:text-right">
                            Five self-initiated case studies — framed exactly as they are:
                            student research and analysis, documented for the journey.
                        </p>
                    </Reveal>
                </div>

                <Reveal delay={0.15}>
                    <div className="mt-10 flex flex-wrap gap-2">
                        {projectCategories.map((c) => (
                            <button
                                key={c}
                                data-testid="project-category-filter"
                                onClick={() => setCat(c)}
                                className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-300 ${
                                    cat === c ? "text-white" : "text-[#F5F3EF]/55 hover:text-[#F5F3EF] border border-white/15"
                                }`}
                            >
                                {cat === c && (
                                    <motion.span
                                        layoutId="project-filter-pill"
                                        className="absolute inset-0 rounded-full bg-[#1D4DFF]"
                                        transition={{ duration: 0.4, ease: EASE }}
                                    />
                                )}
                                <span className="relative">{c}</span>
                            </button>
                        ))}
                    </div>
                </Reveal>

                <motion.div layout className="mt-12 grid lg:grid-cols-12 gap-6">
                    <AnimatePresence mode="popLayout">
                        {shown.map((p) => (
                            <motion.div
                                layout
                                key={p.slug}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.5, ease: EASE }}
                                className={spans[projects.indexOf(p)]}
                            >
                                <Card p={p} wide={projects.indexOf(p) === 4} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
