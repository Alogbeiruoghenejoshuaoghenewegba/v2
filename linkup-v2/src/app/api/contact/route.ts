import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  message: z.string().min(1).max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const input = contactSchema.parse(body);

    await db.contactMessage.create({ data: input });

    return NextResponse.json({ data: { received: true } });
  } catch {
    return NextResponse.json({ error: { message: "Invalid message." } }, { status: 400 });
  }
}
