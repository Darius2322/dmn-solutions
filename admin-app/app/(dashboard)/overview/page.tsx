import Link from "next/link";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const CARDS: [string, string, string][] = [
  ["service_request", "Service requests", "/requests"],
  ["contact_message", "Messages", "/messages"],
  ["support_submission", "Support", "/support"],
  ["class_booking", "Class requests", "/classes/bookings"],
  ["class_review", "Class reviews", "/classes/reviews"],
  ["review", "Reviews", "/reviews"],
  ["referral", "Referrals", "/referrals"],
];

export default async function OverviewPage() {
  const supabase = createSupabaseAdminClient() as any;
  const { data: notes } = await supabase.from("notifications").select("type").eq("recipient_type", "admin").eq("read", false).limit(2000);
  const counts: Record<string, number> = {};
  for (const n of notes ?? []) counts[n.type] = (counts[n.type] ?? 0) + 1;
  const { data: recent } = await supabase.from("class_bookings").select("id, full_name, choice_name, status, created_at, ref_code").order("created_at", { ascending: false }).limit(5);
  const { count: pendingReviews } = await supabase.from("class_reviews").select("id", { count: "exact", head: true }).eq("approved", false);

  return (
    <div>
      <h1 className="text-xl font-semibold text-foreground">At a glance</h1>
      <p className="mt-1 text-sm text-muted-foreground">What needs your attention right now.</p>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CARDS.map(([type, label, href]) => (
          <Link key={type} href={href} className="rounded-lg border border-border bg-surface p-4 hover:border-primary">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className={`mt-1 text-2xl font-semibold ${(counts[type] ?? 0) > 0 ? "text-error" : "text-foreground"}`}>{counts[type] ?? 0}</p>
            <p className="text-[11px] text-muted-foreground">new</p>
          </Link>
        ))}
        <Link href="/classes/reviews" className="rounded-lg border border-border bg-surface p-4 hover:border-primary">
          <p className="text-xs text-muted-foreground">Reviews to approve</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{pendingReviews ?? 0}</p>
        </Link>
      </div>
      <h2 className="mt-8 text-sm font-semibold text-foreground">Latest class requests</h2>
      <div className="mt-3 space-y-2">
        {(recent ?? []).length === 0 && <p className="text-sm text-muted-foreground">No class requests yet.</p>}
        {(recent ?? []).map((b: any) => (
          <Link key={b.id} href="/classes/bookings" className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3 text-sm hover:border-primary">
            <span><span className="font-medium text-foreground">{b.full_name}</span> <span className="text-muted-foreground">· {b.choice_name}</span></span>
            <span className="text-xs capitalize text-muted-foreground">{b.status} · {b.ref_code}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
