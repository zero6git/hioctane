"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const metrics = [
  {
    value: 2,
    suffix: "×",
    label: "Delivery capacity",
    sub: "Typical throughput lift in the first 30 days—without adding headcount.",
  },
  {
    value: 40,
    suffix: "%+",
    label: "Less manual work",
    sub: "Automations absorb repetitive tasks so your producers focus on judgment and craft.",
  },
  {
    value: 48,
    suffix: "h",
    label: "Faster turnaround",
    sub: "Compressed cycle times through standardized workflows and AI-assisted execution.",
  },
];

function AnimatedNumber({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span
      ref={ref}
      className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
    >
      {display}
      {suffix}
    </span>
  );
}

export function ResultsSection() {
  return (
    <section
      id="results"
      className="scroll-mt-24 border-t border-white/[0.06] bg-gradient-to-b from-[#050816] to-[#020617] py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Outcomes"
          title="ROI you can feel in the first month—not a 6-month science project."
          description="We engineer for speed, adoption, and measurable throughput. The goal is simple: more delivered, less drama."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 * i }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-md"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-violet-600/20 blur-3xl" />
              <AnimatedNumber value={m.value} suffix={m.suffix} />
              <p className="mt-4 font-display text-lg font-semibold text-white">
                {m.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{m.sub}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
