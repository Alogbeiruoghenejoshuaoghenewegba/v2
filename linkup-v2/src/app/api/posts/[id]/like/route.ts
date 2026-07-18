import { CommunityService } from "@/lib/services/community.service";
import { requireUser } from "@/lib/auth-guard";

const communityService = new CommunityService();

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await requireUser();
    const result = await communityService.toggleLike(user.id, id);
    return Response.json({ data: result });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
