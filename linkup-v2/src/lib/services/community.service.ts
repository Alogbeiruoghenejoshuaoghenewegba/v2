import { db } from "@/lib/db";
import { NotificationService } from "./notification.service";

const notifications = new NotificationService();

export class CommunityService {
  async listRooms(userId: string) {
    const rooms = await db.community.findMany({ orderBy: { name: "asc" } });
    const memberships = await db.communityMember.findMany({ where: { userId }, select: { communityId: true } });
    const joined = new Set(memberships.map((m) => m.communityId));

    const counts = await db.communityMember.groupBy({ by: ["communityId"], _count: { _all: true } });
    const countMap = new Map(counts.map((c) => [c.communityId, c._count._all]));

    return rooms.map((r) => ({ ...r, memberCount: countMap.get(r.id) ?? 0, isJoined: joined.has(r.id) }));
  }

  async getRoomBySlug(slug: string) {
    return db.community.findUnique({ where: { slug } });
  }

  async join(userId: string, communityId: string) {
    return db.communityMember.upsert({
      where: { communityId_userId: { communityId, userId } },
      create: { communityId, userId },
      update: {},
    });
  }

  async listPosts(communityId: string) {
    return db.post.findMany({
      where: { communityId, deletedAt: null },
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        user: { include: { profile: true } },
        _count: { select: { comments: true, likes: true } },
      },
    });
  }

  async createPost(userId: string, communityId: string, content: string, imageUrl?: string) {
    await this.join(userId, communityId);
    return db.post.create({
      data: { communityId, userId, content, imageUrl },
      include: { user: { include: { profile: true } }, _count: { select: { comments: true, likes: true } } },
    });
  }

  async toggleLike(userId: string, postId: string) {
    const existing = await db.postLike.findUnique({ where: { postId_userId: { postId, userId } } });
    if (existing) {
      await db.postLike.delete({ where: { id: existing.id } });
      return { liked: false };
    }
    await db.postLike.create({ data: { postId, userId } });

    const post = await db.post.findUnique({ where: { id: postId } });
    if (post && post.userId !== userId) {
      await notifications
        .create({ userId: post.userId, type: "LIKE", title: "Someone liked your post", link: `/community` })
        .catch(() => {});
    }
    return { liked: true };
  }

  async listComments(postId: string) {
    return db.comment.findMany({
      where: { postId },
      orderBy: { createdAt: "asc" },
      include: { user: { include: { profile: true } } },
    });
  }

  async addComment(userId: string, postId: string, content: string) {
    const comment = await db.comment.create({
      data: { postId, userId, content },
      include: { user: { include: { profile: true } } },
    });

    const post = await db.post.findUnique({ where: { id: postId } });
    if (post && post.userId !== userId) {
      await notifications
        .create({ userId: post.userId, type: "COMMENT", title: "Someone commented on your post", body: content.slice(0, 80), link: `/community` })
        .catch(() => {});
    }
    return comment;
  }
}
