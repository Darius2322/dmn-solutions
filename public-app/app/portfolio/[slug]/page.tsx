import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PortfolioThumb } from "@/components/portfolio/thumb";

export const dynamic = "force-dynamic";

async function getProject(slug: string) {
  const supabase = createSupabaseServerClient() as any;
  const { data } = await supabase.from("portfolio").select("*").eq("slug", slug).eq("active", true).maybeSingle();
  return data;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await getProject(params.slug);
  if (!p) return {};
  return { title: p.title, description: p.description ?? undefined };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const p = await getProject(params.slug);
  if (!p) notFound();
  const live = p.live_url ? (/^https?:\/\//i.test(p.live_url) ? p.live_url : `https://${p.live_url}`) : null;
  const gallery: string[] = (p.images ?? []).slice(1);

  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
      </Link>
      <h1 className="mt-4 font-heading text-3xl font-semibold text-foreground">{p.title}</h1>
      <div className="mt-6 aspect-[3/2] overflow-hidden rounded-xl border border-border bg-surface-muted">
        <PortfolioThumb title={p.title} imageUrl={p.image_url} images={p.images} liveUrl={p.live_url} />
      </div>
      {p.description && <p className="mt-6 text-base leading-relaxed text-muted-foreground">{p.description}</p>}
      <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
        {p.client_name && <div><dt className="text-xs text-muted-foreground">Client</dt><dd className="mt-0.5 text-foreground">{p.client_name}</dd></div>}
        {p.category && <div><dt className="text-xs text-muted-foreground">Type</dt><dd className="mt-0.5 capitalize text-foreground">{p.category}</dd></div>}
        {p.completion_date && <div><dt className="text-xs text-muted-foreground">Completed</dt><dd className="mt-0.5 text-foreground">{new Date(p.completion_date).toLocaleDateString()}</dd></div>}
      </dl>
      {p.technologies?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {p.technologies.map((t: string) => (
            <span key={t} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{t}</span>
          ))}
        </div>
      )}
      {live && (
        <a href={live} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-md bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-secondary-hover">
          Visit the live site <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      )}
      {gallery.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {gallery.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" loading="lazy" className="w-full rounded-lg border border-border" />
          ))}
        </div>
      )}
    </main>
  );
}
