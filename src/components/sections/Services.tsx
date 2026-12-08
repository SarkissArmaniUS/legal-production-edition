import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceModal } from "@/components/ui/ServiceModal";
import { roman, services } from "@/lib/content";

export function Services() {
    return (
        <section id="services" className="relative overflow-hidden bg-ink-900 py-16 sm:py-24">
            <SectionBackdrop variant="grid" />
            <div className="relative mx-auto max-w-7xl px-6">
                <p className="eyebrow">Напрями практики</p>
                <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">Юридичні <span className="text-gold">послуги</span></h2>
                <Reveal as="ul" className="mt-10 grid border border-line sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((s, i) => (
                        <li key={s.slug} data-reveal className="group relative grid grid-cols-[3.25rem_1fr] gap-x-3 border-b border-line p-5 transition-colors hover:bg-ink-800 sm:flex sm:flex-col sm:gap-0 sm:p-8 lg:border-b-0 lg:border-r lg:last:border-r-0">
                            <span aria-hidden="true" className="row-span-2 font-display text-4xl leading-none text-gold-300 transition-transform duration-500 group-hover:-translate-y-1 sm:order-2 sm:mt-auto sm:pt-16 sm:text-7xl sm:group-hover:-translate-y-2">{roman[i]}</span>
                            <div className="sm:order-1">
                                <h3 className="font-display text-xl sm:text-2xl">{s.title}</h3>
                                <p className="mt-1.5 text-[0.95rem] leading-snug text-muted sm:mt-4 sm:text-base sm:leading-relaxed">{s.text}</p>
                            </div>
                            <ServiceModal service={s} romanIndex={roman[i]} />
                        </li>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}