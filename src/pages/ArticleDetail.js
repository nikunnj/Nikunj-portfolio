import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { posts } from "../data/content";
import { Reveal } from "../components/Reveal";

export default function ArticleDetail() {
    const { slug } = useParams();
    const idx = posts.findIndex((p) => p.slug === slug);
    const post = posts[idx];

    useEffect(() => {
        if (post) document.title = `${post.title} — Nikunj Mistri`;
    }, [post]);

    if (!post) return <Navigate to="/" replace />;

    const next = posts[(idx + 1) % posts.length];

    return (
        <main className="bg-[#111827] text-[#F5F3EF]">
            <div className="mx-auto max-w-3xl px-5 sm:px-8 pt-28 lg:pt-36 pb-24">
                <Reveal>
                    <Link
                        to="/#ideas"
                        data-testid="article-back-link"
                        className="inline-flex items-center gap-2 font-mono-x text-[11px] tracking-[0.25em] uppercase text-[#F5F3EF]/55 hover:text-[#FF8A3D] transition-colors"
                    >
                        <ArrowLeft size={15} />
                        All Ideas
                    </Link>
                </Reveal>

                <Reveal delay={0.08}>
                    <div className="mt-10 flex flex-wrap gap-2">
                        {post.tags.map((t) => (
                            <span key={t} className="font-mono-x text-[10px] tracking-[0.15em] uppercase rounded-full border border-white/15 px-3.5 py-1.5 text-[#F5F3EF]/60">
                                {t}
                            </span>
                        ))}
                        <span className="font-mono-x text-[10px] tracking-[0.15em] uppercase rounded-full border border-[#FF8A3D]/50 px-3.5 py-1.5 text-[#FF8A3D]">
                            {post.readTime}
                        </span>
                    </div>
                </Reveal>

                <Reveal delay={0.14}>
                    <h1 className="mt-8 font-serif-edit italic text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
                        {post.title}
                    </h1>
                </Reveal>

                <Reveal delay={0.2}>
                    <p className="mt-6 text-lg text-[#F5F3EF]/60 leading-relaxed">{post.dek}</p>
                </Reveal>

                <div className="mt-12 space-y-7">
                    {post.body.map((para, i) => (
                        <Reveal key={i} delay={Math.min(i * 0.05, 0.2)}>
                            <p className="text-lg leading-relaxed text-[#F5F3EF]/80">{para}</p>
                        </Reveal>
                    ))}
                </div>

                <Reveal>
                    <blockquote className="my-14 border-y-2 border-[#1D4DFF] py-10">
                        <p className="font-serif-edit italic text-2xl sm:text-3xl leading-snug text-[#F5F3EF]">
                            “{post.pullQuote}”
                        </p>
                    </blockquote>
                </Reveal>

                <Reveal>
                    <div className="rounded-2xl border border-[#1D4DFF]/40 bg-[#1D4DFF]/10 p-7 sm:p-9">
                        <p className="font-mono-x text-[10px] tracking-[0.25em] uppercase text-[#1D4DFF] font-bold">
                            TAKEAWAYS
                        </p>
                        <ul className="mt-5 space-y-3">
                            {post.takeaways.map((t) => (
                                <li key={t} className="flex gap-3 text-base leading-relaxed text-[#F5F3EF]/85">
                                    <span className="mt-[10px] w-1.5 h-1.5 shrink-0 bg-[#FF8A3D]" />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <Reveal className="mt-16">
                    <Link
                        to={`/insights/${next.slug}`}
                        data-testid="article-next-link"
                        className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-7 hover:border-[#FF8A3D]/60 transition-colors duration-300"
                    >
                        <div>
                            <p className="font-mono-x text-[10px] tracking-[0.25em] uppercase text-[#F5F3EF]/45">
                                NEXT IDEA
                            </p>
                            <p className="mt-2 font-serif-edit italic text-xl sm:text-2xl">
                                {next.title}
                            </p>
                        </div>
                        <ArrowUpRight size={22} className="text-[#FF8A3D] transition-transform duration-300 group-hover:rotate-45" />
                    </Link>
                </Reveal>
            </div>
        </main>
    );
}
