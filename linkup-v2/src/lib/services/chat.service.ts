import { db } from "@/lib/db";

const HISTORY_WINDOW = 20;
const RESTORE_LIMIT = 50;

export class ChatService {
  async getOrCreateSession(userId: string, sessionId?: string) {
    if (sessionId) {
      const session = await db.chatSession.findUnique({ where: { id: sessionId } });
      if (session && session.userId === userId) return session;
    }

    const existing = await db.chatSession.findFirst({
      where: { userId },
      orderBy: { updatedAt: "desc" },
    });
    if (existing) return existing;

    return db.chatSession.create({ data: { userId } });
  }

  async loadHistoryForModel(sessionId: string) {
    const messages = await db.message.findMany({
      where: { chatSessionId: sessionId },
      orderBy: { createdAt: "asc" },
      take: -HISTORY_WINDOW,
    });
    return messages.map((m) => ({
      role: m.role === "ASSISTANT" ? ("assistant" as const) : ("user" as const),
      content: m.content,
    }));
  }

  async restoreConversation(userId: string, sessionId: string) {
    const session = await db.chatSession.findUnique({ where: { id: sessionId } });
    if (!session || session.userId !== userId) return null;

    const messages = await db.message.findMany({
      where: { chatSessionId: sessionId },
      orderBy: { createdAt: "asc" },
      take: RESTORE_LIMIT,
    });
    return { session, messages };
  }

  async listSessions(userId: string) {
    return db.chatSession.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
      select: { id: true, title: true, createdAt: true, updatedAt: true },
    });
  }

  async saveUserMessage(sessionId: string, content: string) {
    const message = await db.message.create({ data: { chatSessionId: sessionId, role: "USER", content } });
    await db.chatSession.update({ where: { id: sessionId }, data: { updatedAt: new Date() } });
    return message;
  }

  async saveAssistantMessage(sessionId: string, content: string) {
    return db.message.create({ data: { chatSessionId: sessionId, role: "ASSISTANT", content } });
  }
}
