import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { SiteSections } from "@/components/admin/site-sections";

export const dynamic = "force-dynamic";

export default async function SectionsPage() {
  const supabase = createSupabaseAdminClient() as any;
  const { data } = await supabase.from("site_settings").select("*").order("key");
  return (
    <div>
      <h1 className="text-xl font-semibold text-foreground">Site on/off</h1>
      <p className="mt-1 text-sm text-muted-foreground">Turn the classes or the founder portfolio off and on. Changes show to visitors within seconds.</p>
      <SiteSections sections={data ?? []} />
    </div>
  );
}
