import Link from "next/link";
import Image from "next/image";
import { Layers, PackageSearch, MapPin, ShieldCheck, GraduationCap, ClipboardList, FileCheck, Hammer, LifeBuoy, ArrowRight, MessageCircle } from "lucide-react";

const WHY = [
  { Icon: Layers, label: "Web, electrical and training in one place" },
  { Icon: PackageSearch, label: "Track every request online" },
  { Icon: MapPin, label: "Nairobi, Kisii and Nyamira" },
  { Icon: ShieldCheck, label: "Licensed electrical work" },
  { Icon: GraduationCap, label: "Computer classes included" },
];

const STEPS = [
  { Icon: ClipboardList, title: "Request", text: "Tell us what you need through the online form." },
  { Icon: FileCheck, title: "Plan", text: "We confirm the scope, the price and the timing." },
  { Icon: Hammer, title: "Deliver", text: "We build, install or teach, and keep you updated." },
  { Icon: LifeBuoy, title: "Support", text: "Track your order and reach us any time after." },
];

export function HomeBands() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl bg-ink p-8 text-ink-foreground sm:p-10">
          <h2 className="text-center font-heading text-2xl font-semibold">
            Why choose <span className="text-secondary">DMN Solutions</span>?
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-6 text-center md:grid-cols-5">
            {WHY.map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3">
                <Icon className="h-8 w-8 text-secondary" strokeWidth={1.5} aria-hidden />
                <p className="text-xs font-medium leading-snug text-ink-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center font-heading text-2xl font-semibold text-foreground">Our proven process</h2>
        <div className="mx-auto mt-2 h-0.5 w-10 bg-secondary" />
        <div className="relative mt-10 grid gap-8 md:grid-cols-4">
          <div aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden border-t border-dashed border-border md:block" />
          {STEPS.map(({ Icon, title, text }, i) => (
            <div key={title} className="relative flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface shadow-sm">
                <Icon className="h-6 w-6 text-primary" aria-hidden />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">0{i + 1}</p>
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <p className="mt-1 max-w-[14rem] text-xs text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-ink text-ink-foreground">
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=70"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1100px"
            className="object-cover opacity-25 md:opacity-40 md:[mask-image:linear-gradient(to_left,black_35%,transparent_75%)]"
          />
          <div className="relative p-8 sm:p-12">
            <h2 className="max-w-md font-heading text-3xl font-semibold leading-tight">
              Ready to <span className="text-secondary">transform</span> your business?
            </h2>
            <p className="mt-3 text-sm text-ink-muted-foreground">Let&apos;s build something that works for you.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-service" className="flex items-center gap-2 rounded-md bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:bg-secondary-hover">
                Get started today <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/contact" className="flex items-center gap-2 rounded-md border border-white/30 px-5 py-2.5 text-sm font-medium text-ink-foreground hover:bg-white/10">
                <MessageCircle className="h-4 w-4" aria-hidden /> Talk to us
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium">
              <a href="https://classes.dmnsolutions.co.ke" className="text-secondary hover:underline">Computer classes</a>
              <Link href="/portfolio" className="text-secondary hover:underline">Company portfolio</Link>
              <a href="https://me.dmnsolutions.co.ke" className="text-secondary hover:underline">Founder portfolio</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
