import Reveal from "@/components/Reveal";

const FAQS = [
  { q: "Is LinkUp only for people who are religious?", a: "No. LinkUp is open to anyone who wants friendship and community. Faith is part of who we are, but it's never forced on you." },
  { q: "Do I have to share what I'm struggling with?", a: "Never. You can be as open or as private as you want, whenever you're ready." },
  { q: "Is there a cost to join?", a: "No — joining Team 300 and using LinkUp is completely free." },
  { q: "How old do I need to be?", a: "LinkUp is built for teenagers and young adults. If you're unsure whether it's the right fit, reach out and we'll help you figure it out." },
  { q: "What if I'm going through a real crisis?", a: "LinkUp is a community, not a crisis service. If you're in danger or crisis, please contact a local emergency number or a crisis line right away." },
];

export default function FaqPage() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
      <Reveal>
        <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">FAQ</div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-14">
          Questions people ask us.
        </h1>
      </Reveal>
      <div className="space-y-6">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.04}>
            <div className="border-b border-slate-100 pb-6">
              <div className="font-display font-bold text-lg mb-2">{f.q}</div>
              <p className="text-ink-soft leading-relaxed">{f.a}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
