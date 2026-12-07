import { Lock, PenLine, ShieldPlus, Target } from "lucide-react";
import Image from "next/image";
import { LogoMark } from "@/components/ui/LogoMark";
import { trust } from "@/lib/content";

const icons = {
    lock: Lock,
    pen: PenLine,
    target: Target,
    shield: ShieldPlus,
};

function Card({ item }: { item: (typeof trust)[number] }) {
    const Icon = icons[item.icon];

    return (
        <div className="relative mt-6 border border-gold-500/40 bg-ink-900 p-8 pt-12">
            <span className="absolute -top-6 left-8 grid size-12 place-items-center border border-gold-500/60 bg-ink-950 text-gold-300">
                <Icon size={20} aria-hidden="true" />
            </span>

            <h3 className="font-display text-3xl text-gold-300">
                {item.title}
            </h3>

            <p className="mt-3 leading-relaxed text-muted">
                {item.text}
            </p>
        </div>
    );
}

export function Trust() {
    return (
        <section className="relative overflow-hidden border-y border-line bg-ink-900 py-24">
            <div className="relative mx-auto max-w-7xl px-6">
                <p className="eyebrow text-center">
                    Why they trust us
                </p>

                <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_320px_1fr]">
                    <div className="grid gap-10">
                        {trust.slice(0, 2).map((t) => (
                            <Card key={t.title} item={t} />
                        ))}
                    </div>

                    <div className="order-first mx-auto lg:order-none">
                        <div className="h-[460px] w-[290px] rounded-t-full border border-gold-500/50 p-2">
                            <div className="relative size-full overflow-hidden rounded-t-full">
                                <Image
                                    src="/images/arch.webp"
                                    alt="Themis statue with scales — symbol of justice"
                                    fill
                                    sizes="290px"
                                    className="object-cover object-[50%_20%] grayscale brightness-[0.5] contrast-125"
                                />

                                <div className="absolute inset-0 bg-gold-500/20 mix-blend-color" />

                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgb(5_5_5/0.6),transparent_60%)]" />

                                <div className="absolute inset-0 bg-gradient-to-b from-ink-950/30 via-transparent to-ink-950/80" />

                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(5_5_5/0.6),transparent_60%)]" />

                                <div className="absolute inset-0 grid place-items-center">
                                    <LogoMark className="relative h-36 w-auto drop-shadow-[0_0_24px_rgb(201_169_106/0.45)]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-10">
                        {trust.slice(2).map((t) => (
                            <Card key={t.title} item={t} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
