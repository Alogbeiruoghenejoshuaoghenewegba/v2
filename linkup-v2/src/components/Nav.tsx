"use client";

import Link from "next/link";
import { useState } from "react";
import NotificationsBell from "./NotificationsBell";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/features", label: "Features" },
  { href: "/community", label: "Community" },
  { href: "/testimonials", label: "Stories" },
  { href: "/faq", label: "FAQ" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display font-extrabold text-lg tracking-tight">
          Link<span className="text-brand-green">Up</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-ink-soft hover:text-ink transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <NotificationsBell />
          <Link href="/chat" className="text-sm font-medium text-ink-soft hover:text-ink transition-colors">
            Talk to Link
          </Link>
          <Link href="/login" className="text-sm font-semibold text-ink-soft hover:text-ink transition-colors">
            Log In
          </Link>
          <Link
            href="/signup"
            className="text-sm font-semibold bg-ink text-white px-5 py-2.5 rounded-full hover:bg-brand-green transition-all hover:-translate-y-0.5"
          >
            Join Team 300
          </Link>
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          <div className="w-6 h-0.5 bg-ink mb-1.5" />
          <div className="w-6 h-0.5 bg-ink" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-4">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-ink-soft" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/chat" className="text-sm font-medium text-ink-soft" onClick={() => setOpen(false)}>Talk to Link</Link>
          <hr className="border-slate-100" />
          <Link href="/login" className="text-sm font-semibold text-ink-soft" onClick={() => setOpen(false)}>
            Log In
          </Link>
          <Link
            href="/signup"
            className="text-sm font-semibold bg-ink text-white px-5 py-2.5 rounded-full text-center"
            onClick={() => setOpen(false)}
          >
            Join Team 300
          </Link>
        </div>
      )}
    </nav>
  );
}
