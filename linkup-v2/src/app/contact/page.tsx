"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="pt-32 pb-24 px-6 max-w-xl mx-auto">
      <Reveal>
        <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">Contact</div>
        <h1 className="font-display font-extrabold text-4xl leading-tight mb-4">We&apos;d love to hear from you.</h1>
        <p className="text-ink-soft mb-10">
          Questions, feedback, or just want to say hi? Send us a message.
        </p>
      </Reveal>
      {status === "sent" ? (
        <p className="text-green-700 bg-brand-mint rounded-xl p-5 text-sm font-medium">
          Thanks for reaching out — we&apos;ll get back to you soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green" />
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green" />
          <textarea required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your message" rows={5} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green resize-none" />
          {status === "error" && <p className="text-red-600 text-sm">Something went wrong. Please try again.</p>}
          <button disabled={status === "sending"} className="bg-brand-green text-white font-semibold px-7 py-3 rounded-full hover:-translate-y-0.5 transition-all disabled:opacity-60">
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
        </form>
      )}
    </main>
  );
}
