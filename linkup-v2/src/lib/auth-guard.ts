import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function requireUser(): Promise<{ id: string; email: string }> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw Object.assign(new Error("Sign in required."), { status: 401 });
  }
  return { id: user.id, email: user.email! };
}
