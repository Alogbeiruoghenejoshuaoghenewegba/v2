import { NotificationService } from "@/lib/services/notification.service";
import { requireUser } from "@/lib/auth-guard";

const notificationService = new NotificationService();

export async function GET() {
  try {
    const user = await requireUser();
    const [items, unreadCount] = await Promise.all([
      notificationService.list(user.id),
      notificationService.unreadCount(user.id),
    ]);
    return Response.json({ data: { items, unreadCount } });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}

export async function PATCH() {
  try {
    const user = await requireUser();
    await notificationService.markAllRead(user.id);
    return Response.json({ data: { markedAllRead: true } });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
