import { cn } from "@/lib/utils";

/** World map SVG (Wikimedia Commons, low-resolution political map) — local copy in /public. */
const WORLD_MAP_SRC = "/world-map-lowres.svg";

const mapTint =
  "invert(58%) sepia(62%) saturate(629%) hue-rotate(145deg) brightness(1.05) contrast(1.05)";

/** Cyan/violet conic sweep + dashed rings — shared by the Calendly loader and hero globe block. */
export function GlobeWhirlDecor() {
  return (
    <>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[168px] w-[168px] -translate-x-1/2 -translate-y-1/2 rounded-full motion-safe:animate-[hio-globe-whirl_5.5s_linear_infinite] motion-reduce:animate-none"
        style={{
          background:
            "conic-gradient(from 200deg, transparent 0deg, rgba(34, 211, 238, 0.22) 55deg, transparent 110deg, rgba(168, 85, 247, 0.2) 200deg, transparent 280deg, rgba(34, 211, 238, 0.12) 330deg, transparent 360deg)",
          maskImage: "radial-gradient(circle, transparent 52%, black 58%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(circle, transparent 52%, black 58%, black 100%)",
        }}
        aria-hidden
      />
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 h-[176px] w-[176px] -translate-x-1/2 -translate-y-1/2 text-cyan-500/35 motion-safe:animate-[hio-globe-whirl-reverse_7s_linear_infinite] motion-reduce:animate-none"
        viewBox="0 0 200 200"
        aria-hidden
      >
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 9"
        />
      </svg>
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 h-[188px] w-[188px] -translate-x-1/2 -translate-y-1/2 text-violet-500/25 motion-safe:animate-[hio-globe-whirl_9s_linear_infinite] motion-reduce:animate-none"
        viewBox="0 0 200 200"
        aria-hidden
      >
        <circle
          cx="100"
          cy="100"
          r="91"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </svg>
    </>
  );
}

type GlobeLoadingIndicatorProps = {
  className?: string;
  "aria-label"?: string;
  /** Use in hero or other non-loading contexts (`role="img"` instead of `status`). */
  decorative?: boolean;
};

/**
 * 200×200 centered loader: spinning globe illusion (scrolling equirectangular map),
 * teal–violet globe body, cyan-tinted country shapes, whirl rings — no visible text.
 */
export function GlobeLoadingIndicator({
  className,
  "aria-label": ariaLabel = "Loading",
  decorative = false,
}: GlobeLoadingIndicatorProps) {
  return (
    <div
      role={decorative ? "img" : "status"}
      aria-label={ariaLabel}
      className={cn(
        "relative isolate flex h-[200px] w-[200px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-100 shadow-[0_1px_0_rgba(255,255,255,0.9),0_8px_24px_-8px_rgba(15,23,42,0.12)] ring-1 ring-zinc-200/80",
        className,
      )}
    >
      <GlobeWhirlDecor />

      <div
        className="relative z-10 h-[102px] w-[102px] overflow-hidden rounded-full shadow-[0_4px_16px_rgba(15,118,110,0.28),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-8px_20px_rgba(0,0,0,0.18)] ring-1 ring-cyan-500/25"
        style={{
          background:
            "radial-gradient(circle at 30% 26%, #0d9488 0%, #4c1d95 58%, #115e59 100%)",
        }}
        aria-hidden
      >
        <div className="absolute inset-0 flex h-full w-max motion-safe:animate-[hio-globe-map-drift_22s_linear_infinite] motion-reduce:animate-none">
          <img
            src={WORLD_MAP_SRC}
            alt=""
            draggable={false}
            className="h-full w-auto max-w-none select-none opacity-[0.88] motion-reduce:-translate-x-[12%]"
            style={{ filter: mapTint }}
          />
          <img
            src={WORLD_MAP_SRC}
            alt=""
            draggable={false}
            className="h-full w-auto max-w-none select-none opacity-[0.88] motion-reduce:hidden"
            style={{ filter: mapTint }}
          />
        </div>
      </div>
    </div>
  );
}
