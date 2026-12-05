"use client";

import { Download } from "lucide-react";

type Row = Record<string, any>;

export function ExportCsv({ rows, filename }: { rows: Row[]; filename: string }) {
  function download() {
    if (!rows.length) return;
    const cols = ["ref_code", "created_at", "full_name", "phone", "email", "choice_type", "choice_name", "mode", "preferred_time", "status", "admin_note", "meeting_link", "notes"];
    const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  return (
    <button type="button" onClick={download} className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-foreground hover:bg-background">
      <Download className="h-4 w-4" /> Export CSV
    </button>
  );
}
