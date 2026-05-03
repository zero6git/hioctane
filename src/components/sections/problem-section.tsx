"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { Clock, TrendingDown, Users } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: Clock,
    title: "Drowning in client work",
    body: "Deadlines stack, quality slips, and your team stays late—again. Delivery becomes reactive instead of repeatable.",
  },
  {
    icon: TrendingDown,
    title: "Scaling feels painful",
    body: "More revenue should mean more profit—not more chaos. Without systems, growth just multiplies the mess.",
  },
  {
    icon: Users,
    title: "Hiring is expensive (and slow)",
    body: "Headcount is not a strategy. You need leverage: automation, agents, and delivery architecture that compounds.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function ProblemSection() {
  return (
    <section id="problem" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="The real bottleneck"
          title="Your agency isn’t short on talent. It’s short on leverage."
          description="Marketing agencies win clients with creativity—then lose margin in delivery. HiOctane fixes the operational engine behind the work."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className={cn(
                "group rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset] backdrop-blur-md transition",
                "hover:border-cyan-400/25 hover:bg-white/[0.05]",
              )}
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/25 text-cyan-300 ring-1 ring-white/10 transition group-hover:from-cyan-400/30 group-hover:to-violet-500/35">
                <item.icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-base">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
