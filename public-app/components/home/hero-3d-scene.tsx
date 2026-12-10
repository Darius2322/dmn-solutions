"use client";

import { useEffect, useRef } from "react";
// three ships its own types only in newer setups; keep the build simple
// @ts-ignore
import {
  Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, Float32BufferAttribute,
  Points, PointsMaterial, LineSegments, LineBasicMaterial, Group, Color,
} from "three";

function brandColor(): any {
  try {
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--primary");
    const m = raw.match(/([\d.]+)[\s,]+([\d.]+)%[\s,]+([\d.]+)%/);
    if (m) return new Color().setHSL(Number(m[1]) / 360, Number(m[2]) / 100, Math.max(Number(m[3]) / 100, 0.55));
  } catch {}
  return new Color("#6ea0ff");
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const renderer: any = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene: any = new Scene();
    const camera: any = new PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 6.2;

    // nodes on a sphere (Fibonacci layout)
    const N = window.innerWidth < 640 ? 80 : 110;
    const R = 2;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const p: number[][] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      p.push([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R]);
    }
    const nodePos = new Float32Array(N * 3);
    p.forEach((v, i) => nodePos.set(v, i * 3));

    // connect each node to its 3 nearest neighbours
    const seen = new Set<string>();
    const edges: number[][] = [];
    for (let i = 0; i < N; i++) {
      const near = p
        .map((v, j) => ({ j, d: (v[0] - p[i][0]) ** 2 + (v[1] - p[i][1]) ** 2 + (v[2] - p[i][2]) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      near.forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(key)) { seen.add(key); edges.push([i, j]); }
      });
    }
    const linePos = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], k) => { linePos.set(p[a], k * 6); linePos.set(p[b], k * 6 + 3); });

    const brand = brandColor();
    const group: any = new Group();

    const nodeGeo = new BufferGeometry();
    nodeGeo.setAttribute("position", new Float32BufferAttribute(nodePos, 3));
    const nodeMat = new PointsMaterial({ size: 0.055, color: 0xffffff, transparent: true, opacity: 0.9 });
    group.add(new Points(nodeGeo, nodeMat));

    const lineGeo = new BufferGeometry();
    lineGeo.setAttribute("position", new Float32BufferAttribute(linePos, 3));
    const lineMat = new LineBasicMaterial({ color: brand, transparent: true, opacity: 0.4 });
    group.add(new LineSegments(lineGeo, lineMat));

    // a few copper "signals" travelling along the connections
    const PULSES = 6;
    const pulses = Array.from({ length: PULSES }, () => ({
      e: Math.floor(Math.random() * edges.length), t: Math.random(), s: 0.25 + Math.random() * 0.35,
    }));
    const pulsePos = new Float32Array(PULSES * 3);
    const pulseGeo = new BufferGeometry();
    pulseGeo.setAttribute("position", new Float32BufferAttribute(pulsePos, 3));
    const pulseMat = new PointsMaterial({ size: 0.11, color: 0xf2c230, transparent: true, opacity: 0.95 });
    group.add(new Points(pulseGeo, pulseMat));

    group.rotation.x = 0.35;
    scene.add(group);

    function resize() {
      const w = el!.clientWidth || 1;
      const h = el!.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let tx = 0, ty = 0, cx = 0, cy = 0;
    function onMove(e: PointerEvent) {
      ty = (e.clientX / window.innerWidth - 0.5) * 0.6;
      tx = (e.clientY / window.innerHeight - 0.5) * 0.4;
    }
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    let visible = true;

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      group.rotation.y += dt * 0.12;
      group.rotation.x = 0.35 + cx;
      group.rotation.z = cy * 0.3;

      for (let i = 0; i < PULSES; i++) {
        const pl = pulses[i];
        pl.t += pl.s * dt;
        if (pl.t >= 1) { pl.t = 0; pl.e = Math.floor(Math.random() * edges.length); }
        const [a, b] = edges[pl.e];
        for (let k = 0; k < 3; k++) pulsePos[i * 3 + k] = p[a][k] + (p[b][k] - p[a][k]) * pl.t;
      }
      pulseGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(frame);
    }

    function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      visible ? start() : stop();
    });
    io.observe(el);
    function onVis() { visible = !document.hidden; visible ? start() : stop(); }
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      nodeGeo.dispose(); lineGeo.dispose(); pulseGeo.dispose();
      nodeMat.dispose(); lineMat.dispose(); pulseMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={ref} aria-hidden className="absolute inset-0" />;
}
