import { z } from "zod";
import { CommunityService } from "@/lib/services/community.service";
import { requireUser } from "@/lib/auth-guard";

const communityService = new CommunityService();
const createSchema = z.object({ content: z.string().min(1).max(2000), imageUrl: z.string().url().optional() });

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await requireUser();
    const posts = await communityService.listPosts(id);
    return Response.json({ data: posts });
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
    const { content, imageUrl } = createSchema.parse(body);

    const post = await communityService.createPost(user.id, id, content, imageUrl);
    return Response.json({ data: post }, { status: 201 });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
