import { NextRequest } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { openai, LINK_SYSTEM_PROMPT } from "@/lib/openai";
import { ChatService } from "@/lib/services/chat.service";
import { requireUser } from "@/lib/auth-guard";

const chatService = new ChatService();

const sendSchema = z.object({
  sessionId: z.string().uuid().optional(),
  content: z.string().min(1).max(4000),
});

export async function POST(request: NextRequest) {
  try {
    const user = await requireUser();
    const body = await request.json();
    const { sessionId, content } = sendSchema.parse(body);

    const session = await chatService.getOrCreateSession(user.id, sessionId);
    await chatService.saveUserMessage(session.id, content);

    const profile = await db.profile.findUnique({ where: { userId: user.id } });
    const history = await chatService.loadHistoryForModel(session.id);
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    const completionStream = await openai.chat.completions.create({
      model,
      stream: true,
      max_tokens: 400,
      messages: [{ role: "system", content: LINK_SYSTEM_PROMPT(profile?.nickname ?? null) }, ...history],
    });

    let fullReply = "";
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completionStream) {
            const delta = chunk.choices[0]?.delta?.content ?? "";
            if (delta) {
              fullReply += delta;
              controller.enqueue(encoder.encode(delta));
            }
          }
        } catch (err) {
          console.error("[CHAT_STREAM_ERROR]", err);
          controller.enqueue(encoder.encode("\n\n[Link had trouble finishing that thought — please try again.]"));
        } finally {
          controller.close();
          if (fullReply.trim()) await chatService.saveAssistantMessage(session.id, fullReply.trim());
        }
      },
      cancel() {
        completionStream.controller.abort();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Session-Id": session.id,
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}

export async function GET() {
  try {
    const user = await requireUser();
    const sessions = await chatService.listSessions(user.id);
    return Response.json({ data: sessions });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
