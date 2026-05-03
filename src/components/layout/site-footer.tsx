import { Container } from "@/components/ui/container";
import Link from "next/link";

const links = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#020617]/90 py-12">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-cyan-400 to-violet-600 text-xs font-black text-slate-950">
            H
          </span>
          <span className="font-display text-base font-semibold text-white">
            HiOctane
          </span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/55">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-white/45">
          Powered by: © {new Date().getFullYear()} Zero6 Technology Inc. All
          rights reserved.
        </p>
      </Container>
    </footer>
  );
}
