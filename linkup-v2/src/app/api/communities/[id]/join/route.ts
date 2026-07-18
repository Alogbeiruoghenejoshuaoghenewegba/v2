import { CommunityService } from "@/lib/services/community.service";
import { requireUser } from "@/lib/auth-guard";

const communityService = new CommunityService();

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await requireUser();
    await communityService.join(user.id, id);
    return Response.json({ data: { joined: true } });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
