"use client";

import { useState } from "react";
import { X, Check } from "lucide-react";

type Item = {
  id: string;
  kind: "class" | "package";
  name: string;
  summary: string;
  learn: string | null;
  level: string | null;
  price_text: string | null;
  logo_letter: string | null;
  logo_color: string | null;
  photo_url: string | null;
};

function hex(c?: string | null) {
  return c && /^#[0-9a-f]{3,8}$/i.test(c) ? c : "#0F6CBD";
}

function Logo({ item, size = "h-16 w-16 text-2xl" }: { item: Item; size?: string }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl font-bold text-white shadow ${size}`}
      style={{ background: hex(item.logo_color) }}
    >
      {item.logo_letter || item.name.charAt(0)}
    </div>
  );
}

function Thumb({ item }: { item: Item }) {
  if (item.photo_url && item.photo_url.startsWith("https://")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={item.photo_url} alt={item.name} loading="lazy" className="h-full w-full object-cover" />;
  }
  return <Logo item={item} />;
}

function Overlay({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-lg border border-border bg-surface p-6 shadow-xl">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded p-1 text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

const field = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm";
const label = "mb-1 block text-xs font-medium text-muted-foreground";

export function ClassesGrid({ items }: { items: Item[] }) {
  const [detail, setDetail] = useState<Item | null>(null);
  const [booking, setBooking] = useState<{ item: Item | null } | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [summary, setSummary] = useState("");
  const [form, setForm] = useState({ choice: "", name: "", phone: "", email: "", mode: "online", time: "" });

  const classes = items.filter((i) => i.kind === "class");
  const packages = items.filter((i) => i.kind === "package");

  function openBooking(item: Item | null) {
    setDetail(null);
    setState("idle");
    setForm((f) => ({ ...f, choice: item ? item.id : items[0]?.id ?? "" }));
    setBooking({ item });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const chosen = items.find((i) => i.id === form.choice);
    if (!chosen) return;
    setState("sending");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/class_bookings`, {
        method: "POST",
        headers: {
          apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          full_name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || null,
          choice_type: chosen.kind,
          choice_name: chosen.name,
          mode: form.mode,
          preferred_time: form.time.trim() || null,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setSummary(`${chosen.name} (${form.mode === "online" ? "online" : "in person"})`);
      setState("done");
      setForm({ choice: chosen.id, name: "", phone: "", email: "", mode: "online", time: "" });
    } catch {
      setState("error");
    }
  }

  function renderGroup(title: string, list: Item[]) {
    if (list.length === 0) return null;
    return (
      <div className="mt-8 first:mt-0">
        <h3 className="mb-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</h3>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {list.map((item) => (
            <button key={item.id} type="button" onClick={() => setDetail(item)} className="group text-left">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-surface-muted transition-colors group-hover:bg-primary/5">
                <Thumb item={item} />
              </div>
              <p className="mt-3 text-sm font-medium text-foreground group-hover:text-primary">{item.name}</p>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.summary}</p>
              {item.price_text && <p className="mt-2 text-xs font-medium text-secondary">{item.price_text}</p>}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {renderGroup("Classes", classes)}
      {renderGroup("Packages", packages)}

      {detail && (
        <Overlay onClose={() => setDetail(null)}>
          <Logo item={detail} size="h-14 w-14 text-xl" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">{detail.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{detail.summary}</p>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {detail.kind === "package" ? "Included" : "What you will learn"}
          </p>
          <ul className="mt-2 space-y-2">
            {(detail.learn ?? "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => (
              <li key={l} className="flex items-start gap-2 text-sm text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {l}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            {detail.level ? `Level: ${detail.level}. ` : ""}
            {detail.price_text ?? ""}
          </p>
          <button
            type="button"
            onClick={() => openBooking(detail)}
            className="mt-5 w-full rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Book this
          </button>
        </Overlay>
      )}

      {booking && (
        <Overlay onClose={() => setBooking(null)}>
          {state === "done" ? (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-6 w-6 text-primary" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Booking received</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We received your booking for {summary}. We will contact you shortly to confirm.
              </p>
              <button type="button" onClick={() => setBooking(null)} className="mt-5 w-full rounded-md border border-border px-4 py-2.5 text-sm text-foreground hover:bg-background">
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h3 className="text-lg font-semibold text-foreground">Book a class</h3>
              <p className="mt-1 text-sm text-muted-foreground">Tell us how to reach you and we will confirm your slot.</p>
              <div className="mt-4 space-y-3">
                <div>
                  <label className={label}>Class or package</label>
                  <select value={form.choice} onChange={(e) => setForm({ ...form, choice: e.target.value })} className={field}>
                    {items.map((i) => (
                      <option key={i.id} value={i.id}>{i.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label}>Full name</label>
                  <input required minLength={2} maxLength={120} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                </div>
                <div>
                  <label className={label}>Phone (WhatsApp if possible)</label>
                  <input required type="tel" minLength={7} maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} />
                </div>
                <div>
                  <label className={label}>Email (optional)</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={label}>Learn</label>
                    <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })} className={field}>
                      <option value="online">Online</option>
                      <option value="in_person">In person</option>
                    </select>
                  </div>
                  <div>
                    <label className={label}>Preferred time</label>
                    <input maxLength={200} placeholder="e.g. evenings" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={field} />
                  </div>
                </div>
                {state === "error" && <p className="text-sm text-error">Could not send. Please try again.</p>}
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="w-full rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-hover disabled:opacity-60"
                >
                  {state === "sending" ? "Sending..." : "Send booking"}
                </button>
              </div>
            </form>
          )}
        </Overlay>
      )}
    </>
  );
}
