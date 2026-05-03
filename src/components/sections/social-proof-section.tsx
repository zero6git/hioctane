"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "We cut production drag by more than half in the first month. HiOctane didn’t just ‘add AI’—they rebuilt how we ship.",
    name: "Jordan Ellis",
    role: "Founder, Northbound Digital",
  },
  {
    quote:
      "Our PMs stopped living in spreadsheets. Delivery is calmer, clients feel the difference, and we finally scaled without panic hiring.",
    name: "Sam Rivera",
    role: "COO, Layered Media Group",
  },
  {
    quote:
      "The ROI was obvious: faster turnarounds, fewer errors, and my leads team could sell harder because ops could actually keep up.",
    name: "Priya Shah",
    role: "Managing Partner, Signal & Story",
  },
];

export function SocialProofSection() {
  return (
    <section id="proof" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Proof"
          title="Built for agencies that want speed without sacrificing standards."
          description="Placeholder testimonials for layout and tone—swap in real client quotes when ready."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 * i }}
              className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-md transition hover:border-white/15"
            >
              <Quote className="h-8 w-8 text-violet-400/80" strokeWidth={1.25} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/75 sm:text-base">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/[0.06] pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-white/50">{t.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
