"use client";

import { useEffect, useRef, useState } from "react";

interface Msg {
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const sessionIdRef = useRef<string | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadLatestSession();
  }, []);

  async function loadLatestSession() {
    try {
      const res = await fetch("/api/chat", { credentials: "include" });
      if (!res.ok) {
        setLoadingHistory(false);
        return;
      }
      const json = await res.json();
      const sessions = json.data ?? [];
      if (sessions.length > 0) {
        sessionIdRef.current = sessions[0].id;
        const restoreRes = await fetch(`/api/chat/${sessions[0].id}`, { credentials: "include" });
        const restoreJson = await restoreRes.json();
        if (restoreJson.data?.messages) {
          setMessages(
            restoreJson.data.messages.map((m: any) => ({
              role: m.role.toLowerCase(),
              content: m.content,
              createdAt: m.createdAt,
            }))
          );
        }
      }
    } finally {
      setLoadingHistory(false);
    }
  }

  function scrollToBottom() {
    requestAnimationFrame(() => bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" }));
  }

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || sending) return;

    setMessages((m) => [...m, { role: "user", content, createdAt: new Date().toISOString() }]);
    setInput("");
    setSending(true);
    scrollToBottom();

    setMessages((m) => [...m, { role: "assistant", content: "", createdAt: new Date().toISOString() }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ content, sessionId: sessionIdRef.current ?? undefined }),
      });

      if (!res.ok || !res.body) throw new Error("Request failed");

      const newSessionId = res.headers.get("X-Session-Id");
      if (newSessionId) sessionIdRef.current = newSessionId;

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const next = [...m];
          next[next.length - 1] = { role: "assistant", content: acc, createdAt: next[next.length - 1].createdAt };
          return next;
        });
        scrollToBottom();
      }
    } catch {
      setMessages((m) => {
        const next = [...m];
        next[next.length - 1] = {
          role: "assistant",
          content: "I'm having trouble connecting right now, but I'm still here. Want to try again?",
          createdAt: new Date().toISOString(),
        };
        return next;
      });
    } finally {
      setSending(false);
    }
  }

  function fmtTime(iso: string) {
    return new Date(iso).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }

  return (
    <main className="pt-16 h-screen flex flex-col bg-offwhite">
      <div className="border-b border-slate-100 bg-white px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-green to-brand-green-2 flex items-center justify-center text-white text-lg">💚</div>
        <div>
          <div className="font-display font-bold">Link</div>
          <div className="text-xs text-ink-soft">here for you, always</div>
        </div>
      </div>

      <div ref={bodyRef} className="flex-1 overflow-y-auto px-6 py-6 max-w-2xl w-full mx-auto space-y-4">
        {loadingHistory && <p className="text-ink-soft text-sm text-center">Loading your conversation...</p>}

        {!loadingHistory && messages.length === 0 && (
          <div className="text-center pt-10">
            <div className="text-3xl mb-3">👋</div>
            <p className="font-display font-bold text-lg mb-2">Hey, I&apos;m Link.</p>
            <p className="text-ink-soft text-sm">However today has gone, I&apos;m glad you&apos;re here. What&apos;s on your mind?</p>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] ${m.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
              <div
                className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === "user" ? "bg-ink text-white rounded-br-sm" : "bg-white shadow-card rounded-bl-sm"
                }`}
              >
                {m.content || (sending && i === messages.length - 1 ? (
                  <span className="inline-flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:300ms]" />
                  </span>
                ) : "")}
              </div>
              <div className="text-[10px] text-ink-soft/60 mt-1 px-1">{fmtTime(m.createdAt)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 bg-white px-6 py-4">
        <div className="max-w-2xl mx-auto flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Type a message..."
            className="flex-1 border border-slate-200 rounded-full px-5 py-3 text-sm outline-none focus:border-brand-green"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={sending}
            className="w-11 h-11 rounded-full bg-brand-green text-white flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
            aria-label="Send"
          >
            ➤
          </button>
        </div>
      </div>
    </main>
  );
}
