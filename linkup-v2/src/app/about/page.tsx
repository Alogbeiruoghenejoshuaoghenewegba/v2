import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function AboutPage() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <Reveal>
        <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">About LinkUp</div>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-tight mb-6">
          Before it&apos;s a programme, it&apos;s people.
        </h1>
        <p className="text-ink-soft text-lg leading-relaxed mb-10">
          LinkUp is an initiative created by Team 300, a tribe within House on the Rock inspired
          by Judges 7:7. We exist because many teenagers and young adults quietly struggle with
          anxiety, academic pressure, loneliness, self-doubt, comparison, identity struggles,
          burnout, fear of failure, and the feeling of not belonging.
        </p>
      </Reveal>
      <Reveal>
        <div className="rounded-2xl overflow-hidden shadow-card mb-10">
          <Image src="/images/team-1.jpg" alt="Team 300 community gathered together" width={1600} height={1000} className="w-full h-[360px] object-cover" />
        </div>
      </Reveal>
      <Reveal>
        <p className="text-ink-soft leading-relaxed mb-6">
          LinkUp is a place where people find friendship, encouragement, purpose, faith, hope,
          and community. Here, young people grow in faith, build lifelong friendships, discover
          purpose, serve others, and become family.
        </p>
        <blockquote className="border-l-3 border-brand-green pl-5 italic text-ink-soft my-8">
          &quot;The Lord said to Gideon, &apos;With the three hundred men that lapped the water I
          will save you.&apos;&quot; — Judges 7:7
        </blockquote>
        <p className="text-ink-soft leading-relaxed">
          The emotional journey we want every visitor to walk is simple: I feel understood, I
          discover hope, I meet the community, I want to belong.
        </p>
      </Reveal>
    </main>
  );
}
