import { useState } from "react";
const plans = [
  { name: "Social Media Starter", price: "₹7,999/mo", points: ["12 posts / reels", "Captions + hashtags", "Monthly report"] },
  { name: "Growth", price: "₹14,999/mo", points: ["20 content pieces", "Meta Ads management", "Monthly report + call"] },
  { name: "SEO + Content", price: "₹9,999/mo", points: ["4 SEO blogs", "On-page SEO", "Search Console report"] },
];
export default function Services() {
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(f).toString() }).then(() => setSent(true));
  };
  return (
    <section id="services" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-4">Digital Marketing Services in Ahmedabad</h2>
      <p className="mb-10">Beginner-friendly pricing. Start with a free social media audit, delivered in 48 hours.</p>
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {plans.map((p) => (
          <div key={p.name} className="border rounded-2xl p-6">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="text-3xl font-bold my-3">{p.price}</p>
            <ul className="space-y-2">{p.points.map((x) => <li key={x}>• {x}</li>)}</ul>
            <a href="#free-audit" className="inline-block mt-6 px-5 py-2 rounded-full bg-blue-600 text-white">Book Free Audit</a>
          </div>
        ))}
      </div>
      <div id="free-audit" className="border rounded-2xl p-6">
        <h3 className="text-2xl font-bold mb-2">Free Social Media Audit</h3>
        <p className="mb-6">Profile, content, hooks, posting and competitors — clear next steps in 48 hours.</p>
        {sent ? <p className="text-green-400 font-semibold text-lg">Thank you! We will contact you soon.</p> : (
        <form name="free-audit" method="POST" data-netlify="true" className="grid md:grid-cols-2 gap-4 text-black" onSubmit={submit}>
          <input type="hidden" name="form-name" value="free-audit" />
          <input name="name" required placeholder="Your name" className="border rounded-lg p-3" />
          <input name="business" placeholder="Business name" className="border rounded-lg p-3" />
          <input name="instagram" required placeholder="Instagram handle" className="border rounded-lg p-3" />
          <input name="contact" required placeholder="Email or WhatsApp" className="border rounded-lg p-3" />
          <textarea name="goal" placeholder="Your goal" className="border rounded-lg p-3 md:col-span-2" />
          <button className="px-6 py-3 rounded-full bg-blue-600 text-white md:col-span-2">Request Free Audit</button>
        </form>)}
      </div>
    </section>
  );
}