import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { getActiveServices } from "@/lib/actions/services";

function toPascalCase(str: string) {
  return (str ?? "").replace(/(^\w|-\w)/g, (s) => s.replace("-", "").toUpperCase());
}

export async function ServicesPreview() {
  const services = await getActiveServices();
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What we do</p>
        <h2 className="mt-3 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Solutions that drive <span className="text-primary">real results</span>
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          From websites and systems to electrical work, CCTV, training and internet, everything you can request and track online.
        </p>
      </div>
      {services.length === 0 ? (
        <p className="mt-10 text-center text-sm text-muted-foreground">Services will appear here once added.</p>
      ) : (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 8).map((service: any) => {
            const Icon = (Icons as any)[toPascalCase(service.icon)] ?? Icons.Wrench;
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">{service.description}</p>
                <ArrowRight className="mt-4 h-4 w-4 text-foreground transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            );
          })}
        </div>
      )}
      <div className="mt-8 text-center">
        <Link href="/services" className="text-sm font-medium text-primary hover:underline">View all services</Link>
      </div>
    </section>
  );
}
