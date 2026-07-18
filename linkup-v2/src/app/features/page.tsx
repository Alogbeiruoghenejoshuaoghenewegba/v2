import Reveal from "@/components/Reveal";

const FEATURES = [
  { icon: "💚", title: "AI Companion", body: "A gentle, always-available companion for encouragement and honest conversation — coming in Phase 2." },
  { icon: "👥", title: "Community Rooms", body: "Prayer Room, Study Circle, Mental Wellness, Music, Gaming, and more — coming in Phase 2." },
  { icon: "📖", title: "Daily Reflections", body: "A fresh reflection and scripture each day to ground you. Coming in Phase 3." },
  { icon: "🌻", title: "Gratitude Journal", body: "A simple daily practice for noticing the good. Coming in Phase 3." },
  { icon: "📅", title: "Events", body: "Real gatherings, camps, and meetups to actually meet your community. Coming in Phase 3." },
  { icon: "🎮", title: "Games", body: "Lightweight, meaningful games built for connection, not competition. Coming in Phase 3." },
];

export default function FeaturesPage() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">Features</div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-6 max-w-2xl">
          Everything LinkUp is building, one honest phase at a time.
        </h1>
        <p className="text-ink-soft text-lg leading-relaxed mb-14 max-w-2xl">
          Authentication and this public site are live today. Everything below ships in the
          phases that follow — we&apos;d rather tell you what&apos;s real than dress up a
          placeholder.
        </p>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-6">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.05}>
            <div className="rounded-2xl border border-slate-100 p-7 shadow-card h-full">
              <div className="text-2xl mb-4">{f.icon}</div>
              <div className="font-display font-bold text-lg mb-2">{f.title}</div>
              <p className="text-ink-soft text-sm leading-relaxed">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
