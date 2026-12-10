import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const SERVICES = ["Web & software development", "Electrical installation", "CCTV installation", "Computer training", "Internet services"];
const LINKS: [string, string][] = [
  ["About us", "/about"], ["Portfolio", "/portfolio"], ["Reviews", "/reviews"], ["FAQ", "/faq"],
  ["Track my order", "/track-order"], ["Referral", "/referral"], ["Work with us", "/work-with-us"], ["Support", "/support"], ["Donate", "/donate"],
];

export function Footer() {
  return (
    <footer className="mt-10 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/icon-192.png" alt="" width={32} height={32} className="rounded-md" />
            <span className="font-heading text-lg font-semibold">DMN Solutions</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-muted-foreground">
            Web and software, electrical installation, computer training and internet services for homes and businesses in Kenya.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted-foreground">
            {SERVICES.map((s) => (
              <li key={s}><Link href="/services" className="hover:text-secondary">{s}</Link></li>
            ))}
            <li><a href="https://classes.dmnsolutions.co.ke" className="hover:text-secondary">Computer classes</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Quick <span className="text-secondary">links</span></h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted-foreground">
            {LINKS.map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-secondary">{label}</Link></li>
            ))}
            <li><a href="https://me.dmnsolutions.co.ke" className="hover:text-secondary">Founder portfolio</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Contact us</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden /> Nairobi, Kenya</li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden /> <a href="tel:+254110554040" className="hover:text-secondary">+254 110 554 040</a></li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden /> <a href="mailto:dariusmomanyi678@gmail.com" className="break-all hover:text-secondary">dariusmomanyi678@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-ink-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DMN Solutions Kenya. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-secondary">Privacy</Link>
            <Link href="/terms" className="hover:text-secondary">Terms</Link>
            <Link href="/refund-policy" className="hover:text-secondary">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
