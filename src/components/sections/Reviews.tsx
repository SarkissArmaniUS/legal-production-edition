import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { reviews } from "@/lib/content";

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden py-24">
      <SectionBackdrop variant="arcs" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="eyebrow">Client Reviews</p>
        <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">They <span className="text-gold">trust</span> us with what matters most</h2>
        <Reveal as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
                <li key={`${r.name}-${i}`} data-reveal className="flex flex-col border border-line bg-ink-900 p-8">
              <p aria-label="Rating 5 out of 5" className="text-gold-300">★★★★★</p>
              <blockquote className="mt-6 flex-1 text-lg leading-relaxed">«{r.text}»</blockquote>
              <footer className="mt-8 border-t border-line pt-5"><p className="font-semibold">{r.name}</p><p className="text-sm text-muted">{r.meta}</p></footer>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
