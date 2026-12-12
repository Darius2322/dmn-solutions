"use client";

import { useState } from "react";

type Props = {
  title: string;
  imageUrl?: string | null;
  images?: string[] | null;
  liveUrl?: string | null;
  className?: string;
};

function absolute(u: string) {
  return /^https?:\/\//i.test(u) ? u : `https://${u}`;
}

// Order: your own image, the first gallery image, a live screenshot of the site,
// then a plain tile. If one source fails to load, the next one is tried.
export function PortfolioThumb({ title, imageUrl, images, liveUrl, className = "" }: Props) {
  const sources: string[] = [];
  if (imageUrl) sources.push(imageUrl);
  if (images && images[0]) sources.push(images[0]);
  if (liveUrl) {
    const site = encodeURIComponent(absolute(liveUrl));
    sources.push(`https://s.wordpress.com/mshots/v1/${site}?w=900&h=600`);
    sources.push(`https://image.thum.io/get/width/900/crop/600/${absolute(liveUrl)}`);
  }
  const [idx, setIdx] = useState(0);

  if (idx < sources.length) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={sources[idx]}
        alt={`${title} screenshot`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setIdx(idx + 1)}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }
  return (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-primary to-ink ${className}`} aria-hidden>
      <span className="font-heading text-4xl font-semibold text-white/90">{title.charAt(0)}</span>
    </div>
  );
}
