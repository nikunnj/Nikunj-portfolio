import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { exploring } from "../data/content";
import { Reveal, EASE } from "../components/Reveal";

export default function Exploring() {
    const [open, setOpen] = useState("marketing");

    return (
        <section id="exploring" className="relative bg-[#F5F3EF] text-[#111827]">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-24 lg:py-32">
                <Reveal>
                    <p className="font-mono-x text-[11px] tracking-[0.28em] uppercase text-[#111827]/50">
                        {exploring.label}
                    </p>
                </Reveal>
                <Reveal delay={0.1}>
                    <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02]">
                        {exploring.title[0]}
                        <span className="block font-serif-edit italic font-medium text-[#1D4DFF]">
                            {exploring.title[1]}
                        </span>
                    </h2>
                </Reveal>

                <div className="mt-14 border-t-2 border-[#111827]/10">
                    {exploring.pillars.map((p, i) => {
                        const isOpen = open === p.id;
                        return (
                            <Reveal key={p.id} delay={i * 0.08}>
                                <div className="border-b border-[#111827]/10">
                                    <button
                                        data-testid="exploration-pillar-tab"
                                        onClick={() => setOpen(isOpen ? null : p.id)}
                                        className="w-full flex items-center gap-6 sm:gap-10 py-7 sm:py-9 text-left group"
                                    >
                                        <span className="font-mono-x text-xs sm:text-sm text-[#FF8A3D] tracking-[0.2em]">
                                            {p.index}
                                        </span>
                                        <span className="flex-1 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#1D4DFF]">
                                            {p.title}
                                        </span>
                                        <motion.span
                                            animate={{ rotate: isOpen ? 45 : 0 }}
                                            transition={{ duration: 0.3, ease: EASE }}
                                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-300 ${
                                                isOpen ? "bg-[#1D4DFF] border-[#1D4DFF] text-white" : "border-[#111827]/25 text-[#111827]"
                                            }`}
                                        >
                                            <Plus size={20} />
                                        </motion.span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.5, ease: EASE }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pb-9 pl-0 sm:pl-[4.5rem] max-w-3xl">
                                                    <p className="font-mono-x text-[11px] tracking-[0.18em] uppercase text-[#1D4DFF] font-bold">
                                                        {p.tags}
                                                    </p>
                                                    <p className="mt-4 text-lg leading-relaxed text-[#111827]/75">
                                                        {p.body}
                                                    </p>
                                                    <p className="mt-5 font-mono-x text-[11px] tracking-[0.15em] text-[#111827]/50 border-l-2 border-[#FF8A3D] pl-4">
                                                        {p.note}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
