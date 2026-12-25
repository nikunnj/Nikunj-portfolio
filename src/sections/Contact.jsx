import { toast } from "sonner";
import { ArrowUpRight, Copy, Download, Mail } from "lucide-react";
import { profile, contact, hero } from "../data/content";
import { Reveal } from "../components/Reveal";
import Clock from "../components/Clock";
import Logo from "../components/Logo";

export default function Contact() {
    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            toast.success(`Email copied to clipboard — ${profile.email}`);
        } catch {
            toast.error("Couldn't copy — the email is " + profile.email);
        }
    };

    return (
        <section id="contact" className="relative bg-[#0B0F17] text-[#F5F3EF] overflow-hidden">
            <div className="absolute -bottom-40 right-0 w-[600px] h-[600px] glow-blue rounded-full opacity-60" aria-hidden="true" />
            <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 pt-24 lg:pt-32 pb-10">
                <Reveal>
                    <p className="font-mono-x text-[11px] tracking-[0.28em] uppercase text-[#F5F3EF]/50">
                        {contact.label}
                    </p>
                </Reveal>
                <h2 className="mt-6 font-extrabold tracking-[-0.03em] leading-[0.9] text-[clamp(3.5rem,10vw,8.5rem)]">
                    <Reveal delay={0.05} y={50}>
                        <span className="block">{contact.title[0]}</span>
                    </Reveal>
                    <Reveal delay={0.15} y={50}>
                        <span className="block">
                            {contact.title[1]}
                            <span className="text-[#FF8A3D]">.</span>
                        </span>
                    </Reveal>
                </h2>

                <Reveal delay={0.2}>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#F5F3EF]/70">
                        {contact.intro}
                    </p>
                </Reveal>

                <Reveal delay={0.25}>
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <a
                            data-testid="contact-email-button"
                            href={`mailto:${profile.email}?subject=Hello%20Nikunj%20—%20from%20your%20portfolio`}
                            className="inline-flex items-center gap-2 rounded-full bg-[#1D4DFF] text-white font-bold px-7 py-3.5 hover:bg-[#F5F3EF] hover:text-[#111827] transition-colors duration-300"
                        >
                            <Mail size={17} />
                            Write me an email
                        </a>
                        <button
                            data-testid="copy-email-action-button"
                            onClick={copyEmail}
                            className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EF]/25 font-bold px-7 py-3.5 hover:border-[#FF8A3D] hover:text-[#FF8A3D] transition-colors duration-300"
                        >
                            <Copy size={16} />
                            Copy email
                        </button>
                        <a
                            data-testid="resume-download-action-button"
                            href={profile.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="inline-flex items-center gap-2 rounded-full bg-[#FF8A3D] text-[#111827] font-bold px-7 py-3.5 hover:bg-[#F5F3EF] transition-colors duration-300"
                        >
                            <Download size={16} />
                            Download résumé
                        </a>
                    </div>
                </Reveal>

                <Reveal delay={0.3}>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            data-testid="contact-linkedin-link"
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-[#1D4DFF] hover:bg-[#1D4DFF] transition-colors duration-300"
                        >
                            LinkedIn
                            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
                        </a>
                        <a
                            data-testid="contact-instagram-link"
                            href={profile.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold hover:border-[#FF8A3D] hover:bg-[#FF8A3D] hover:text-[#111827] transition-colors duration-300"
                        >
                            Instagram
                            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
                        </a>
                        <span className="font-mono-x text-[10px] tracking-[0.18em] text-[#F5F3EF]/40 uppercase w-full sm:w-auto">
                            {contact.ctaNote}
                        </span>
                    </div>
                </Reveal>

                <footer className="mt-24 border-t border-white/10 pt-8 pb-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                            <Logo />
                            <div>
                                <p className="font-bold tracking-tight">{profile.name}</p>
                                <p className="font-mono-x text-[10px] tracking-[0.2em] text-[#F5F3EF]/45 uppercase">
                                    {profile.location}
                                </p>
                            </div>
                        </div>
                        <p className="font-mono-x text-[10px] tracking-[0.25em] text-[#F5F3EF]/45 uppercase">
                            {hero.subheading.join(" × ")}
                        </p>
                        <div className="flex items-center gap-4 font-mono-x text-[10px] tracking-[0.2em] text-[#F5F3EF]/45">
                            <Clock />
                            <span>© {new Date().getFullYear()}</span>
                        </div>
                    </div>
                </footer>
            </div>
        </section>
    );
}
