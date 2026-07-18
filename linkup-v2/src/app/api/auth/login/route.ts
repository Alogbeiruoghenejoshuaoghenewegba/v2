import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/validation/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = loginSchema.parse(body);

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      return NextResponse.json({ error: { message: "Invalid email or password." } }, { status: 401 });
    }

    return NextResponse.json({ data: { userId: data.user.id } });
  } catch {
    return NextResponse.json({ error: { message: "Something went wrong. Please try again." } }, { status: 400 });
  }
}
