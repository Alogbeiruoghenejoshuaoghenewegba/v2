import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pt-40 pb-24 px-6 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <div className="text-6xl mb-6">💚</div>
      <h1 className="font-display font-extrabold text-3xl mb-3">This page wandered off.</h1>
      <p className="text-ink-soft mb-8 max-w-sm">
        Even the page you were looking for doesn&apos;t have to be lost alone — let&apos;s get you
        back home.
      </p>
      <Link href="/" className="bg-brand-green text-white font-semibold px-7 py-3 rounded-full hover:-translate-y-0.5 transition-all">
        Back to Home
      </Link>
    </main>
  );
}
