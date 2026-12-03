"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The 3D code is only downloaded on capable devices; everyone else keeps the photo hero.
const Scene = dynamic(() => import("./hero-3d-scene"), { ssr: false });

export function Hero3D() {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const nav: any = navigator;
      const c = nav.connection;
      const slow = !!c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ""));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lowMem = !!nav.deviceMemory && nav.deviceMemory <= 2;
      const cv = document.createElement("canvas");
      const gl = cv.getContext("webgl2") || cv.getContext("webgl");
      if (!slow && !reduce && !lowMem && gl) timer = setTimeout(() => setOk(true), 400);
    } catch {}
    return () => { if (timer) clearTimeout(timer); };
  }, []);

  return ok ? <Scene /> : null;
}
