import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Button } from "@/components/ui/Button";
import { NavEffects } from "@/components/ui/NavEffects";
import { TeamPhoto } from "@/components/ui/TeamPhoto";
import { services, site, team, teamIntro, trust } from "@/lib/content";

export const metadata: Metadata = {
    title: "Наша команда",
    description: `Команда адвокатів і юристів ${site.name}: досвід, напрями практики, підхід до роботи.`,
    alternates: { canonical: "/komanda" },
    robots: { index: false, follow: false }, // прибрати, коли з'являться реальні дані й фото
};

export default function TeamPage() {
    return (
        <>
            <Header base="/" />
            <main id="top">
                <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
                    <p className="eyebrow">Про компанію</p>
                    <h1 className="mt-4 font-display text-4xl uppercase sm:text-6xl">Наша <span className="text-gold">команда</span></h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{teamIntro}</p>

                    <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                        {team.map((m, i) => (
                            <li key={`${m.name}-${i}`}>
                                <TeamPhoto name={m.name} photo={m.photo} />
                                <h2 className="mt-5 font-display text-2xl">{m.name}</h2>
                                <p className="mt-1 text-sm uppercase tracking-[0.14em] text-gold-500">{m.role}</p>
                                <p className="mt-1 text-sm text-muted">{m.experience}</p>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {m.practice.map((p) => (
                                        <li key={p} className="border border-line px-3 py-1 text-xs uppercase tracking-[0.12em] text-paper/90">{p}</li>
                                    ))}
                                </ul>
                                <p className="mt-4 leading-relaxed text-muted">{m.bio}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="border-y border-line bg-ink-900 py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-6">
                        <h2 className="font-display text-3xl uppercase sm:text-4xl">Принципи <span className="text-gold">роботи</span></h2>
                        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {trust.map((t) => (
                                <li key={t.title}>
                                    <h3 className="font-display text-xl text-gold-300">{t.title}</h3>
                                    <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
                    <h2 className="font-display text-3xl uppercase sm:text-4xl">Напрями <span className="text-gold">практики</span></h2>
                    <ul className="mt-8 flex flex-wrap gap-3">
                        {services.map((s) => (
                            <li key={s.slug}>
                                <Link href={`/poslugy/${s.slug}`} className="inline-block border border-line px-4 py-3 text-sm uppercase tracking-[0.12em] hover:border-gold-500">{s.title}</Link>
                            </li>
                        ))}
                    </ul>
                    <Button href="#contact" className="mt-10">Отримати консультацію</Button>
                </section>

                <Contact />
            </main>
            <Footer base="/" />
            <NavEffects />
        </>
    );
}