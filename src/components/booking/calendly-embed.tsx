"use client";

import { Button } from "@/components/ui/button";
import { GlobeLoadingIndicator } from "@/components/ui/globe-loading-indicator";
import { BOOKING_URL, CALENDLY_EMBED_URL } from "@/lib/site-config";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

/** Calendly profile (`/you`) or event (`/you/30min`) — not bare `calendly.com`. */
function isCalendlyInlineUrl(url: string): boolean {
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "calendly.com") return false;
    const segments = u.pathname.split("/").filter(Boolean);
    return segments.length >= 1;
  } catch {
    return false;
  }
}

export function CalendlyEmbed() {
  const widgetRef = useRef<HTMLDivElement>(null);
  const [calendlyReady, setCalendlyReady] = useState(false);
  const showInline = isCalendlyInlineUrl(CALENDLY_EMBED_URL);

  useEffect(() => {
    if (!showInline) return;
    const root = widgetRef.current;
    if (!root) return;

    const markReady = () => {
      if (root.querySelector("iframe")) setCalendlyReady(true);
    };
    markReady();
    const observer = new MutationObserver(markReady);
    observer.observe(root, { childList: true, subtree: true });
    const failOpen = window.setTimeout(() => setCalendlyReady(true), 14_000);
    return () => {
      observer.disconnect();
      window.clearTimeout(failOpen);
    };
  }, [showInline]);

  return (
    <div className="relative">
      {showInline ? (
        <>
          <div
            ref={widgetRef}
            className="calendly-inline-widget min-h-[52rem] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#020617]/80 sm:min-h-[40rem]"
            data-url={CALENDLY_EMBED_URL}
            style={{ minWidth: 320, height: 700 }}
          />
          {!calendlyReady && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#020617]/55 backdrop-blur-[2px]">
              <GlobeLoadingIndicator />
            </div>
          )}
          <Script
            src="https://assets.calendly.com/assets/external/widget.js"
            strategy="lazyOnload"
          />
        </>
      ) : (
        <div className="flex min-h-[22rem] flex-col items-center justify-center gap-8 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-14 text-center sm:min-h-[24rem] sm:py-16">
          <div className="max-w-md space-y-3">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Pick a time that works for you
            </h3>
            <p className="text-sm leading-relaxed text-white/65 sm:text-base">
              Scheduling opens on Calendly in a new tab — quick, no account
              required to book.
            </p>
          </div>
          <Button className="px-8 py-3" href={BOOKING_URL} external>
            Book a Free Strategy Call
          </Button>
          <details className="max-w-lg text-left text-xs text-white/40 [&_summary]:cursor-pointer [&_summary]:text-white/50 [&_summary]:hover:text-white/65">
            <summary className="list-inside font-medium">
              Site owner: show the calendar inline here
            </summary>
            <p className="mt-3 border-t border-white/10 pt-3 leading-relaxed">
              Set{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 text-[0.7rem] text-cyan-200/85">
                NEXT_PUBLIC_BOOKING_URL
              </code>{" "}
              to your Calendly profile or event link (e.g.{" "}
              <span className="break-all text-white/45">
                https://calendly.com/your-handle
              </span>{" "}
              or{" "}
              <span className="break-all text-white/45">
                https://calendly.com/your-handle/30min
              </span>
              ). Optionally use{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 text-[0.7rem] text-cyan-200/85">
                NEXT_PUBLIC_CALENDLY_EMBED_URL
              </code>{" "}
              if the embed URL should differ from booking links.
            </p>
          </details>
        </div>
      )}
      <p className="mt-4 text-center text-xs text-white/40">
        {showInline
          ? "Scheduling powered by Calendly — completed on this page."
          : "Scheduling powered by Calendly — opens in a secure new tab."}
      </p>
    </div>
  );
}
