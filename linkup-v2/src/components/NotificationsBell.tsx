"use client";

import { useEffect, useState } from "react";

interface Notif {
  id: string;
  title: string;
  body: string | null;
  isRead: boolean;
}

export default function NotificationsBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Notif[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);

  async function load() {
    try {
      const res = await fetch("/api/notifications", { credentials: "include" });
      if (!res.ok) return;
      const json = await res.json();
      setItems(json.data?.items ?? []);
      setUnreadCount(json.data?.unreadCount ?? 0);
      setLoaded(true);
    } catch {
      // fail silently
    }
  }

  async function markAllRead() {
    await fetch("/api/notifications", { method: "PATCH", credentials: "include" });
    setUnreadCount(0);
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }

  if (!loaded) return null;

  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label="Notifications" className="relative text-lg">
        🔔
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full px-1.5 min-w-[16px] text-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-8 w-72 max-h-80 overflow-y-auto bg-white rounded-2xl shadow-soft p-3 z-50">
          <div className="flex justify-between items-center mb-2 px-1">
            <span className="text-sm font-bold">Notifications</span>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs text-brand-green font-semibold">Mark all read</button>
            )}
          </div>
          {items.length === 0 && <p className="text-xs text-ink-soft px-1">Nothing yet.</p>}
          {items.map((n) => (
            <div key={n.id} className={`p-2.5 rounded-lg mb-1 ${n.isRead ? "" : "bg-brand-mint"}`}>
              <div className="text-xs font-bold">{n.title}</div>
              {n.body && <div className="text-xs text-ink-soft mt-0.5">{n.body}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
