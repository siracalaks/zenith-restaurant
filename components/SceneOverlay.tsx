"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SceneOverlayConfig } from "@/lib/scenes";

interface Props {
  overlays: SceneOverlayConfig[];
  wrapRef: React.RefObject<HTMLDivElement | null>;
}

export default function SceneOverlay({ overlays, wrapRef }: Props) {
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!wrapRef.current) return;
      const total = wrapRef.current.offsetHeight - window.innerHeight;
      const scrolled = window.scrollY - wrapRef.current.offsetTop;
      setInView(scrolled >= 0 && scrolled <= total);
      setProgress(Math.min(Math.max(scrolled / total, 0), 1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [wrapRef]);

  if (!inView) return null;

  const active = overlays.filter((o, i) => {
    const next = overlays[i + 1];
    return progress >= o.at && (!next || progress < next.at);
  });

  const alignMap: Record<string, string> = {
    center: "items-center justify-center",
    left: "items-center justify-start pl-16",
    right: "items-center justify-end pr-16",
  };

  return (
    <div
      style={{ position: "sticky", top: 0, height: "100vh", pointerEvents: "none", zIndex: 10 }}
      className="fixed inset-0 flex"
    >
      <AnimatePresence mode="wait">
        {active.map((o) => (
          <motion.div
            key={o.text}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 flex ${alignMap[o.side ?? "center"]}`}
          >
            <div className="max-w-xl text-left">
              <p
                style={{
                  color: "var(--accent, #c9a468)",
                  letterSpacing: "0.25em",
                  fontSize: "0.68rem",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                  opacity: 0.8,
                }}
              >
                Zenith Restaurant
              </p>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "var(--text, #f0ebe0)",
                }}
                className="text-5xl md:text-7xl font-light leading-[1.1]"
              >
                {o.text}
              </h2>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
