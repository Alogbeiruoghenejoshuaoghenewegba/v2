import Reveal from "@/components/Reveal";

const PILLARS = [
  { title: "Hope", body: "Reminding every young person that today's hardest chapter isn't the end of the story." },
  { title: "Belonging", body: "Creating spaces where showing up as you are is always enough." },
  { title: "Friendship", body: "Helping strangers become real, lasting friends — not just acquaintances." },
  { title: "Faith", body: "Making room for faith and hope without ever forcing it." },
];

export default function MissionPage() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <Reveal>
        <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">Our Mission</div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-6">
          Making sure no young person has to do life alone.
        </h1>
        <p className="text-ink-soft text-lg leading-relaxed mb-12">
          LinkUp exists to help teenagers and young adults move from isolation to belonging —
          through real relationships, honest conversation, and a community that shows up.
        </p>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-6">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <div className="rounded-2xl border border-slate-100 p-7 shadow-card">
              <div className="font-display font-extrabold text-xl mb-2">{p.title}</div>
              <p className="text-ink-soft text-sm leading-relaxed">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
