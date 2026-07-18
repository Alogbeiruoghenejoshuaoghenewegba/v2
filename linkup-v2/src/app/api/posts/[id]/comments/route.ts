import { z } from "zod";
import { CommunityService } from "@/lib/services/community.service";
import { requireUser } from "@/lib/auth-guard";

const communityService = new CommunityService();
const schema = z.object({ content: z.string().min(1).max(1000) });

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await requireUser();
    const comments = await communityService.listComments(id);
    return Response.json({ data: comments });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await requireUser();
    const body = await request.json();
    const { content } = schema.parse(body);
    const comment = await communityService.addComment(user.id, id, content);
    return Response.json({ data: comment }, { status: 201 });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
