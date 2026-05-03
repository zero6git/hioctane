"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { BOOKING_URL } from "@/lib/site-config";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const bullets = [
  "Delivery pipeline audit (tools, handoffs, bottlenecks)",
  "AI + automation roadmap prioritized by ROI",
  "30-day execution plan to double throughput safely",
  "Clear next steps—no fluff, no generic slide deck",
];

export function OfferSection() {
  return (
    <section
      id="offer"
      className="scroll-mt-24 pb-24 pt-8 sm:pb-28 sm:pt-12"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 via-[#0b1224] to-violet-600/20 p-8 shadow-[0_0_80px_-24px_rgba(34,211,238,0.45)] sm:p-12 md:p-14"
        >
          <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-violet-600/25 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/90">
                Limited availability
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                Free AI Automation Strategy Call
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                If you run a marketing agency and delivery is the ceiling, this
                call is the fastest way to see what’s possible—with numbers,
                systems, and a sane rollout plan.
              </p>
              <ul className="mt-8 space-y-3">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm text-white/80 sm:text-base">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/30">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn(
                "rounded-2xl border border-white/10 bg-[#030712]/70 p-8 backdrop-blur-xl",
                "flex flex-col justify-center text-center lg:text-left",
              )}
            >
              <p className="text-sm font-medium text-white/60">
                Book in 60 seconds. No pitch deck theater.
              </p>
              <Button
                className="mt-6 w-full py-4 text-base"
                href={BOOKING_URL}
                external
              >
                Book Your Free Strategy Call
              </Button>
              <p className="mt-4 text-xs text-white/45">
                Opens in a new tab. Limited partner slots each month—if the fit
                is not mutual, we will tell you fast.
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
