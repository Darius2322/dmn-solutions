"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/auth/admin";

export type ClassItemInput = {
  id?: string;
  kind: "class" | "package";
  name: string;
  summary: string;
  learn: string;
  level: string;
  price_text: string;
  logo_letter: string;
  logo_color: string;
  photo_url: string;
  sort: number;
  active: boolean;
};

export async function saveClassItem(input: ClassItemInput) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  const photo = input.photo_url.trim();
  if (photo && !photo.startsWith("https://")) {
    return { success: false as const, error: "Photo link must start with https://" };
  }
  const row = {
    kind: input.kind,
    name: input.name.trim(),
    summary: input.summary.trim(),
    learn: input.learn,
    level: input.level.trim() || null,
    price_text: input.price_text.trim() || null,
    logo_letter: input.logo_letter.trim().slice(0, 3) || null,
    logo_color: input.logo_color.trim() || "#0F6CBD",
    photo_url: photo || null,
    sort: Number.isFinite(input.sort) ? input.sort : 0,
    active: input.active,
  };
  const supabase = createSupabaseAdminClient() as any;
  const { error } = input.id
    ? await supabase.from("class_items").update(row).eq("id", input.id)
    : await supabase.from("class_items").insert(row);
  if (error) return { success: false as const, error: "Could not save" };
  revalidatePath("/classes");
  return { success: true as const };
}

export async function setClassItemActive(id: string, active: boolean) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  const supabase = createSupabaseAdminClient() as any;
  const { error } = await supabase.from("class_items").update({ active }).eq("id", id);
  if (error) return { success: false as const, error: "Could not update" };
  revalidatePath("/classes");
  return { success: true as const };
}

export async function deleteClassItem(id: string) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  const supabase = createSupabaseAdminClient() as any;
  const { error } = await supabase.from("class_items").delete().eq("id", id);
  if (error) return { success: false as const, error: "Could not delete" };
  revalidatePath("/classes");
  return { success: true as const };
}

export async function setBookingStatus(id: string, status: string) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  if (!["new", "contacted", "confirmed", "cancelled"].includes(status)) {
    return { success: false as const, error: "Invalid status" };
  }
  const supabase = createSupabaseAdminClient() as any;
  const { error } = await supabase.from("class_bookings").update({ status }).eq("id", id);
  if (error) return { success: false as const, error: "Could not update" };
  revalidatePath("/classes");
  return { success: true as const };
}
