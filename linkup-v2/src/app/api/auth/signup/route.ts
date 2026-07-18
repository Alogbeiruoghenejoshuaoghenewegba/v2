import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { signUpSchema } from "@/lib/validation/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, nickname } = signUpSchema.parse(body);

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
        data: { nickname },
      },
    });

    if (error) {
      return NextResponse.json({ error: { message: error.message } }, { status: 400 });
    }
    if (!data.user) {
      return NextResponse.json({ error: { message: "Sign up did not return a user." } }, { status: 500 });
    }

    await db.user.upsert({
      where: { id: data.user.id },
      create: { id: data.user.id, email },
      update: { email },
    });
    await db.profile.upsert({
      where: { userId: data.user.id },
      create: { userId: data.user.id, nickname },
      update: { nickname },
    });

    return NextResponse.json({
      data: { userId: data.user.id, needsEmailVerification: !data.session },
    });
  } catch (error) {
    return NextResponse.json({ error: { message: "Something went wrong. Please try again." } }, { status: 400 });
  }
}
