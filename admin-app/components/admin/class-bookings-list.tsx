"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Phone, MessageCircle, Mail, Check, X, PhoneCall, Loader2 } from "lucide-react";
import { setBookingStatus } from "@/lib/actions/admin/classes";

type Booking = {
  id: string; created_at: string; full_name: string; phone: string; email: string | null;
  choice_type: string; choice_name: string; mode: string; preferred_time: string | null;
  notes: string | null; status: string;
};

const CHIP: Record<string, string> = {
  new: "bg-error/10 text-error",
  contacted: "bg-warning/10 text-warning",
  confirmed: "bg-success/10 text-success",
  cancelled: "bg-muted-foreground/10 text-muted-foreground",
};

function waNumber(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? `254${d.slice(1)}` : d;
}

export function ClassBookingsList({ bookings }: { bookings: Booking[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function change(id: string, status: string) {
    startTransition(async () => {
      await setBookingStatus(id, status);
      router.refresh();
    });
  }

  if (bookings.length === 0) {
    return <p className="mt-6 text-sm text-muted-foreground">Nothing here yet.</p>;
  }

  return (
    <div className="mt-5 space-y-3">
      {bookings.map((b) => {
        const label = `${b.choice_name} (${b.mode === "online" ? "online" : "in person"})`;
        const hello = `Hello ${b.full_name}, this is DMN Solutions about your request to join ${label}.`;
        return (
          <div key={b.id} className="rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-foreground">{b.full_name}</p>
                <p className="text-sm text-foreground">{label}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {b.choice_type === "package" ? "Package" : "Class"}
                  {b.preferred_time ? ` · ${b.preferred_time}` : ""} · {new Date(b.created_at).toLocaleString()}
                </p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${CHIP[b.status] ?? CHIP.new}`}>{b.status}</span>
            </div>

            {b.notes && <p className="mt-2 text-xs text-muted-foreground">{b.notes}</p>}

            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <a href={`tel:${b.phone}`} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">
                <Phone className="h-3 w-3" /> {b.phone}
              </a>
              <a
                href={`https://wa.me/${waNumber(b.phone)}?text=${encodeURIComponent(hello)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background"
              >
                <MessageCircle className="h-3 w-3" /> WhatsApp
              </a>
              {b.email && (
                <a href={`mailto:${b.email}?subject=${encodeURIComponent("Your DMN class request")}`} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">
                  <Mail className="h-3 w-3" /> Email
                </a>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-3 text-xs">
              {b.status !== "confirmed" && (
                <button type="button" disabled={isPending} onClick={() => change(b.id, "confirmed")} className="flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
                  {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <Check className="h-3 w-3" />} Confirm
                </button>
              )}
              {b.status === "new" && (
                <button type="button" disabled={isPending} onClick={() => change(b.id, "contacted")} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background disabled:opacity-60">
                  <PhoneCall className="h-3 w-3" /> Mark contacted
                </button>
              )}
              {b.status !== "cancelled" && (
                <button type="button" disabled={isPending} onClick={() => change(b.id, "cancelled")} className="flex items-center gap-1 rounded-md border border-error/30 px-3 py-1.5 text-error hover:bg-error/5 disabled:opacity-60">
                  <X className="h-3 w-3" /> Cancel
                </button>
              )}
              {b.status !== "new" && (
                <button type="button" disabled={isPending} onClick={() => change(b.id, "new")} className="rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground disabled:opacity-60">
                  Reopen
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
