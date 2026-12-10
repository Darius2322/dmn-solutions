import { Rocket, Layers, MapPin, Clock } from "lucide-react";
import { getActiveServices } from "@/lib/actions/services";

export async function StatsCard() {
  const services = await getActiveServices();
  const stats = [
    { Icon: Rocket, value: "12+", label: "Projects built" },
    { Icon: Layers, value: String(services.length), label: "Services offered" },
    { Icon: MapPin, value: "3", label: "Regions served" },
    { Icon: Clock, value: "24/7", label: "Online request tracking" },
  ];
  return (
    <div className="relative z-10 mx-auto -mt-16 max-w-5xl px-6">
      <div className="grid grid-cols-2 gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xl md:grid-cols-4">
        {stats.map(({ Icon, value, label }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Icon className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="font-heading text-2xl font-semibold leading-none text-foreground">{value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
