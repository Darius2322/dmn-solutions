import type { MetadataRoute } from "next";
import { getActiveServices } from "@/lib/actions/services";

const BASE = "https://www.dmnsolutions.co.ke";
const PAGES = ["", "/services", "/about", "/contact", "/portfolio", "/faq", "/reviews", "/request-service", "/referral", "/work-with-us", "/support", "/privacy", "/terms", "/refund-policy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const services = await getActiveServices();
  return [
    ...PAGES.map((p) => ({ url: `${BASE}${p}`, lastModified: new Date() })),
    ...services.map((s: any) => ({ url: `${BASE}/services/${s.slug}`, lastModified: new Date() })),
  ];
}
