import { Hero } from "@/components/home/hero";
import { StatsCard } from "@/components/home/stats-card";
import { ServicesPreview } from "@/components/home/services-preview";
import { HomeBands } from "@/components/home/home-bands";
import { PartnersStrip } from "@/components/home/partners-strip";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StatsCard />
      <ServicesPreview />
      <HomeBands />
      <PartnersStrip />
    </main>
  );
}
