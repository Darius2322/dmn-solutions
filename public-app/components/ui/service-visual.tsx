"use client";

import { useState } from "react";
import { Code2, Zap, GraduationCap, Wifi, Wrench } from "lucide-react";

const TONES: Record<string, { from: string; to: string; Icon: any }> = {
  digital_technology: { from: "217 55% 30%", to: "217 60% 18%", Icon: Code2 },
  electrical: { from: "28 62% 42%", to: "24 60% 26%", Icon: Zap },
  computer_training: { from: "205 65% 38%", to: "217 55% 22%", Icon: GraduationCap },
  isp: { from: "217 55% 30%", to: "205 60% 24%", Icon: Wifi },
};

// Looks for /images/services/<slug>.jpg first, then /images/services/<category>.jpg.
// Drop your own photos in public/images/services/ using the service slug as the file name.
export function ServiceVisual({
  category,
  slug,
  className = "",
}: {
  category: string;
  slug?: string;
  className?: string;
}) {
  const sources = [slug ? `/images/services/${slug}.jpg` : "", `/images/services/${category}.jpg`].filter(Boolean);
  const [idx, setIdx] = useState(0);

  if (idx < sources.length) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={sources[idx]}
        alt=""
        loading="lazy"
        onError={() => setIdx(idx + 1)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  const tone = TONES[category] ?? TONES.digital_technology;
  const Icon = tone.Icon ?? Wrench;
  return (
    <div
      aria-hidden
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${tone.from}), hsl(${tone.to}))` }}
    >
      <Icon className="h-12 w-12 text-white/90" strokeWidth={1.5} />
    </div>
  );
}
