import Link from "next/link";
import { getActiveServices } from "@/lib/actions/services";
import { ServiceVisual } from "@/components/ui/service-visual";

export async function ServicesPreview() {
  const services = await getActiveServices();

  if (services.length === 0) {
    return (
      <section className="bg-surface-muted">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm text-muted-foreground">Services will appear here once added.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-heading text-2xl font-semibold text-foreground">Our services</h2>
          <Link href="/services" className="text-sm font-medium text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {services.slice(0, 4).map((service) => (
            <Link key={service.id} href={`/services/${service.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
                <ServiceVisual
                  category={service.category}
                  slug={service.slug}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-sm font-medium text-foreground group-hover:text-primary">{service.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
