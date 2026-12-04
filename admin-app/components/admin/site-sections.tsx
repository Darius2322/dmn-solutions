"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { saveSiteSection } from "@/lib/actions/admin/site-sections";

type Section = { key: string; label: string; enabled: boolean; message: string | null };

function Row({ s }: { s: Section }) {
  const [enabled, setEnabled] = useState(s.enabled);
  const [message, setMessage] = useState(s.message ?? "");
  const [status, setStatus] = useState("");
  const [isPending, startTransition] = useTransition();

  function save(next: boolean) {
    setStatus("");
    startTransition(async () => {
      const r = await saveSiteSection(s.key, next, message);
      if (!r.success) { setEnabled(!next); setStatus(r.error); return; }
      setStatus(next ? "Switched on" : "Switched off");
    });
  }

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-foreground">{s.label}</p>
          <p className={`mt-1 text-xs font-medium ${enabled ? "text-success" : "text-error"}`}>{enabled ? "ON, visible to visitors" : "OFF, visitors see a closed message"}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label={s.label}
          disabled={isPending}
          onClick={() => { const next = !enabled; setEnabled(next); save(next); }}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${enabled ? "bg-primary" : "bg-muted-foreground/30"}`}
        >
          <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${enabled ? "left-[22px]" : "left-0.5"}`} />
        </button>
      </div>
      <label className="mt-3 block text-xs font-medium text-muted-foreground">Message shown when it is off (optional)</label>
      <textarea rows={2} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. Classes are full this month. Back on 1 January." className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" />
      <div className="mt-2 flex items-center gap-3 text-xs">
        <button type="button" disabled={isPending} onClick={() => save(enabled)} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background disabled:opacity-60">
          {isPending && <Loader2 className="h-3 w-3 animate-spin" />} Save message
        </button>
        {status && <span className="text-muted-foreground">{status}</span>}
      </div>
    </div>
  );
}

export function SiteSections({ sections }: { sections: Section[] }) {
  return <div className="mt-5 space-y-3">{sections.map((s) => <Row key={s.key} s={s} />)}</div>;
}
