import { ChatService } from "@/lib/services/chat.service";
import { requireUser } from "@/lib/auth-guard";

const chatService = new ChatService();

export async function GET(request: Request, { params }: { params: Promise<{ sessionId: string }> }) {
  try {
    const { sessionId } = await params;
    const user = await requireUser();
    const result = await chatService.restoreConversation(user.id, sessionId);
    if (!result) return Response.json({ error: { message: "Conversation not found." } }, { status: 404 });
    return Response.json({ data: result });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
