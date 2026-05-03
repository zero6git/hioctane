import { GlobeWhirlDecor } from "@/components/ui/globe-loading-indicator";
import { cn } from "@/lib/utils";
import Image from "next/image";

/** Hero globe asset (replace with `globe-hero.gif` for animation — same path pattern). */
const HERO_GLOBE_SRC = "/hero/globe-hero.jpg";

type HeroGlobeBlockProps = {
  className?: string;
  "aria-label"?: string;
};

/**
 * 200×200 off-white tile: site whirl decor + provided globe image (GIF/JPEG/WebP in /public/hero/).
 */
export function HeroGlobeBlock({
  className,
  "aria-label": ariaLabel = "Rotating globe with world map",
}: HeroGlobeBlockProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cn(
        "relative isolate flex h-[200px] w-[200px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-100 shadow-[0_1px_0_rgba(255,255,255,0.9),0_8px_24px_-8px_rgba(15,23,42,0.12)] ring-1 ring-zinc-200/80",
        className,
      )}
    >
      <GlobeWhirlDecor />
      <div className="relative z-10 flex h-[calc(100%-10px)] w-[calc(100%-10px)] items-center justify-center p-1">
        <Image
          src={HERO_GLOBE_SRC}
          alt=""
          width={192}
          height={192}
          unoptimized
          draggable={false}
          className="h-full w-full max-h-[192px] max-w-[192px] select-none object-contain object-center"
        />
      </div>
    </div>
  );
}
