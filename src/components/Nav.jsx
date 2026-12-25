import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { nav } from "../data/content";
import { scrollToId } from "./Chrome";

export default function Nav() {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const onHome = location.pathname === "/";

    const go = (hash) => {
        setOpen(false);
        if (onHome) scrollToId(hash);
        else navigate(`/#${hash}`);
    };

    return (
        <>
            <header className="fixed top-0 inset-x-0 z-50">
                <div className="backdrop-blur-md bg-[#111827]/85 border-b border-white/10">
                    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 h-16 flex items-center justify-between">
                        <Link
                            to="/"
                            data-testid="nav-brand-logo"
                            className="flex items-center gap-3 group"
                            onClick={(e) => {
                                if (onHome) {
                                    e.preventDefault();
                                    if (window.__lenis)
                                        window.__lenis.scrollTo(0);
                                    else window.scrollTo(0, 0);
                                }
                            }}
                        >
                            <Logo className="transition-transform duration-300 group-hover:rotate-[-8deg]" />
                            <span className="font-bold tracking-tight text-[#F5F3EF] text-sm">
                                NIKUNJ MISTRI
                            </span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-8">
                            {nav.map((n) => (
                                <button
                                    key={n.hash}
                                    data-testid="nav-link-item"
                                    onClick={() => go(n.hash)}
                                    className="text-[13px] font-medium tracking-wide text-[#F5F3EF]/70 hover:text-[#F5F3EF] transition-colors relative group"
                                >
                                    {n.label}
                                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#FF8A3D] transition-all duration-300 group-hover:w-full" />
                                </button>
                            ))}
                            <button
                                data-testid="nav-contact-cta"
                                onClick={() => go("contact")}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF8A3D] text-[#111827] text-[13px] font-bold px-5 py-2 hover:bg-[#F5F3EF] transition-colors duration-300"
                            >
                                Let's Talk
                                <ArrowUpRight size={15} strokeWidth={2.5} />
                            </button>
                        </nav>

                        <button
                            data-testid="nav-mobile-toggle"
                            className="md:hidden text-[#F5F3EF] p-2"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[65] bg-[#111827] flex flex-col"
                        initial={{ opacity: 0, y: -24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -24 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
                            <Logo />
                            <button
                                data-testid="nav-mobile-close"
                                className="text-[#F5F3EF] p-2"
                                onClick={() => setOpen(false)}
                                aria-label="Close menu"
                            >
                                <X size={26} />
                            </button>
                        </div>
                        <div className="flex-1 flex flex-col justify-center px-8 gap-2">
                            {nav.map((n, i) => (
                                <motion.button
                                    key={n.hash}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.08 + i * 0.06 }}
                                    onClick={() => go(n.hash)}
                                    className="text-left text-4xl font-extrabold tracking-tight text-[#F5F3EF] py-3 border-b border-white/10 flex items-center justify-between"
                                >
                                    {n.label}
                                    <ArrowUpRight className="text-[#FF8A3D]" />
                                </motion.button>
                            ))}
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.08 + nav.length * 0.06 }}
                                onClick={() => go("contact")}
                                className="mt-8 rounded-full bg-[#1D4DFF] text-white text-lg font-bold px-8 py-4 w-max"
                            >
                                Let's Talk
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
