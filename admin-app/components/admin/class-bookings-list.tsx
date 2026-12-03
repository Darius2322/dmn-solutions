"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Phone } from "lucide-react";
import { setBookingStatus } from "@/lib/actions/admin/classes";

type Booking = {
  id: string; created_at: string; full_name: string; phone: string; email: string | null;
  choice_type: string; choice_name: string; mode: string; preferred_time: string | null;
  notes: string | null; status: string;
};

export function ClassBookingsList({ bookings }: { bookings: Booking[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function change(id: string, status: string) {
    startTransition(async () => { await setBookingStatus(id, status); router.refresh(); });
  }

  if (bookings.length === 0) return <p className="mt-4 text-sm text-muted-foreground">No bookings yet.</p>;

  return (
    <div className="mt-4 space-y-3">
      {bookings.map((b) => (
        <div key={b.id} className="rounded-lg border border-border bg-surface p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-foreground">{b.full_name}</p>
              <p className="text-xs text-muted-foreground">
                {b.choice_name} ({b.choice_type}) &middot; {b.mode === "online" ? "Online" : "In person"}
                {b.preferred_time ? ` · ${b.preferred_time}` : ""}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{new Date(b.created_at).toLocaleString()}</p>
            </div>
            <select
              value={b.status}
              disabled={isPending}
              onChange={(e) => change(b.id, e.target.value)}
              className="rounded-md border border-border bg-background px-2 py-1 text-xs"
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <a href={`tel:${b.phone}`} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">
              <Phone className="h-3 w-3" /> Call {b.phone}
            </a>
            <a href={`https://wa.me/${b.phone.replace(/[^0-9]/g, "")}`} className="rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">
              WhatsApp
            </a>
            {b.email && (
              <a href={`mailto:${b.email}`} className="rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">
                Email
              </a>
            )}
          </div>
          {b.notes && <p className="mt-2 text-xs text-muted-foreground">{b.notes}</p>}
        </div>
      ))}
    </div>
  );
}
