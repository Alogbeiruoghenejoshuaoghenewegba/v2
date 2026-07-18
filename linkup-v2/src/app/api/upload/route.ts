import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth-guard";
import { db } from "@/lib/db";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return Response.json({ error: { message: "No file provided." } }, { status: 400 });
    }
    if (!ALLOWED.includes(file.type)) {
      return Response.json({ error: { message: "Only JPEG, PNG, WebP, or GIF images are allowed." } }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return Response.json({ error: { message: "File must be smaller than 5MB." } }, { status: 400 });
    }

    const supabase = await createSupabaseServerClient();
    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `avatars/${user.id}/${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage.from("linkup-uploads").upload(path, file, {
      contentType: file.type,
      upsert: false,
    });
    if (uploadError) {
      return Response.json({ error: { message: `Upload failed: ${uploadError.message}` } }, { status: 500 });
    }

    const { data } = supabase.storage.from("linkup-uploads").getPublicUrl(path);
    await db.profile.update({ where: { userId: user.id }, data: { avatarUrl: data.publicUrl } });

    return Response.json({ data: { url: data.publicUrl } });
  } catch (error: any) {
    const status = error?.status ?? 400;
    return Response.json({ error: { message: error?.message ?? "Something went wrong." } }, { status });
  }
}
