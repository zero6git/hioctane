"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    name: "OptiCraft",
    domain: "focusera.fit",
    href: "https://www.focusera.fit/",
    summary:
      "Fitness brand experience — built, polished, and handed over for the client team to run.",
  },
  {
    name: "QuoteRadar",
    domain: "quoteradar.ca",
    href: "https://quoteradar.ca/",
    summary:
      "Roofing lead flow with AI qualification: homeowners matched to verified contractors — fast quotes, no spam.",
  },
];

export function SelectedWorkSection() {
  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Client launches"
          title="Recent work we shipped and handed over."
          description="Live products visitors can explore — same delivery discipline we bring to agency automation."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-md transition hover:border-cyan-400/25 hover:bg-white/[0.045] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
                    Live site
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/45">{p.domain}</p>
                </div>
                <Link
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-cyan-200 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10 group-hover:text-white"
                  aria-label={`Open ${p.name} in a new tab`}
                >
                  <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
                </Link>
              </div>
              <p className="mt-5 flex-1 text-sm leading-relaxed text-white/70 sm:text-base">
                {p.summary}
              </p>
              <Link
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                Visit live project
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
