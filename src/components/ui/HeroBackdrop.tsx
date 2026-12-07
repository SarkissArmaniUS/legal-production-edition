import Image from "next/image";
import { Parallax } from "@/components/ui/Parallax";

/**
 * Hero background. If image is passed (path in /public), photo stands on the right, and on the left is dimming under the text.
 * Beams, grain, and vignette — pure CSS on top (or instead of a photo if it's not available yet).
 */
export function HeroBackdrop({ variant = "beam", image = null }: { variant?: "beam" | "pillars"; image?: string | null }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {image && (
        <>
          <div className="hero-zoom absolute inset-0">
            <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-[72%_center]" />
          </div>
          <div className="absolute inset-0 bg-ink-950/65 lg:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-ink-950 via-ink-950/75 to-transparent lg:block" />
        </>
      )}

      <Parallax className="absolute inset-0" y={140}>
        {variant === "beam" ? (
          <>
            <div className="light-shimmer absolute -top-[20%] left-[2%] h-[150%] w-[34%] origin-top -rotate-[24deg] bg-gradient-to-b from-gold-300/25 via-gold-500/10 to-transparent blur-2xl" />
            <div className="light-shimmer absolute -top-[20%] left-[26%] h-[150%] w-[12%] origin-top -rotate-[24deg] bg-gradient-to-b from-gold-300/20 via-gold-500/5 to-transparent blur-xl [animation-delay:-4s]" />
          </>
        ) : (
          <div className="absolute inset-y-0 right-[6%] flex items-start gap-4 sm:gap-8">
            {[["h-[62%]", "w-8 sm:w-14"], ["h-[100%]", "w-12 sm:w-24"], ["h-[78%]", "w-8 sm:w-14"]].map(([h, w], i) => (
              <div key={i} className={`light-shimmer ${h} ${w} bg-gradient-to-b from-gold-300/25 via-gold-500/10 to-transparent blur-md`} style={{ animationDelay: `-${i * 3}s` }} />
            ))}
          </div>
        )}
      </Parallax>

      <svg className="absolute inset-0 size-full opacity-[0.08] mix-blend-overlay">
        <filter id="hero-grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      {!image && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(5_5_5/0.75)_100%)]" />}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ink-950" />
    </div>
  );
}
