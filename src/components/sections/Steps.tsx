import { Button } from "@/components/ui/Button";
import { roman, steps } from "@/lib/content";

export function Steps() {
    return (
        <section className="relative overflow-hidden bg-ink-900 py-16 sm:py-24">
            <div className="relative mx-auto max-w-7xl px-6">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="eyebrow">Four steps</p>

                        <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">
                            How we <span className="text-gold">work</span>
                        </h2>
                    </div>

                    <Button href="tel:+380974911250">
                        Call now
                    </Button>
                </div>

                <ol className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 sm:mt-14 md:grid-cols-4 md:gap-10">
                    {steps.map((s, i) => (
                        <li key={s.title}>
                            <span
                                aria-hidden="true"
                                className="font-display text-5xl text-gold-300 sm:text-7xl"
                            >
                                {roman[i]}
                            </span>

                            <div
                                className="my-4 flex items-center gap-3 sm:my-6"
                                aria-hidden="true"
                            >
                                <span className="size-2 rotate-45 bg-gold-300" />

                                <span className="h-px flex-1 bg-gradient-to-r from-gold-500/70 to-transparent" />
                            </div>

                            <h3 className="font-display text-xl uppercase tracking-wide sm:text-2xl">
                                {s.title}
                            </h3>

                            <p className="mt-2 text-[0.95rem] leading-snug text-muted sm:mt-3 sm:text-base sm:leading-relaxed">
                                {s.text}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
