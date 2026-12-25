import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile, hero } from "../data/content";
import { MaskedLine, EASE } from "../components/Reveal";
import Clock from "../components/Clock";
import { scrollToId } from "../components/Chrome";

function PortraitFrame() {
    const ref = useRef(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
    const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 18 });

    return (
        <motion.div
            data-testid="hero-portrait-image"
            ref={ref}
            onMouseMove={(e) => {
                const r = ref.current.getBoundingClientRect();
                mx.set((e.clientX - r.left) / r.width - 0.5);
                my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => {
                mx.set(0);
                my.set(0);
            }}
            className="relative"
            style={{ perspective: 900 }}
        >
            {/* offset blue frame behind */}
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#1D4DFF] rounded-2xl" aria-hidden="true" />
            <motion.div
                style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
                className="relative aspect-[4/5] w-full rounded-2xl border border-white/15 bg-[#0B0F17] overflow-hidden"
            >
                {profile.portrait ? (
                    <img
                        src={profile.portrait}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col justify-between p-6 bg-grid-dark">
                        <div className="flex justify-between items-start">
                            <span className="font-mono-x text-[10px] tracking-[0.25em] text-[#F5F3EF]/50">
                                PORTRAIT / 01
                            </span>
                            <span className="w-3 h-3 rounded-full bg-[#FF8A3D]" />
                        </div>
                        <div className="flex-1 flex items-center justify-center">
                            <span className="font-extrabold tracking-tight text-[7rem] sm:text-[8.5rem] leading-none text-stroke-paper select-none">
                                NM
                            </span>
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="font-mono-x text-[10px] tracking-[0.2em] text-[#F5F3EF]/50">
                                {profile.coords}
                            </span>
                            <span className="font-mono-x text-[10px] tracking-[0.2em] text-[#FF8A3D]">
                                PHOTO ON ITS WAY
                            </span>
                        </div>
                    </div>
                )}
            </motion.div>
            <div className="absolute -bottom-5 -left-3 bg-[#FF8A3D] text-[#111827] font-mono-x text-[10px] sm:text-[11px] font-bold tracking-[0.18em] px-4 py-2 rounded-full rotate-[-4deg] shadow-lg">
                {hero.badge} ✦
            </div>
        </motion.div>
    );
}

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const yName = useTransform(scrollYProgress, [0, 1], [0, -70]);
    const yFrame = useTransform(scrollYProgress, [0, 1], [0, 60]);

    return (
        <section ref={ref} id="top" className="relative bg-[#111827] text-[#F5F3EF] overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark" aria-hidden="true" />
            <div className="absolute -top-40 -right-40 w-[700px] h-[700px] glow-blue rounded-full" aria-hidden="true" />
            <div className="absolute bottom-0 -left-40 w-[420px] h-[420px] glow-orange rounded-full" aria-hidden="true" />

            <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 pt-28 lg:pt-36 pb-10">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    <motion.div className="lg:col-span-7" style={{ y: yName }}>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="font-mono-x text-[10px] sm:text-[11px] tracking-[0.28em] text-[#F5F3EF]/60 uppercase"
                        >
                            {hero.eyebrow}
                        </motion.p>

                        <h1 data-testid="hero-main-headline" className="mt-6 font-extrabold tracking-[-0.03em] leading-[0.88] text-[clamp(3.8rem,10.5vw,9rem)]">
                            <MaskedLine delay={0.15}>{profile.firstName}</MaskedLine>
                            <MaskedLine delay={0.28}>
                                <span className="text-stroke-paper">{profile.lastName}</span>
                                <span className="text-[#FF8A3D]">.</span>
                            </MaskedLine>
                        </h1>

                        <div className="mt-8 space-y-1">
                            {hero.headlineLines.map((line, i) => (
                                <MaskedLine key={line} delay={0.55 + i * 0.14}>
                                    <span className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">
                                        {i === 1 ? (
                                            <span className="font-serif-edit italic font-medium text-[#F5F3EF]/90">{line}</span>
                                        ) : (
                                            line
                                        )}
                                    </span>
                                </MaskedLine>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
                            className="mt-6 flex flex-wrap items-center gap-2 font-mono-x text-[11px] sm:text-xs tracking-[0.2em] uppercase"
                        >
                            <span className="text-[#1D4DFF] bg-[#F5F3EF] px-3 py-1.5 rounded-full font-bold">{hero.subheading[0]}</span>
                            <span className="text-[#FF8A3D] text-base">×</span>
                            <span className="text-[#1D4DFF] bg-[#F5F3EF] px-3 py-1.5 rounded-full font-bold">{hero.subheading[1]}</span>
                            <span className="text-[#FF8A3D] text-base">×</span>
                            <span className="text-[#1D4DFF] bg-[#F5F3EF] px-3 py-1.5 rounded-full font-bold">{hero.subheading[2]}</span>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: EASE, delay: 1.2 }}
                            className="mt-6 max-w-xl text-[#F5F3EF]/70 text-base sm:text-lg leading-relaxed"
                        >
                            {hero.description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: EASE, delay: 1.3 }}
                            className="mt-9 flex flex-wrap items-center gap-4"
                        >
                            <button
                                data-testid="hero-explore-work-button"
                                onClick={() => scrollToId("work")}
                                className="group inline-flex items-center gap-2 rounded-full bg-[#1D4DFF] text-white font-bold px-7 py-3.5 hover:bg-[#F5F3EF] hover:text-[#111827] transition-colors duration-300"
                            >
                                Explore My Work
                                <ArrowDown size={17} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                            </button>
                            <button
                                data-testid="hero-contact-button"
                                onClick={() => scrollToId("contact")}
                                className="group inline-flex items-center gap-2 rounded-full border border-[#F5F3EF]/30 text-[#F5F3EF] font-bold px-7 py-3.5 hover:border-[#FF8A3D] hover:text-[#FF8A3D] transition-colors duration-300"
                            >
                                Get in Touch
                                <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                        </motion.div>
                    </motion.div>

                    <motion.div className="lg:col-span-5 max-w-sm lg:max-w-none w-full mx-auto lg:ml-auto" style={{ y: yFrame }}>
                        <motion.div
                            initial={{ opacity: 0, y: 40, rotate: 2 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
                        >
                            <PortraitFrame />
                        </motion.div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6, duration: 0.8 }}
                    className="mt-16 lg:mt-20 border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-3 font-mono-x text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#F5F3EF]/50"
                >
                    <span>BASED IN — {profile.location.toUpperCase()}</span>
                    <Clock />
                    <span className="flex items-center gap-2">
                        SCROLL
                        <ArrowDown size={13} className="animate-bounce text-[#FF8A3D]" />
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
