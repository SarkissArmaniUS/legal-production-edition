import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { audience, roman } from "@/lib/content";

export function Audience() {
    return (
        <section id="about" className="relative overflow-hidden border-y border-line py-16 sm:py-24">
            <SectionBackdrop variant="glowLeft" />
            <div className="relative mx-auto max-w-7xl px-6">
                <p className="eyebrow">Приватним особам</p>
                <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">Кому ми <span className="text-gold">допомагаємо</span></h2>
                <Reveal className="mt-10 border-t border-line sm:mt-14">
                    {audience.map((a, i) => (
                        <article key={a.title} data-reveal className="grid gap-x-16 gap-y-8 border-b border-line py-10 lg:grid-cols-2">
                            <div className="lg:col-start-1 lg:row-start-1">
                                <div className="flex items-start justify-between gap-6">
                                    <h3 className="font-display text-3xl uppercase sm:text-4xl">{a.title}</h3>
                                    {audience.length > 1 && <span aria-hidden="true" className="font-display text-5xl text-gold-300">{roman[i]}</span>}
                                </div>
                                <p className="mt-6 max-w-md text-muted">{a.lead}</p>
                            </div>
                            <ol className="border-t border-line lg:col-start-2 lg:row-span-2 lg:row-start-1">
                                {a.items.map((it, n) => (
                                    <li key={it} className="flex gap-5 border-b border-line py-4">
                                        <span className="text-sm text-gold-500">{String(n + 1).padStart(2, "0")}</span>{it}
                                    </li>
                                ))}
                            </ol>
                            <div className="flex flex-wrap gap-3 lg:col-start-1 lg:row-start-2 lg:self-end">
                                <Button href="#contact">{a.cta}</Button>
                                {false && <Button href="/komanda" variant="ghost">Детальніше про команду</Button>}
                            </div>
                            {/*<div className="lg:col-start-1 lg:row-start-2 lg:self-end">*/}
                            {/*    <Button href="#contact">{a.cta}</Button>*/}
                            {/*</div>*/}
                        </article>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}