import { NotificationService } from "@/lib/services/notification.service";
import { requireUser } from "@/lib/auth-guard";

const notificationService = new NotificationService();

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await requireUser();
    await notificationService.markRead(user.id, id);
    return Response.json({ data: { read: true } });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
