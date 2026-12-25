import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/content";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project ? `${project.title} — Nikunj Mistri` : "Project — Nikunj Mistri";
  }, [project]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-24">
        <h1 className="text-4xl font-bold">Project not found</h1>
        <Link to="/" className="mt-6 inline-block underline">Back home</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <Link to="/" className="opacity-70 hover:opacity-100">← Back</Link>
      <p className="mt-10 text-sm uppercase tracking-widest opacity-60">
        {project.index} · {project.category}
      </p>
      <h1 className="mt-4 text-5xl font-bold">{project.title}</h1>
      <p className="mt-4 text-xl opacity-80">{project.tagline}</p>
      <p className="mt-6 text-lg opacity-90">{project.blurb}</p>
      {project.tags && (
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/30 px-4 py-1 text-xs uppercase tracking-widest">
              {tag}
            </span>
          ))}
        </div>
      )}

      {project.overview && (
        <section className="mt-14">
          <h2 className="text-3xl font-bold">Overview</h2>
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed opacity-90">{project.overview}</p>
        </section>
      )}

      {project.objective && (
        <section className="mt-12">
          <h2 className="text-3xl font-bold">Objective</h2>
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed opacity-90">{project.objective}</p>
        </section>
      )}

      {project.method && (
        <section className="mt-12">
          <h2 className="text-3xl font-bold">How I approached it</h2>
          <div className="mt-6 space-y-6">
            {project.method.map((m, i) => (
              <div key={m.step} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-orange-400">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-2xl font-semibold">{m.step}</h3>
                <p className="mt-3 leading-relaxed opacity-90">{m.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.learnings && (
        <section className="mt-12">
          <h2 className="text-3xl font-bold">What I'm learning</h2>
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed opacity-90">
            {Array.isArray(project.learnings) ? project.learnings.join("\n\n") : project.learnings}
          </p>
        </section>
      )}

      {project.takeaway && (
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold">Key takeaway</h2>
          <p className="mt-4 text-lg leading-relaxed opacity-90">{project.takeaway}</p>
        </section>
      )}
    </main>
  );
}