import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export function MaskedLine({ children, delay = 0, className = "" }) {
    return (
        <span className={`block overflow-hidden ${className}`}>
            <motion.span
                className="block will-change-transform"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: EASE, delay }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export function Reveal({ children, delay = 0, y = 36, className = "" }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

export function SectionHeading({ label, title, dark = true, className = "" }) {
    const ink = dark ? "text-[#F5F3EF]" : "text-[#111827]";
    const muted = dark ? "text-[#F5F3EF]/50" : "text-[#111827]/50";
    return (
        <div className={className}>
            <Reveal>
                <p className={`font-mono-x text-[11px] tracking-[0.28em] uppercase ${muted}`}>
                    {label}
                </p>
            </Reveal>
            <h2 className={`mt-4 font-extrabold tracking-tight leading-[1.02] text-4xl sm:text-5xl lg:text-6xl ${ink}`}>
                {title.map((line, i) => (
                    <span key={i} className="block">
                        {line}
                    </span>
                ))}
            </h2>
        </div>
    );
}
