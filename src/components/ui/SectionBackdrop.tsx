import { Parallax } from "@/components/ui/Parallax";

export type BackdropVariant = "grid" | "glowLeft" | "glowRight" | "pillarsLeft" | "beamRight" | "ghost" | "arcs";

/** Decorative section background in pure CSS. Each section gets its own variant so the page doesn't repeat. */
export function SectionBackdrop({ variant }: { variant: BackdropVariant }) {
  const fade = "[mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {variant === "grid" && (
        // 5 vertical lines = 5 columns of services
        <div className={`absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:20%_100%] ${fade}`} />
      )}
      {variant === "glowLeft" && <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_0%_100%,rgb(201_169_106/0.16),transparent)]" />}
      {variant === "glowRight" && <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_100%_100%,rgb(201_169_106/0.16),transparent)]" />}
      {variant === "pillarsLeft" && (
        <div className="absolute inset-y-0 left-[3%] flex items-start gap-4 sm:gap-8">
          {["h-[55%] w-6 sm:w-10", "h-[90%] w-8 sm:w-16", "h-[70%] w-6 sm:w-10"].map((c, i) => (
            <div key={i} className={`light-shimmer ${c} bg-gradient-to-b from-gold-300/15 via-gold-500/5 to-transparent blur-md`} style={{ animationDelay: `-${i * 3}s` }} />
          ))}
        </div>
      )}
      {variant === "beamRight" && (
        <div className="light-shimmer absolute -top-[20%] right-[4%] h-[150%] w-[26%] origin-top rotate-[24deg] bg-gradient-to-b from-gold-300/15 via-gold-500/5 to-transparent blur-2xl" />
      )}
      {variant === "ghost" && (
        <Parallax className="absolute inset-0" y={-90}><span className="absolute inset-x-0 top-6 select-none text-center font-display text-[clamp(7rem,26vw,24rem)] leading-none tracking-[0.12em] text-paper/[0.035]">ORDEN</span></Parallax>
      )}
      {variant === "arcs" &&
        [420, 640, 860].map((w) => (
          <div key={w} className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-full border border-b-0 border-gold-500/15" style={{ width: w, height: w * 1.25, maxWidth: "140vw" }} />
        ))}
    </div>
  );
}
