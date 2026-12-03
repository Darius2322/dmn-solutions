import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { ClassItemsManager } from "@/components/admin/class-items-manager";

export const dynamic = "force-dynamic";

export default async function ClassCataloguePage() {
  const supabase = createSupabaseAdminClient() as any;
  const { data } = await supabase.from("class_items").select("*").order("sort");
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-foreground">Classes and packages</h1>
        <a href="https://classes.dmnsolutions.co.ke" target="_blank" rel="noreferrer" className="rounded-md border border-border px-4 py-2 text-sm text-foreground hover:bg-background">
          Open classes site
        </a>
      </div>
      <div className="mt-6">
        <ClassItemsManager items={data ?? []} />
      </div>
    </div>
  );
}
