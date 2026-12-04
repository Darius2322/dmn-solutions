import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { ClassReviewsList } from "@/components/admin/class-reviews-list";

export const dynamic = "force-dynamic";

export default async function ClassReviewsPage() {
  const supabase = createSupabaseAdminClient() as any;
  const { data } = await supabase.from("class_reviews").select("*").order("created_at", { ascending: false }).limit(200);
  const waiting = (data ?? []).filter((r: any) => !r.approved).length;
  return (
    <div>
      <h1 className="text-xl font-semibold text-foreground">Class reviews</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {waiting > 0 ? `${waiting} waiting for your approval.` : "Approve reviews to show them on the classes site."}
      </p>
      <ClassReviewsList reviews={data ?? []} />
    </div>
  );
}
