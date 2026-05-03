"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { Bot, GitBranch, Layers } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: Bot,
    title: "AI agents",
    body: "Purpose-built agents handle research, drafts, QA checks, and handoffs—supervised by your team, not replaced by chaos.",
  },
  {
    icon: GitBranch,
    title: "Workflow automation",
    body: "Connect tools, remove copy-paste, and enforce standards so every deliverable follows the same winning path.",
  },
  {
    icon: Layers,
    title: "Delivery systems",
    body: "Playbooks, templates, intake, and reporting—engineered so capacity scales without sacrificing client experience.",
  },
];

const beforeAfter = {
  before: [
    "Manual busywork between tools",
    "Inconsistent turnaround times",
    "Founder-led firefighting",
    "Hard to onboard new producers",
  ],
  after: [
    "Automated handoffs + guardrails",
    "Predictable SLAs and throughput",
    "Systems that run while you sell",
    "Junior talent produces senior output",
  ],
};

export function SolutionSection() {
  return (
    <section
      id="solution"
      className="scroll-mt-24 border-y border-white/[0.06] bg-gradient-to-b from-transparent via-violet-950/10 to-transparent py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="The HiOctane system"
          title="A high-performance delivery engine—powered by AI, grounded in operations."
          description="We don’t bolt on random tools. We design an end-to-end system that increases throughput, reduces rework, and protects your brand quality."
        />

        <div className="mb-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: 0.08 * i, duration: 0.45 }}
              className="rounded-2xl border border-white/[0.08] bg-[#050816]/60 p-6 backdrop-blur-sm"
            >
              <p.icon className="h-8 w-8 text-violet-300" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {(["before", "after"] as const).map((side, idx) => (
            <motion.div
              key={side}
              initial={{ opacity: 0, x: side === "before" ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={cn(
                "rounded-2xl border p-6 sm:p-8",
                side === "before"
                  ? "border-white/10 bg-white/[0.02]"
                  : "border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-white/[0.04] to-violet-600/15 shadow-[0_0_60px_-20px_rgba(34,211,238,0.35)]",
              )}
            >
              <p
                className={cn(
                  "text-xs font-bold uppercase tracking-widest",
                  side === "before" ? "text-white/45" : "text-cyan-300",
                )}
              >
                {side === "before" ? "Before" : "After HiOctane"}
              </p>
              <ul className="mt-5 space-y-3">
                {(side === "before" ? beforeAfter.before : beforeAfter.after).map(
                  (line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-sm leading-relaxed text-white/75 sm:text-base"
                    >
                      <span
                        className={cn(
                          "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                          side === "before" ? "bg-white/35" : "bg-cyan-400",
                        )}
                      />
                      {line}
                    </li>
                  ),
                )}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
