import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  return (
    <main className="pt-16">
      {/* HERO */}
      <section className="relative bg-gradient-to-b from-brand-mint/60 via-white to-white pt-24 pb-20 px-6 text-center">
        <Reveal>
          <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">
            Team 300 &middot; House on the Rock
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-3xl mx-auto">
            You Don&apos;t Have to Go Through Life Alone.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-base md:text-lg text-ink-soft max-w-xl mx-auto leading-relaxed">
            Some days feel heavier than others. Whether you&apos;re carrying anxiety, pressure,
            loneliness, self-doubt, or questions about your future, you don&apos;t have to face
            them by yourself.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/signup"
              className="bg-brand-green text-white font-semibold px-7 py-3.5 rounded-full shadow-[0_8px_24px_-6px_rgba(34,197,94,.55)] hover:-translate-y-0.5 hover:bg-green-600 transition-all"
            >
              Join Team 300
            </Link>
            <Link
              href="/about"
              className="font-semibold px-7 py-3.5 rounded-full border border-slate-200 hover:border-brand-green hover:text-brand-green transition-all"
            >
              Learn More
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.25} className="mt-16 max-w-4xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-[0_40px_80px_-30px_rgba(15,23,42,.35)]">
            <Image
              src="/images/hero.jpg"
              alt="A young person sitting alone, downcast, while others talk nearby"
              width={1800}
              height={1200}
              priority
              className="w-full h-[340px] md:h-[520px] object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* THE SILENT BATTLES */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Reveal className="order-2 md:order-1">
            <div className="rounded-2xl overflow-hidden shadow-card">
              <Image src="/images/silent-battles.jpg" alt="A young man sitting quietly, overwhelmed" width={1800} height={1200} className="w-full h-[380px] object-cover" />
            </div>
          </Reveal>
          <Reveal className="order-1 md:order-2">
            <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">The Silent Battles</div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight mb-5">
              Most of what you&apos;re carrying, no one else can see.
            </h2>
            <p className="text-ink-soft leading-relaxed">
              Anxious before class starts. Tired from pretending everything is fine. Comparing
              your behind-the-scenes to everyone else&apos;s highlight reel. These battles are
              quiet — but they&apos;re real, and they&apos;re heavier to carry alone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* YOU'RE NOT ALONE */}
      <section className="py-24 px-6 bg-offwhite">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <span className="inline-flex bg-brand-mint text-green-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-5">Hope</span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight mb-5">
              You don&apos;t have to carry everything by yourself.
            </h2>
            <p className="text-ink-soft leading-relaxed">
              Somewhere along the way, someone will actually listen — not to fix you, not to
              judge you, just to sit with you in it. A community that reminds you, again and
              again, that you were never meant to do this alone.
            </p>
          </Reveal>
          <Reveal>
            <div className="rounded-2xl overflow-hidden shadow-card">
              <Image src="/images/not-alone.jpg" alt="A friend's hand on another's shoulder" width={1800} height={1200} className="w-full h-[380px] object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT IS LINKUP */}
      <section className="py-24 px-6 text-center">
        <Reveal>
          <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">What Is LinkUp?</div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl max-w-2xl mx-auto mb-5">
            A place built for connection, not performance.
          </h2>
          <p className="text-ink-soft max-w-xl mx-auto mb-14 leading-relaxed">
            LinkUp brings young people together through real conversations, shared meals, and
            honest community — no pressure to be anything but yourself.
          </p>
        </Reveal>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-2xl overflow-hidden shadow-card">
              <Image src="/images/laugh.jpg" alt="Two friends laughing together" width={1800} height={1200} className="w-full h-[320px] object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl overflow-hidden shadow-card">
              <Image src="/images/workshop.jpg" alt="A group in a creative workshop" width={1800} height={1200} className="w-full h-[320px] object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL INVITATION */}
      <section className="relative py-32 px-6 text-center text-white">
        <Image src="/images/final.jpg" alt="Friends together, smiling and encouraging one another" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/20 to-ink/80" />
        <div className="relative max-w-xl mx-auto">
          <Reveal>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-green-2 mb-4">LinkUp &middot; Team 300</div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-5">There&apos;s a Place for You Here.</h2>
            <p className="text-white/85 mb-8 leading-relaxed">
              Whatever you&apos;re carrying, you don&apos;t have to carry it alone. Come become
              part of the LinkUp family.
            </p>
            <Link
              href="/signup"
              className="bg-brand-green text-white font-semibold px-8 py-4 rounded-full shadow-[0_10px_30px_-8px_rgba(34,197,94,.7)] hover:-translate-y-0.5 hover:bg-green-600 transition-all inline-block"
            >
              Join Team 300 Today
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
