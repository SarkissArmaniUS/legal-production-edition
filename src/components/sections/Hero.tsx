import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { HeroMotion } from "@/components/ui/HeroMotion";
import { HeroBackdrop } from "@/components/ui/HeroBackdrop";
import { media, services, stats } from "@/lib/content";

export function Hero() {
  const items = services.map((s) => s.title);
  return (
    <section className="relative overflow-hidden border-b border-line">
      <HeroBackdrop variant="beam" image={media.hero} />
      <HeroMotion className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-6 md:pt-28">
        <p data-hero className="eyebrow">Law firm ORDEN · Poltava — all of Ukraine</p>
        <h1 data-hero className="mt-6 max-w-5xl font-display text-[clamp(1.75rem,7.6vw,6rem)] font-medium uppercase leading-[1.05]">
          RIGHTS PROTECTION. STRATEGY. RESULT. — our <span className="text-gold block">responsibility</span>
        </h1>
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <p data-hero className="max-w-xl text-lg leading-relaxed text-paper/90">
            Team of attorneys and lawyers in military, criminal, administrative, and civil cases.
          </p>
          <div data-hero className="lg:text-right">
            <Button href="#contact">Get consultation</Button>
            <p className="mt-3 text-sm text-muted">Office in Poltava · consulting across Ukraine</p>
          </div>
        </div>
        <dl data-hero className="mt-12 flex max-w-3xl justify-between gap-4 border-t border-line pt-8 sm:mt-16 sm:justify-start sm:gap-16">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-[0.6875rem] uppercase tracking-[0.04em] text-muted [overflow-wrap:anywhere] sm:text-sm sm:tracking-[0.14em]">{s.label}</dt>
              <dd className="font-display text-4xl text-gold-300 sm:text-6xl"><CountUp value={s.value} delay={0.9} /></dd>
            </div>
          ))}
        </dl>
      </HeroMotion>
      <div className="relative overflow-hidden border-t border-line py-5" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm uppercase tracking-[0.22em] text-muted">
          {[...items, ...items, ...items, ...items].map((t, i) => <span key={i}>{t} ·</span>)}
        </div>
      </div>
    </section>
  );
}
