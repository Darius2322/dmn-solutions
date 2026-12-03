import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeBands() {
  return (
    <section>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">Computer classes</p>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-foreground">Learn Word, Excel, PowerPoint and more</h2>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            Beginner-friendly classes and packages, online or in person. Pick a class and book in two minutes.
          </p>
          <a href="https://classes.dmnsolutions.co.ke" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            Book a class <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">Our work</p>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-foreground">See what we have built</h2>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            Browse our portfolio, or meet the founder and see his work.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium">
            <Link href="/portfolio" className="text-primary hover:underline">Company portfolio</Link>
            <a href="https://me.dmnsolutions.co.ke" className="text-primary hover:underline">Founder portfolio</a>
          </div>
        </div>
      </div>
    </section>
  );
}
