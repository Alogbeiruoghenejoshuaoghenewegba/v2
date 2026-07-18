import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2">
          <div className="font-display font-extrabold text-lg text-white mb-3">
            Link<span className="text-brand-green-2">Up</span>
          </div>
          <p className="text-sm max-w-xs">
            A Team 300 initiative — a community where friendships grow, hope is restored, and
            everyone has a place to belong.
          </p>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-white/40 mb-3">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/mission" className="hover:text-white">Mission</Link></li>
            <li><Link href="/features" className="hover:text-white">Features</Link></li>
            <li><Link href="/testimonials" className="hover:text-white">Stories</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wide text-white/40 mb-3">Support</div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        LinkUp &middot; a Team 300 initiative &middot; House on the Rock &middot; Judges 7:7
      </div>
    </footer>
  );
}
