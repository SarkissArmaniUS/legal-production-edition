import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/content";
import {AdsConversion} from "@/components/tags/Conversion";

export const metadata: Metadata = {
    title: "Request Received",
    robots: { index: false, follow: false },
};

export default function SuccessPage() {
    return (
        <>
            <AdsConversion />
            <header className="border-b border-line">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
                    <Link href="/" aria-label={`${site.name} — to home`}><Logo /></Link>
                    <Link href="/" className="text-sm uppercase tracking-[0.14em] text-gold-300 hover:text-gold-500">← To home</Link>
                </div>
            </header>

            <main className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
                <p className="mt-4 text-muted">Thank you! We will contact you shortly.</p>

                <Link href="/" className="mt-14 inline-block text-sm uppercase tracking-[0.14em] text-gold-300 hover:text-gold-500">← Return to home</Link>
            </main>

            <footer className="border-t border-line">
                <p className="mx-auto max-w-3xl px-6 py-6 text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            </footer>
        </>
    );
}
