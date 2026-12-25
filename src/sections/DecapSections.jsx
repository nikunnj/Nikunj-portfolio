import caseStudies from "../data/caseStudies.json";
import projects from "../data/projects.json";
import strategies from "../data/strategies.json";

function Block({ id, title, items, textKey }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-4xl font-bold">{title}</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.slug} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            {item.image && <img src={item.image} alt={item.title} className="mb-4 rounded-xl" />}
            <p className="text-xs uppercase tracking-widest opacity-60">{item.category}</p>
            <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
            {item.tagline && <p className="mt-1 opacity-80">{item.tagline}</p>}
            <p className="mt-3 opacity-80">{item[textKey]}</p>
            {item.results && <p className="mt-3 font-medium">{item.results}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

export default function DecapSections() {
  return (
    <>
      <Block id="case-studies" title="Case Studies" items={caseStudies.items} textKey="blurb" />
      <Block id="projects-decap" title="Projects" items={projects.items} textKey="blurb" />
      <Block id="strategies" title="Strategies" items={strategies.items} textKey="summary" />
    </>
  );
}