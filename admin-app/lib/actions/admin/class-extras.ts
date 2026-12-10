"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/auth/admin";

export async function issueCertificate(bookingId: string, name: string, className: string) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  const supabase = createSupabaseAdminClient() as any;
  const { data: existing } = await supabase.from("class_certificates").select("code").eq("booking_id", bookingId).eq("revoked", false).maybeSingle();
  if (existing?.code) return { success: true as const, code: existing.code as string };
  const { data, error } = await supabase
    .from("class_certificates")
    .insert({ booking_id: bookingId, name, class_name: className })
    .select("code")
    .single();
  if (error || !data) return { success: false as const, error: "Could not issue the certificate" };
  revalidatePath("/classes/bookings");
  return { success: true as const, code: data.code as string };
}

export async function uploadClassPhoto(formData: FormData) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  const file = formData.get("file") as File | null;
  if (!file || !file.size) return { success: false as const, error: "Choose a photo first" };
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return { success: false as const, error: "Use a JPG, PNG or WebP photo" };
  }
  if (file.size > 3 * 1024 * 1024) return { success: false as const, error: "Photo must be under 3 MB" };
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const supabase = createSupabaseAdminClient() as any;
  const { error } = await supabase.storage.from("class-photos").upload(path, file, { contentType: file.type, upsert: false });
  if (error) return { success: false as const, error: "Upload failed" };
  const { data } = supabase.storage.from("class-photos").getPublicUrl(path);
  return { success: true as const, url: data.publicUrl as string };
}
