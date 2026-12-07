import { Button } from "@/components/ui/Button";
import { cases } from "@/lib/content";

export function Cases() {
    return (
        <section id="cases" className="relative overflow-hidden py-24">
            <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.2fr]">
                <div>
                    <p className="eyebrow">Practice in numbers and decisions</p>

                    <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">
                        Recent <span className="text-gold">Cases</span>
                    </h2>

                    {/* Photo: /public/images/cases-image.jpg */}
                    <div
                        aria-hidden="true"
                        className="mt-10 aspect-[4/3] border border-line bg-[url('/images/cases-image.webp')] bg-cover bg-center bg-ink-800"
                    />

                    <dl className="mt-8 grid grid-cols-3 gap-4">
                        {[
                            ["500+", "successful cases"],
                            ["98%", "positive decisions"],
                            ["15+", "years of experience"],
                        ].map(([v, l]) => (
                            <div key={l}>
                                <dd className="font-display text-4xl text-gold-300">
                                    {v}
                                </dd>
                                <dt className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                                    {l}
                                </dt>
                            </div>
                        ))}
                    </dl>
                </div>

                <div>
                    <ul className="border-t border-line">
                        {cases.map((c) => (
                            <li
                                key={c.title}
                                className="border-b border-line py-7"
                            >
                                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                                    {c.area} · {c.date}
                                </p>

                                <h3 className="mt-2 font-display text-2xl uppercase sm:text-3xl">
                                    {c.title}
                                </h3>

                                <p className="mt-2 text-paper/80">
                                    {c.result}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <Button href="#contact" className="mt-8">
                        Discuss your case
                    </Button>
                </div>
            </div>
        </section>
    );
}
