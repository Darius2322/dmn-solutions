import Link from "next/link";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { ClassBookingsList } from "@/components/admin/class-bookings-list";
import { ExportCsv } from "@/components/admin/export-csv";

export const dynamic = "force-dynamic";

const TABS: [string, string][] = [
  ["all", "All"], ["new", "New"], ["contacted", "In touch"], ["confirmed", "Accepted"], ["declined", "Declined"], ["cancelled", "Cancelled"],
];

export default async function ClassRequestsPage({ searchParams }: { searchParams: { status?: string } }) {
  const supabase = createSupabaseAdminClient() as any;
  const { data } = await supabase.from("class_bookings").select("*").order("created_at", { ascending: false }).limit(300);
  const all = data ?? [];
  const status = searchParams.status ?? "all";
  const counts: Record<string, number> = { all: all.length };
  for (const b of all) counts[b.status] = (counts[b.status] ?? 0) + 1;
  const list = status === "all" ? all : all.filter((b: any) => b.status === status);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Class requests</h1>
          <p className="mt-1 text-sm text-muted-foreground">People who asked to join a class. Accept them or follow up.</p>
        </div>
        <ExportCsv rows={all} filename="class-requests.csv" />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {TABS.map(([key, label]) => (
          <Link
            key={key}
            href={key === "all" ? "/classes/bookings" : `/classes/bookings?status=${key}`}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${status === key ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
          >
            {label}
            <span className={`rounded-full px-1.5 text-[11px] ${key === "new" && (counts.new ?? 0) > 0 ? "bg-error text-white" : "bg-muted-foreground/10"}`}>{counts[key] ?? 0}</span>
          </Link>
        ))}
      </div>
      <ClassBookingsList bookings={list} />
    </div>
  );
}
