import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { Hero3D } from "./hero-3d";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-b-[2.5rem] bg-ink pb-32 pt-20 text-ink-foreground sm:pb-40 sm:pt-28">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-50 sm:w-[55%] sm:opacity-100">
        <Hero3D />
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <span className="inline-flex items-center rounded-full border border-secondary/40 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-secondary">
          Technology &middot; Electrical &middot; Training
        </span>
        <h1 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          Smarter solutions,
          <br />
          <span className="text-secondary">stronger businesses.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-ink-muted-foreground sm:text-lg">
          We build websites and business systems, install and maintain electrical and CCTV systems, teach computer skills and
          connect homes online across Nairobi, Kisii and Nyamira.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/services"
            className="flex items-center gap-2 rounded-md bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary-hover"
          >
            Explore our services <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/request-service"
            className="flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-medium text-ink-foreground transition-colors hover:bg-white/10"
          >
            <Wrench className="h-4 w-4" aria-hidden /> Request a service
          </Link>
        </div>
      </div>
    </section>
  );
}
