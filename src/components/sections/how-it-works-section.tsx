"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Audit & strategy",
    body: "We map your delivery pipeline, tool stack, and profit leaks—then define the highest-ROI automation roadmap.",
  },
  {
    step: "02",
    title: "Build AI systems",
    body: "Agents, workflows, QA gates, and documentation—implemented with your team so adoption sticks.",
  },
  {
    step: "03",
    title: "Scale delivery",
    body: "Throughput goes up, rework goes down, and your agency can take on more—without hiring panic.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Simple process"
          title="From chaos to a compounding delivery machine—in three moves."
        />

        <div className="relative">
          <div className="absolute left-[1.35rem] top-6 bottom-6 hidden w-px bg-gradient-to-b from-cyan-400/50 via-violet-500/40 to-transparent md:block lg:left-1/2 lg:-translate-x-1/2" />

          <div className="grid gap-8 md:gap-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className={`relative grid items-center gap-6 md:grid-cols-2 ${
                  i % 2 === 1 ? "md:text-right" : ""
                }`}
              >
                <div
                  className={`flex gap-4 md:items-center ${
                    i % 2 === 1 ? "md:order-2 md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-[#050816] text-sm font-bold text-cyan-300 shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)]">
                    {s.step}
                  </div>
                  <div
                    className={`rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-md transition hover:border-violet-400/30 ${
                      i % 2 === 1 ? "md:ml-auto" : ""
                    }`}
                  >
                    <h3 className="font-display text-xl font-semibold text-white">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">
                      {s.body}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block" aria-hidden />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
