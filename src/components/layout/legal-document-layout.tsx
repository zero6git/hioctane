import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Container } from "@/components/ui/container";
import { LEGAL_LAST_UPDATED } from "@/lib/site-config";
import Link from "next/link";
import type { ReactNode } from "react";

type LegalDocumentLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function LegalDocumentLayout({
  title,
  description,
  children,
}: LegalDocumentLayoutProps) {
  return (
    <>
      <SiteHeader />
      <main className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <Container className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-200/80">
            HiOctane
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-white/55">{description}</p>
          <p className="mt-2 text-xs text-white/40">
            Last updated: {LEGAL_LAST_UPDATED}
          </p>
          <div className="mt-10 flex flex-col gap-10">{children}</div>
          <p className="mt-12 text-sm text-white/45">
            <Link href="/" className="text-cyan-300/90 hover:text-cyan-200">
              ← Back to home
            </Link>
          </p>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
