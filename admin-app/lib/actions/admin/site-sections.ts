"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { getCurrentAdmin } from "@/lib/auth/admin";

export async function saveSiteSection(key: string, enabled: boolean, message: string) {
  const admin = await getCurrentAdmin();
  if (!admin) return { success: false as const, error: "Not authorized" };
  const supabase = createSupabaseAdminClient() as any;
  const { error } = await supabase
    .from("site_settings")
    .update({ enabled, message: message.trim() || null, updated_at: new Date().toISOString() })
    .eq("key", key);
  if (error) return { success: false as const, error: "Could not save" };
  revalidatePath("/sections");
  return { success: true as const };
}
