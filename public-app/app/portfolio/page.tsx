import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PortfolioThumb } from "@/components/portfolio/thumb";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Websites, online shops and business systems built by DMN Solutions in Kenya.",
};

const LABELS: Record<string, string> = {
  ecommerce: "E-commerce", business: "Business", saas: "Software", isp: "Internet", other: "Other",
};

export default async function PortfolioPage({ searchParams }: { searchParams: { category?: string } }) {
  const supabase = createSupabaseServerClient() as any;
  const { data } = await supabase
    .from("portfolio")
    .select("*")
    .eq("active", true)
    .order("featured", { ascending: false })
    .order("created_at", { ascending: false });
  const all: any[] = data ?? [];
  const categories = Array.from(new Set(all.map((p) => p.category).filter(Boolean))) as string[];
  const active = searchParams.category;
  const list = active ? all.filter((p) => p.category === active) : all;

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our work</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">Projects we have built</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Real websites and systems running for real businesses.</p>

      {categories.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/portfolio" className={`rounded-full border px-4 py-1.5 text-sm ${!active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>All</Link>
          {categories.map((c) => (
            <Link key={c} href={`/portfolio?category=${c}`} className={`rounded-full border px-4 py-1.5 text-sm ${active === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
              {LABELS[c] ?? c}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <Link key={p.id} href={`/portfolio/${p.slug}`} className="group overflow-hidden rounded-xl border border-border bg-surface transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
            <div className="aspect-[3/2] overflow-hidden bg-surface-muted">
              <PortfolioThumb title={p.title} imageUrl={p.image_url} images={p.images} liveUrl={p.live_url} className="transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold text-foreground">{p.title}</h2>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{LABELS[p.category] ?? p.category}</p>
              {p.description && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>}
              {p.technologies?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 4).map((t: string) => (
                    <span key={t} className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="mt-10 text-sm text-muted-foreground">No projects to show yet.</p>}
    </main>
  );
}
