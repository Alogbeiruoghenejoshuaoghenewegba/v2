import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const profile = await db.profile.findUnique({ where: { userId: user.id } });

  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <div className="text-xs font-bold uppercase tracking-widest text-brand-green mb-4">Dashboard</div>
      <h1 className="font-display font-extrabold text-4xl mb-3">
        Hey {profile?.nickname ?? "there"} 👋
      </h1>
      <p className="text-ink-soft mb-10">
        Good to have you here. Community, the AI Companion, and notifications are live below —
        Reflections and Games land in Phase 3.
      </p>
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        <a href="/chat" className="rounded-2xl border border-slate-100 p-6 shadow-card hover:-translate-y-0.5 transition-all">
          <div className="text-2xl mb-2">💬</div>
          <div className="font-display font-bold">Talk to Link</div>
          <div className="text-xs text-ink-soft mt-1">Your AI companion</div>
        </a>
        <a href="/community" className="rounded-2xl border border-slate-100 p-6 shadow-card hover:-translate-y-0.5 transition-all">
          <div className="text-2xl mb-2">👥</div>
          <div className="font-display font-bold">Community</div>
          <div className="text-xs text-ink-soft mt-1">Join a room</div>
        </a>
        <a href="/profile" className="rounded-2xl border border-slate-100 p-6 shadow-card hover:-translate-y-0.5 transition-all">
          <div className="text-2xl mb-2">🙂</div>
          <div className="font-display font-bold">Your Profile</div>
          <div className="text-xs text-ink-soft mt-1">Edit your details</div>
        </a>
      </div>
      <div className="rounded-2xl border border-slate-100 p-7 shadow-card">
        <div className="text-sm text-ink-soft">Signed in as</div>
        <div className="font-semibold">{user.email}</div>
      </div>
    </main>
  );
}
