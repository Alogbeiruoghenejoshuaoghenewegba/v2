"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface Profile {
  nickname: string;
  bio: string | null;
  avatarUrl: string | null;
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [nickname, setNickname] = useState("");
  const [bio, setBio] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await fetch("/api/users/me", { credentials: "include" });
    if (res.status === 401) {
      router.push("/login");
      return;
    }
    const json = await res.json();
    const p = json.data?.profile as Profile | null;
    if (p) {
      setProfile(p);
      setNickname(p.nickname);
      setBio(p.bio ?? "");
    }
  }

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", credentials: "include", body: formData });
    const json = await res.json();
    if (res.ok) {
      setProfile((p) => (p ? { ...p, avatarUrl: json.data.url } : p));
      setMessage("Profile photo updated.");
    } else {
      setMessage(json?.error?.message ?? "Upload failed.");
    }
    setUploading(false);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/users/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ nickname, bio }),
    });
    setMessage(res.ok ? "Saved." : "Couldn't save changes.");
    setSaving(false);
  }

  if (!profile) {
    return <main className="pt-32 pb-24 px-6 text-center text-ink-soft">Loading...</main>;
  }

  return (
    <main className="pt-32 pb-24 px-6 max-w-md mx-auto">
      <h1 className="font-display font-extrabold text-3xl mb-8">Your Profile</h1>

      <div className="flex flex-col items-center mb-8">
        <div
          onClick={() => fileRef.current?.click()}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-green to-brand-green-2 flex items-center justify-center text-white text-3xl font-bold cursor-pointer mb-3"
          style={profile.avatarUrl ? { backgroundImage: `url(${profile.avatarUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}
        >
          {!profile.avatarUrl && profile.nickname.charAt(0).toUpperCase()}
        </div>
        <button onClick={() => fileRef.current?.click()} className="text-brand-green text-sm font-semibold">
          {uploading ? "Uploading..." : "Change photo"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
      </div>

      <form onSubmit={handleSave} className="space-y-3">
        <label className="text-xs font-bold text-ink-soft uppercase">Nickname</label>
        <input value={nickname} onChange={(e) => setNickname(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green" />
        <label className="text-xs font-bold text-ink-soft uppercase">Bio</label>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green resize-none" />
        {message && <p className="text-sm text-green-700">{message}</p>}
        <button disabled={saving} className="w-full bg-brand-green text-white font-semibold py-3 rounded-full hover:-translate-y-0.5 transition-all disabled:opacity-60">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </main>
  );
}
