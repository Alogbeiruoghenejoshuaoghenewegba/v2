import Image from "next/image";
import Reveal from "@/components/Reveal";

const STORIES = [
  { image: "/images/testimony.jpg", quote: "I walked in not knowing anyone. I didn't leave the same person — I left with people who actually know me.", name: "Member, LinkUp Community" },
  { image: "/images/laugh.jpg", quote: "For the first time in a long time, I didn't feel like I had to perform. I could just show up.", name: "Member, LinkUp Community" },
];

export default function TestimonialsPage() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
      <Reveal>
        <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">Stories of Hope</div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-14 max-w-2xl">
          Real people. Real belonging.
        </h1>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-8">
        {STORIES.map((s, i) => (
          <Reveal key={s.name + i} delay={i * 0.08}>
            <div className="rounded-2xl overflow-hidden shadow-soft bg-white">
              <Image src={s.image} alt="" width={1200} height={900} className="w-full h-56 object-cover" />
              <div className="p-7">
                <p className="font-display font-semibold text-lg leading-snug mb-4">&quot;{s.quote}&quot;</p>
                <p className="text-sm text-ink-soft font-medium">{s.name}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
