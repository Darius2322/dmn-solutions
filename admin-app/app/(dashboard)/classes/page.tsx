import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { ClassItemsManager } from "@/components/admin/class-items-manager";
import { ClassBookingsList } from "@/components/admin/class-bookings-list";

export const dynamic = "force-dynamic";

export default async function AdminClassesPage() {
  const supabase = createSupabaseAdminClient() as any;
  const { data: items } = await supabase.from("class_items").select("*").order("sort");
  const { data: bookings } = await supabase
    .from("class_bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  const newCount = (bookings ?? []).filter((b: any) => b.status === "new").length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-foreground">Computer classes</h1>
        <a
          href="https://classes.dmnsolutions.co.ke"
          target="_blank"
          rel="noreferrer"
          className="rounded-md border border-border px-4 py-2 text-sm text-foreground hover:bg-background"
        >
          Open classes site
        </a>
      </div>

      <div className="mt-8">
        <ClassItemsManager items={items ?? []} />
      </div>

      <div className="mt-12">
        <h2 className="text-base font-semibold text-foreground">
          Bookings{newCount > 0 ? ` (${newCount} new)` : ""}
        </h2>
        <ClassBookingsList bookings={bookings ?? []} />
      </div>
    </div>
  );
}
