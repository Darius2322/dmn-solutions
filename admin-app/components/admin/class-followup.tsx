"use client";

import { useState, useTransition } from "react";
import { Award, Star, Copy, Loader2 } from "lucide-react";
import { issueCertificate } from "@/lib/actions/admin/class-extras";

function waNumber(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? `254${d.slice(1)}` : d;
}

export function ClassFollowUp({ id, name, phone, choice }: { id: string; name: string; phone: string; choice: string }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [isPending, startTransition] = useTransition();

  const verifyUrl = code ? `https://classes.dmnsolutions.co.ke/#cert=${code}` : "";
  const reviewMsg = `Hello ${name}, thank you for learning ${choice} with DMN Solutions. Please share a short review: https://classes.dmnsolutions.co.ke/#review`;
  const certMsg = `Hello ${name}, congratulations on completing ${choice}! Your certificate is here: ${verifyUrl}`;

  function issue() {
    setError("");
    startTransition(async () => {
      const r = await issueCertificate(id, name, choice);
      if (!r.success) { setError(r.error); return; }
      setCode(r.code);
    });
  }

  async function copy() {
    try { await navigator.clipboard.writeText(verifyUrl); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  }

  return (
    <div className="mt-3 border-t border-border pt-3 text-xs">
      <p className="mb-2 font-medium text-muted-foreground">After the class</p>
      <div className="flex flex-wrap gap-2">
        <a href={`https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(reviewMsg)}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">
          <Star className="h-3 w-3" /> Ask for a review
        </a>
        {!code ? (
          <button type="button" disabled={isPending} onClick={issue} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background disabled:opacity-60">
            {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <Award className="h-3 w-3" />} Issue certificate
          </button>
        ) : (
          <>
            <span className="rounded-md bg-success/10 px-3 py-1.5 font-mono font-medium text-success">{code}</span>
            <button type="button" onClick={copy} className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background"><Copy className="h-3 w-3" /> {copied ? "Copied" : "Copy link"}</button>
            <a href={`https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(certMsg)}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-foreground hover:bg-background">Send on WhatsApp</a>
          </>
        )}
      </div>
      {error && <p className="mt-2 text-error">{error}</p>}
    </div>
  );
}
