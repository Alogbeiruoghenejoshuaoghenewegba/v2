"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Room {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  description: string | null;
  memberCount: number;
  isJoined: boolean;
}

export default function CommunityPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/communities", { credentials: "include" })
      .then((r) => r.json())
      .then((json) => setRooms(json.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <h1 className="font-display font-extrabold text-4xl mb-3">Community Spaces</h1>
      <p className="text-ink-soft mb-10">Find people who get it. Join a room and start the conversation.</p>

      {loading && <p className="text-ink-soft text-sm">Loading rooms...</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {rooms.map((room) => (
          <Link
            key={room.id}
            href={`/community/${room.slug}`}
            className="flex items-center gap-4 border border-slate-100 rounded-2xl p-5 hover:shadow-card hover:-translate-y-0.5 transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-brand-mint flex items-center justify-center text-xl">{room.icon}</div>
            <div className="flex-1">
              <div className="font-semibold">{room.name}</div>
              <div className="text-xs text-ink-soft">{room.description}</div>
            </div>
            <div className="text-xs font-bold text-brand-green">{room.memberCount}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
