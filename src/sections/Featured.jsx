import featured from "../data/featured.json";

export default function Featured() {
  return (
    <section id="featured" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-4xl font-bold">Featured Posts</h2>
      <p className="mt-3 opacity-80">@_nikunnj on Instagram · @_nikunnj on YouTube</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {featured.items.map((item) => (
          <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-white/5 p-6 block">
            {item.image && <img src={item.image} alt={item.title} className="mb-5 rounded-2xl" />}
            {item.url.includes("instagram.com") && (
  <iframe src={`${item.url}embed`} className="mb-5 h-80 w-full rounded-2xl border-0" loading="lazy" />
)}
            <p className="text-xs uppercase tracking-widest opacity-60">{item.platform}</p>
            <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-2 opacity-80">{item.caption}</p>
            <p className="mt-4 font-medium">{item.stats}</p>
            <p className="mt-3 underline">Open post ↗</p>
          </a>
        ))}
      </div>
      <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-2xl font-semibold">YouTube</h3>
        <iframe src="https://www.youtube.com/embed/b9KREOyu8y8" className="mt-5 aspect-video w-full rounded-2xl border-0" allowFullScreen loading="lazy" title="Featured YouTube video" />
        <p className="mt-2 opacity-80">Best featured video and engagement will refresh here.</p>
        <a href="https://youtube.com/@_nikunnj" target="_blank" rel="noreferrer" className="mt-3 inline-block underline">Open channel ↗</a>
      </div>
    </section>
  );
}