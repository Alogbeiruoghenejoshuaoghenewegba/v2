import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth-guard";

const updateSchema = z.object({
  nickname: z.string().min(2).max(24).optional(),
  bio: z.string().max(280).optional(),
});

export async function GET() {
  try {
    const user = await requireUser();
    const record = await db.user.findUnique({ where: { id: user.id }, include: { profile: true } });
    return Response.json({ data: record });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await requireUser();
    const body = await request.json();
    const input = updateSchema.parse(body);
    const profile = await db.profile.update({ where: { userId: user.id }, data: input });
    return Response.json({ data: profile });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
