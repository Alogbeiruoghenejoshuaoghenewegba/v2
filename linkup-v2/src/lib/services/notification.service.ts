import { db } from "@/lib/db";
import type { NotificationType } from "@prisma/client";

export class NotificationService {
  async create(input: { userId: string; type: NotificationType; title: string; body?: string; link?: string }) {
    return db.notification.create({ data: input });
  }

  async list(userId: string) {
    return db.notification.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 50 });
  }

  async unreadCount(userId: string) {
    return db.notification.count({ where: { userId, isRead: false } });
  }

  async markRead(userId: string, id: string) {
    return db.notification.updateMany({ where: { id, userId }, data: { isRead: true } });
  }

  async markAllRead(userId: string) {
    return db.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
  }
}
