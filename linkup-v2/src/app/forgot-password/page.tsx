"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setSent(true);
    setLoading(false);
  }

  return (
    <main className="pt-32 pb-24 px-6 flex justify-center">
      <div className="w-full max-w-sm">
        <h1 className="font-display font-extrabold text-3xl mb-2">Reset your password</h1>
        <p className="text-ink-soft text-sm mb-8">We&apos;ll email you a link to reset it.</p>
        {sent ? (
          <p className="text-green-700 text-sm bg-brand-mint rounded-xl p-4">
            If that email is registered, a reset link is on its way.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green" />
            <button disabled={loading} className="w-full bg-brand-green text-white font-semibold py-3 rounded-full hover:-translate-y-0.5 transition-all disabled:opacity-60">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}
        <p className="text-sm text-ink-soft mt-6 text-center">
          <Link href="/login" className="text-brand-green font-semibold">Back to log in</Link>
        </p>
      </div>
    </main>
  );
}
