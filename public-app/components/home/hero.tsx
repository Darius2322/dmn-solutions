import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Hero3D } from "./hero-3d";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <Image
        src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=2400&q=80"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/60 to-ink/35" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-40 sm:w-[52%] sm:opacity-100">
        <Hero3D />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-muted-foreground">
          Nairobi &middot; Kisii &middot; Nyamira
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-ink-foreground sm:text-5xl">
          Technology, electrical and training services you can rely on.
        </h1>
        <p className="mt-5 max-w-xl text-base text-ink-muted-foreground sm:text-lg">
          Websites and business systems, licensed electrical installation, computer classes and internet services.
          Request a service online and track it from start to finish.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/services"
            className="flex items-center gap-1.5 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Explore services
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href="https://classes.dmnsolutions.co.ke"
            className="rounded-md border border-white/30 px-6 py-3 text-sm font-medium text-ink-foreground transition-colors hover:bg-white/10"
          >
            Computer classes
          </a>
          <Link
            href="/contact"
            className="rounded-md px-4 py-3 text-sm font-medium text-ink-foreground underline-offset-4 hover:underline"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
