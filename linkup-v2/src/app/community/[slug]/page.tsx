"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Post {
  id: string;
  content: string;
  imageUrl: string | null;
  createdAt: string;
  user: { profile: { nickname: string; avatarUrl: string | null } | null };
  _count: { comments: number; likes: number };
}

interface Room {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
}

export default function CommunityRoomPage() {
  const params = useParams<{ slug: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState("");
  const [posting, setPosting] = useState(false);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    load();
  }, [params.slug]);

  async function load() {
    const roomsRes = await fetch("/api/communities", { credentials: "include" });
    const roomsJson = await roomsRes.json();
    const found = (roomsJson.data ?? []).find((r: Room) => r.slug === params.slug);
    if (!found) return;
    setRoom(found);

    const postsRes = await fetch(`/api/communities/${found.id}/posts`, { credentials: "include" });
    const postsJson = await postsRes.json();
    setPosts(postsJson.data ?? []);
  }

  async function handlePost(e: React.FormEvent) {
    e.preventDefault();
    if (!room || !content.trim()) return;
    setPosting(true);
    const res = await fetch(`/api/communities/${room.id}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ content: content.trim() }),
    });
    if (res.ok) {
      setContent("");
      load();
    }
    setPosting(false);
  }

  async function toggleLike(postId: string) {
    const res = await fetch(`/api/posts/${postId}/like`, { method: "POST", credentials: "include" });
    const json = await res.json();
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (json.data?.liked) next.add(postId);
      else next.delete(postId);
      return next;
    });
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, _count: { ...p._count, likes: p._count.likes + (json.data?.liked ? 1 : -1) } }
          : p
      )
    );
  }

  if (!room) return <main className="pt-32 pb-24 px-6 text-center text-ink-soft">Loading...</main>;

  return (
    <main className="pt-32 pb-24 px-6 max-w-2xl mx-auto">
      <Link href="/community" className="text-sm text-ink-soft mb-4 inline-block">&larr; All Rooms</Link>
      <h1 className="font-display font-extrabold text-3xl mb-8">{room.icon} {room.name}</h1>

      <form onSubmit={handlePost} className="mb-10">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share something with the room..."
          rows={3}
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-green resize-none mb-2"
        />
        <button disabled={posting} className="bg-brand-green text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:-translate-y-0.5 transition-all disabled:opacity-60">
          {posting ? "Posting..." : "Post"}
        </button>
      </form>

      <div className="space-y-5">
        {posts.map((post) => (
          <div key={post.id} className="border border-slate-100 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-brand-mint flex items-center justify-center text-xs font-bold text-green-700">
                {(post.user.profile?.nickname ?? "?").charAt(0).toUpperCase()}
              </div>
              <div className="text-sm font-semibold">{post.user.profile?.nickname ?? "Someone"}</div>
            </div>
            <p className="text-sm leading-relaxed mb-3">{post.content}</p>
            <div className="flex items-center gap-4 text-xs text-ink-soft">
              <button onClick={() => toggleLike(post.id)} className={likedIds.has(post.id) ? "text-brand-green font-semibold" : ""}>
                ❤️ {post._count.likes}
              </button>
              <span>💬 {post._count.comments}</span>
            </div>
          </div>
        ))}
        {posts.length === 0 && <p className="text-ink-soft text-sm text-center py-10">No posts yet — be the first to share something.</p>}
      </div>
    </main>
  );
}
