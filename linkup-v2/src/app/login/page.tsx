"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message ?? "Invalid email or password.");
        return;
      }
      router.push("/dashboard");
    } catch {
      setError("Couldn't reach the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="pt-32 pb-24 px-6 flex justify-center">
      <div className="w-full max-w-sm">
        <h1 className="font-display font-extrabold text-3xl mb-2">Welcome back</h1>
        <p className="text-ink-soft text-sm mb-8">Good to see you again.</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green" />
          <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green" />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button disabled={loading} className="w-full bg-brand-green text-white font-semibold py-3 rounded-full hover:-translate-y-0.5 transition-all disabled:opacity-60">
            {loading ? "Signing in..." : "Log In"}
          </button>
          <Link href="/forgot-password" className="block text-center text-sm text-ink-soft">Forgot password?</Link>
        </form>
        <p className="text-sm text-ink-soft mt-6 text-center">
          New here? <Link href="/signup" className="text-brand-green font-semibold">Join Team 300</Link>
        </p>
      </div>
    </main>
  );
}
