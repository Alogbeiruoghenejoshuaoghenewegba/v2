import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { forgotPasswordSchema } from "@/lib/validation/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = forgotPasswordSchema.parse(body);

    const supabase = await createSupabaseServerClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/reset-password`,
    });

    // Same response regardless of whether the email exists — avoids account enumeration.
    return NextResponse.json({ data: { message: "If an account exists for that email, a reset link has been sent." } });
  } catch {
    return NextResponse.json({ error: { message: "Something went wrong. Please try again." } }, { status: 400 });
  }
}
