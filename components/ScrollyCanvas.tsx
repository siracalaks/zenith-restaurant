"use client";
import { useEffect, useRef, RefObject } from "react";

type Manifest = { fps: number; frames: number; dir: string; pattern: string };

const AHEAD = 12;
const BEHIND = 4;
const MAX_CACHE = 40;

interface Props {
  scene: { manifest: string };
  wrapRef: RefObject<HTMLDivElement | null>;
}

export default function ScrollyCanvas({ scene, wrapRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let alive = true;
    let raf = 0;
    let ioCleanup: (() => void) | null = null;

    const reduce =
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (navigator as any).connection?.saveData === true;

    fetch(scene.manifest)
      .then((r) => r.json())
      .then((m: Manifest) => {
        if (!alive) return;

        const cvs = canvasRef.current!;
        const ctx = cvs.getContext("2d", { alpha: false })!;
        const cache = new Map<number, HTMLImageElement>();
        const size = { w: 0, h: 0 };

        const url = (i: number) =>
          `${m.dir}/` + m.pattern.replace("%04d", String(i).padStart(4, "0"));

        const ensure = (i: number) => {
          if (i < 1 || i > m.frames || cache.has(i)) return;
          const img = new Image();
          img.src = url(i);
          cache.set(i, img);
          if (cache.size > MAX_CACHE) {
            for (const k of cache.keys()) {
              if (Math.abs(k - i) > AHEAD + BEHIND) {
                cache.delete(k);
                break;
              }
            }
          }
        };

        const nearest = (i: number): HTMLImageElement | null => {
          for (let d = 0; d <= AHEAD; d++) {
            const a = cache.get(i - d);
            if (a?.complete && a.naturalWidth) return a;
            const b = cache.get(i + d);
            if (b?.complete && b.naturalWidth) return b;
          }
          return null;
        };

        const resize = () => {
          const dpr = Math.min(devicePixelRatio || 1, 2);
          size.w = innerWidth * dpr;
          size.h = innerHeight * dpr;
          cvs.width = size.w;
          cvs.height = size.h;
          cvs.style.width = innerWidth + "px";
          cvs.style.height = innerHeight + "px";
        };

        const drawCover = (img: HTMLImageElement) => {
          const s = Math.max(size.w / img.naturalWidth, size.h / img.naturalHeight);
          const w = img.naturalWidth * s;
          const h = img.naturalHeight * s;
          ctx.drawImage(img, (size.w - w) / 2, (size.h - h) / 2, w, h);
        };

        resize();
        window.addEventListener("resize", resize);

        if (reduce) {
          const mid = Math.round(m.frames / 2);
          ensure(mid);
          const show = () => {
            const img = cache.get(mid);
            if (img?.complete && img.naturalWidth) drawCover(img);
            else if (alive) requestAnimationFrame(show);
          };
          show();
          ioCleanup = () => window.removeEventListener("resize", resize);
          return;
        }

        const loop = () => {
          const wrap = wrapRef.current;
          if (!wrap) { raf = requestAnimationFrame(loop); return; }
          const total = wrap.offsetHeight - innerHeight;
          const p = Math.min(Math.max((scrollY - wrap.offsetTop) / total, 0), 1);
          const idx = Math.min(m.frames, Math.max(1, Math.round(p * (m.frames - 1)) + 1));
          for (let i = idx - BEHIND; i <= idx + AHEAD; i++) ensure(i);
          const img = nearest(idx);
          if (img) drawCover(img);
          raf = requestAnimationFrame(loop);
        };

        const io = new IntersectionObserver(
          ([e]) => {
            cancelAnimationFrame(raf);
            if (e.isIntersecting) raf = requestAnimationFrame(loop);
          },
          { threshold: 0 }
        );
        if (wrapRef.current) io.observe(wrapRef.current);

        ioCleanup = () => {
          window.removeEventListener("resize", resize);
          io.disconnect();
        };
      });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ioCleanup?.();
    };
  }, [scene.manifest, wrapRef]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "sticky", top: 0, height: "100vh", width: "100%", display: "block" }}
    />
  );
}
