import { CalendlyEmbed } from "@/components/booking/calendly-embed";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BOOKING_URL, SITE_URL } from "@/lib/site-config";
import { Calendar, Check } from "lucide-react";
import type { Metadata } from "next";

const bullets = [
  "Delivery pipeline audit (tools, handoffs, bottlenecks)",
  "AI + automation roadmap prioritized by ROI",
  "30-day execution plan to double throughput safely",
  "Clear next steps — no fluff, no generic slide deck",
];

const title = "Book a Free Strategy Call | HiOctane";
const description =
  "Pick a time for a free AI automation strategy call with HiOctane — built for marketing agencies ready to scale delivery.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/book/strategy-call",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/book/strategy-call`,
    siteName: "HiOctane",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function StrategyCallPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-24 sm:pt-28">
        <section className="pb-10 sm:pb-14">
          <Container>
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/95">
                <Calendar className="h-3.5 w-3.5" aria-hidden />
                Calendly
              </span>
              <SectionHeading
                align="center"
                eyebrow="HiOctane × your agency"
                title="Book a Free Strategy Call"
                description="Choose a slot below. If we are not a fit, we will say so — fast. Prefer a new tab? Use the button to open the same flow on Calendly."
                className="mb-0 sm:mb-0"
              />
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <Button href={BOOKING_URL} external className="px-6">
                  Open in Calendly
                </Button>
                <Button variant="secondary" href="/" className="px-6">
                  Back to homepage
                </Button>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-6 sm:pb-8" aria-label="Availability">
          <Container className="max-w-4xl">
            <CalendlyEmbed />
          </Container>
        </section>

        <section className="pb-20 sm:pb-24" aria-label="What to expect">
          <Container>
            <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                What you get on the call
              </h2>
              <ul className="mt-6 space-y-3">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 text-sm text-white/80 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/25">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
