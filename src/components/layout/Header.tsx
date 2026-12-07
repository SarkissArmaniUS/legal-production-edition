import { Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav, site } from "@/lib/content";

export function Header() {
    return (
        <div data-header-spacer className="h-[69px] md:h-[121px]">
            <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink-950/95 shadow-[0_10px_30px_rgb(0_0_0/0.25)] backdrop-blur">
                {/* Top information bar */}
                <div className="hidden md:block">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs uppercase tracking-[0.16em] text-muted">
                        <a href={site.phoneHref} className="hover:text-paper">
                            {site.phone}
                        </a>
                        <span>Office in Poltava · consulting across Ukraine</span>
                        <span className="text-gold-500">{site.hours}</span>
                    </div>
                </div>

                <div className="border-t border-line">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
                        <a href="#top" aria-label={`${site.name} — to home`}>
                            <Logo />
                        </a>

                        <nav aria-label="Main navigation" className="hidden lg:block">
                            <ul className="flex gap-8 text-sm uppercase tracking-[0.14em]">
                                {nav.map((n) => (
                                    <li key={n.href}>
                                        <a
                                            href={n.href}
                                            className="py-2 text-paper/90 hover:text-gold-300"
                                        >
                                            {n.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="hidden lg:block">
                            <Button href="#contact" className="whitespace-nowrap">
                                Get consultation
                            </Button>
                        </div>

                        <div className="flex items-center gap-2 lg:hidden">
                            <a
                                href={site.phoneHref}
                                aria-label="Call"
                                className="grid size-11 place-items-center border border-line text-gold-300"
                            >
                                <Phone size={18} aria-hidden="true" />
                            </a>

                            {/* Mobile menu */}
                            <details className="relative">
                                <summary className="cursor-pointer list-none border border-line px-4 py-3 text-sm uppercase tracking-[0.16em]">
                                    Menu
                                </summary>

                                <ul className="absolute right-0 mt-2 w-64 border border-line bg-ink-900 p-2">
                                    {nav.map((n) => (
                                        <li key={n.href}>
                                            <a
                                                href={n.href}
                                                className="block px-4 py-3 text-sm uppercase tracking-[0.14em] text-paper/90 hover:text-gold-300 active:bg-gold-500/20"
                                            >
                                                {n.label}
                                            </a>
                                        </li>
                                    ))}

                                    <li className="p-2">
                                        <Button href="#contact" className="w-full">
                                            Consultation
                                        </Button>
                                    </li>
                                </ul>
                            </details>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
}