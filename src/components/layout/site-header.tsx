"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { BOOKING_URL } from "@/lib/site-config";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "How it works", href: "#how" },
  { label: "Results", href: "#results" },
  { label: "Work", href: "#work" },
  { label: "Proof", href: "#proof" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-colors duration-300",
        scrolled && "border-white/[0.06] bg-[#030712]/80 backdrop-blur-xl",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 text-sm font-black text-slate-950 shadow-[0_0_24px_-4px_rgba(34,211,238,0.5)] transition group-hover:shadow-[0_0_28px_-2px_rgba(168,85,247,0.55)]">
            H
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Hi<span className="text-cyan-400">Octane</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" className="px-4 py-2 text-sm" href="/#offer">
            Free call
          </Button>
          <Button
            className="px-5 py-2.5 text-sm"
            href={BOOKING_URL}
            external
          >
            Book Strategy Call
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="fixed inset-0 top-16 z-40 flex flex-col bg-[#030712]/95 px-4 pb-8 pt-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1 text-lg font-medium text-white/90">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                className="rounded-lg px-3 py-3 hover:bg-white/[0.06]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-3 text-center font-semibold text-slate-950"
              onClick={() => setOpen(false)}
            >
              Book Strategy Call
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
