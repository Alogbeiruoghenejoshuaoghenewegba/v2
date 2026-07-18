import { CommunityService } from "@/lib/services/community.service";
import { requireUser } from "@/lib/auth-guard";

const communityService = new CommunityService();

export async function GET() {
  try {
    const user = await requireUser();
    const rooms = await communityService.listRooms(user.id);
    return Response.json({ data: rooms });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
