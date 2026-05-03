"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroPanelMedia } from "@/components/sections/hero-panel-media";
import { BOOKING_URL } from "@/lib/site-config";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.22),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_0%,rgba(168,85,247,0.18),transparent)]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400/90 sm:text-sm"
            >
              AI automation for marketing agencies
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Double Your Client Delivery in{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                30 Days
              </span>{" "}
              with AI Automation
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl"
            >
              HiOctane builds scalable delivery systems and AI agents so your
              agency ships faster—without burning your team or your margins.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                className="w-full sm:w-auto"
                href={BOOKING_URL}
                external
              >
                Book a Free Strategy Call
              </Button>
              <Button
                variant="secondary"
                className="w-full sm:w-auto"
                href="#how"
              >
                See How It Works
              </Button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-6 text-sm text-white/45"
            >
              Built for owners who want predictable delivery, less manual work,
              and a premium client experience.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-600/25 blur-3xl" />
            <div className="relative flex h-full min-h-[280px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] backdrop-blur-md sm:min-h-[380px]">
              <HeroPanelMedia />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
