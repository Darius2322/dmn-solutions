"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, EyeOff, Trash2 } from "lucide-react";
import { setClassReviewApproved, deleteClassReview } from "@/lib/actions/admin/classes";

type Review = { id: string; created_at: string; name: string; rating: number; comment: string; class_name: string | null; approved: boolean };

export function ClassReviewsList({ reviews }: { reviews: Review[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function approve(id: string, approved: boolean) {
    startTransition(async () => { await setClassReviewApproved(id, approved); router.refresh(); });
  }
  function remove(id: string) {
    if (!window.confirm("Delete this review?")) return;
    startTransition(async () => { await deleteClassReview(id); router.refresh(); });
  }

  if (reviews.length === 0) return <p className="mt-6 text-sm text-muted-foreground">No reviews yet.</p>;

  return (
    <div className="mt-5 space-y-3">
      {reviews.map((r) => (
        <div key={r.id} className="rounded-lg border border-border bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
              <p className="text-xs text-muted-foreground">
                {r.class_name ? `${r.class_name} · ` : ""}{new Date(r.created_at).toLocaleDateString()}
              </p>
            </div>
            <span className="text-sm tracking-widest text-warning" aria-label={`${r.rating} out of 5`}>
              {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
            </span>
          </div>
          <p className="mt-2 text-sm text-foreground">{r.comment}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-xs">
            <span className={`rounded-full px-2.5 py-0.5 font-medium ${r.approved ? "bg-success/10 text-success" : "bg-error/10 text-error"}`}>
              {r.approved ? "Visible on site" : "Waiting for approval"}
            </span>
            <span className="flex-1" />
            {r.approved ? (
              <button type="button" disabled={isPending} onClick={() => approve(r.id, false)} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background"><EyeOff className="h-3 w-3" /> Hide</button>
            ) : (
              <button type="button" disabled={isPending} onClick={() => approve(r.id, true)} className="flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:bg-primary/90"><Check className="h-3 w-3" /> Approve</button>
            )}
            <button type="button" disabled={isPending} onClick={() => remove(r.id)} className="flex items-center gap-1 rounded-md border border-error/30 px-3 py-1.5 text-error hover:bg-error/5"><Trash2 className="h-3 w-3" /> Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
