"use client";

import { HeroGlobeBlock } from "@/components/sections/hero-globe-block";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function HeroEnergyVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 45, damping: 22, mass: 0.4 });
  const springY = useSpring(my, { stiffness: 45, damping: 22, mass: 0.4 });
  const springX2 = useSpring(mx, { stiffness: 28, damping: 26, mass: 0.55 });
  const springY2 = useSpring(my, { stiffness: 28, damping: 26, mass: 0.55 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 28;
      const ny = (e.clientY / window.innerHeight - 0.5) * 22;
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden sm:min-h-[380px]">
      <div className="absolute inset-0 hidden items-center justify-center motion-reduce:flex">
        <HeroGlobeBlock className="shadow-[0_12px_40px_-10px_rgba(0,0,0,0.45)]" />
      </div>

      <div className="relative h-full w-full motion-reduce:hidden">
        <motion.div
          className="pointer-events-none absolute -left-1/4 top-1/4 h-[min(90%,420px)] w-[min(90%,420px)] rounded-full bg-gradient-to-br from-cyan-400/45 to-cyan-600/15 blur-3xl"
          style={{ x: springX, y: springY }}
          aria-hidden
        />
        <motion.div
          className="pointer-events-none absolute -right-1/4 bottom-1/4 h-[min(85%,380px)] w-[min(85%,380px)] rounded-full bg-gradient-to-tl from-violet-500/40 to-fuchsia-600/10 blur-3xl"
          style={{ x: springX2, y: springY2 }}
          aria-hidden
        />

        <div className="absolute inset-0 flex items-center justify-center px-4 py-6">
          <HeroGlobeBlock className="shadow-[0_12px_40px_-10px_rgba(0,0,0,0.45)] ring-zinc-300/90 sm:scale-105" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] motion-reduce:opacity-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
          aria-hidden
        />
      </div>
    </div>
  );
}
