import { useState, useEffect } from "react";
import caseStudies from "../data/caseStudies.json";
import projects from "../data/projects.json";
import strategies from "../data/strategies.json";
import newsletter from "../data/newsletter.json";

const CATEGORIES = [
  "All",
  "Consumer Behaviour",
  "Brand Strategy",
  "Digital Marketing",
  "Social Media",
  "Business & Startups",
  "Creativity",
];

const items = [
  ...caseStudies.items.map((i) => ({ ...i, type: "Case Study", text: i.blurb })),
  ...projects.items.map((i) => ({ ...i, type: "Project", text: i.blurb })),
  ...strategies.items.map((i) => ({ ...i, type: "Strategy", text: i.summary })),
];

export default function DecapSections() {
  const [active, setActive] = useState("All");
  useEffect(() => {
  const handler = (e) => setActive(e.detail);
  window.addEventListener("filter-category", handler);
  return () => window.removeEventListener("filter-category", handler);
}, []);
  const shown = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <section id="case-studies" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-4xl font-bold">Case Studies, Research & Projects</h2>
      <div className="mt-8 flex flex-wrap gap-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full border px-5 py-2 text-sm transition ${
              active === cat
                ? "bg-white text-black border-white"
                : "border-white/30 text-white hover:border-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {shown.map((item, index) => (
          <article key={item.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            {item.image && <img src={item.image} alt={item.title} className="mb-5 rounded-2xl" />}
            <div className="flex items-center justify-between">
              <span className="text-orange-400">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-xs uppercase tracking-widest opacity-60">{item.type}</span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-xs uppercase tracking-widest opacity-60">{item.category}</p>
            <p className="mt-4 opacity-80">{item.text}</p>
            {item.results && <p className="mt-4 font-medium">{item.results}</p>}
            {item.body && (
  <details className="mt-4">
    <summary className="cursor-pointer font-medium">Read full post</summary>
    <div className="mt-4 space-y-4 whitespace-pre-line opacity-90 leading-relaxed">{item.body}</div>
  </details>
)}
{item.link && (
  <a href={item.link} target="_blank" rel="noreferrer" className="mt-4 inline-block underline">Open post ↗</a>
)}
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="mt-10 opacity-70">No {active} pieces yet — first one coming soon.</p>
      )}

      <div className="mt-20">
        <h2 className="text-4xl font-bold">Weekly Newsletter</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {newsletter.items.map((item) => (
            <article key={item.slug} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-widest opacity-60">
                Newsletter · {item.date} · {item.category}
              </p>
              <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 opacity-80">{item.summary}</p>
              <details className="mt-4">
                <summary className="cursor-pointer font-medium">Read full newsletter</summary>
                <p className="mt-4 whitespace-pre-line opacity-90">{item.body}</p>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}