"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Eye, EyeOff, Trash2, X, Loader2 } from "lucide-react";
import { uploadClassPhoto } from "@/lib/actions/admin/class-extras";
import { saveClassItem, setClassItemActive, deleteClassItem, type ClassItemInput } from "@/lib/actions/admin/classes";

type Item = {
  id: string; kind: "class" | "package"; name: string; summary: string; learn: string | null;
  level: string | null; price_text: string | null; logo_letter: string | null; logo_color: string | null;
  photo_url: string | null; sort: number; active: boolean;
};

const field = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm";
const lbl = "mb-1 block text-xs font-medium text-muted-foreground";

function blank(): ClassItemInput {
  return { kind: "class", name: "", summary: "", learn: "", level: "Beginner friendly", price_text: "Contact us for price",
    logo_letter: "", logo_color: "#0F6CBD", photo_url: "", sort: 0, active: true };
}

export function ClassItemsManager({ items }: { items: Item[] }) {
  const router = useRouter();
  const [form, setForm] = useState<ClassItemInput | null>(null);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function pickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    startTransition(async () => {
      const r = await uploadClassPhoto(fd);
      if (!r.success) { setError(r.error); return; }
      setForm((f) => (f ? { ...f, photo_url: r.url } : f));
    });
  }

  function edit(i: Item) {
    setError("");
    setForm({
      id: i.id, kind: i.kind, name: i.name, summary: i.summary, learn: i.learn ?? "", level: i.level ?? "",
      price_text: i.price_text ?? "", logo_letter: i.logo_letter ?? "", logo_color: i.logo_color ?? "#0F6CBD",
      photo_url: i.photo_url ?? "", sort: i.sort, active: i.active,
    });
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setError("");
    startTransition(async () => {
      const r = await saveClassItem(form);
      if (!r.success) { setError(r.error); return; }
      setForm(null);
      router.refresh();
    });
  }

  function toggle(i: Item) {
    startTransition(async () => { await setClassItemActive(i.id, !i.active); router.refresh(); });
  }

  function remove(i: Item) {
    if (!window.confirm(`Delete ${i.name}? This cannot be undone.`)) return;
    startTransition(async () => { await deleteClassItem(i.id); router.refresh(); });
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Classes and packages</h2>
        <button
          type="button"
          onClick={() => { setError(""); setForm({ ...blank(), sort: items.length + 1 }); }}
          className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {items.map((i) => (
          <div key={i.id} className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white" style={{ background: i.logo_color ?? "#0F6CBD" }}>
              {i.logo_letter || i.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{i.name}</p>
              <p className="text-xs text-muted-foreground">{i.kind === "package" ? "Package" : "Class"} &middot; {i.price_text ?? "No price"}</p>
            </div>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${i.active ? "bg-success/10 text-success" : "bg-muted-foreground/10 text-muted-foreground"}`}>
              {i.active ? "Visible" : "Hidden"}
            </span>
            <button type="button" onClick={() => edit(i)} aria-label="Edit" className="rounded-md border border-border p-2 hover:bg-background"><Pencil className="h-3.5 w-3.5" /></button>
            <button type="button" disabled={isPending} onClick={() => toggle(i)} aria-label={i.active ? "Hide" : "Show"} className="rounded-md border border-border p-2 hover:bg-background">
              {i.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </button>
            <button type="button" disabled={isPending} onClick={() => remove(i)} aria-label="Delete" className="rounded-md border border-error/30 p-2 text-error hover:bg-error/5"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-muted-foreground">No classes yet.</p>}
      </div>

      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setForm(null)} />
          <form onSubmit={save} className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-foreground">{form.id ? "Edit" : "Add"} class or package</h3>
              <button type="button" onClick={() => setForm(null)} aria-label="Close"><X className="h-4 w-4 text-muted-foreground" /></button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lbl}>Type</label>
                  <select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value as "class" | "package" })} className={field}>
                    <option value="class">Class</option>
                    <option value="package">Package</option>
                  </select>
                </div>
                <div>
                  <label className={lbl}>Order (1 = first)</label>
                  <input type="number" value={form.sort} onChange={(e) => setForm({ ...form, sort: Number(e.target.value) })} className={field} />
                </div>
              </div>
              <div>
                <label className={lbl}>Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
              </div>
              <div>
                <label className={lbl}>Short description</label>
                <input required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className={field} />
              </div>
              <div>
                <label className={lbl}>What you will learn / what is included (one per line)</label>
                <textarea rows={5} value={form.learn} onChange={(e) => setForm({ ...form, learn: e.target.value })} className={field} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lbl}>Level</label>
                  <input value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className={field} />
                </div>
                <div>
                  <label className={lbl}>Price text</label>
                  <input value={form.price_text} onChange={(e) => setForm({ ...form, price_text: e.target.value })} className={field} placeholder="e.g. KES 2,500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lbl}>Logo letter</label>
                  <input maxLength={3} value={form.logo_letter} onChange={(e) => setForm({ ...form, logo_letter: e.target.value })} className={field} />
                </div>
                <div>
                  <label className={lbl}>Logo colour</label>
                  <input type="color" value={form.logo_color} onChange={(e) => setForm({ ...form, logo_color: e.target.value })} className={`${field} h-10 p-1`} />
                </div>
              </div>
              <div>
                <label className={lbl}>Photo link (optional, https://...)</label>
                <input value={form.photo_url} onChange={(e) => setForm({ ...form, photo_url: e.target.value })} className={field} />
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pickPhoto} className="mt-2 text-xs text-muted-foreground" />
                {form.photo_url && <p className="mt-1 truncate text-[11px] text-muted-foreground">{form.photo_url}</p>}
              </div>
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="h-4 w-4 accent-primary" />
                Visible on the website
              </label>
              {error && <p className="text-sm text-error">{error}</p>}
              <button type="submit" disabled={isPending} className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
                {isPending && <Loader2 className="h-4 w-4 animate-spin" />} Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
