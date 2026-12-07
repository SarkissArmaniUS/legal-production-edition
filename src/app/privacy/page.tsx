import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/content";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: `How ${site.name} processes the personal data you leave on the site.`,
    alternates: { canonical: "/privacy" },
};

const legal = {
    operator: "Misik Oleksandr Rostyslavovych",
    brand: "UR Orden",
    address: "33 Heroiv Azovu St.",
    email: "ordenlaw0017@gmail.com",
    phone: "0759197853",
    retention: "Termination of storage: after the expiration of the specified periods or in case of withdrawal of consent by the subject of personal data (if there are no other legal grounds for storage), the data is subject to irreversible deletion or depersonalization.",
    updated: "November 25, 2026",
};

type Block = { title: string; text?: string[]; items?: string[]; after?: string[] };

const blocks: Block[] = [
    {
        title: "General Provisions",
        text: [
            `This policy explains what personal data we collect on the site ${site.url}, what we use it for, and how you can manage it.`,
            `Operator (controller) of personal data: ${legal.operator}, doing business as "${legal.brand}". Address for official correspondence: ${legal.address}. Contact for inquiries: ${legal.email}, ${legal.phone}.`,
        ],

    },
    {
        title: "What Data We Collect",
        items: [
            "name, phone number, and message text that you enter in the consultation request form;",
            "data that you communicate to us during a call or correspondence in messengers;",
            "technical data (IP address, browser type, date and time of request) that are automatically recorded in the hosting and content delivery network logs.",
        ],
        after: [
            "The site does not use cookies for advertising or analytics. Technical cookies required for the security and operation of the site's delivery network may be set automatically. If we connect analytics or advertising tools, this policy will be updated, and a consent request will appear on the site.",
        ],
    },
    {
        title: "Why We Use Data",
        items: [
            "to contact you and provide a consultation;",
            "to prepare a proposal for cooperation;",
            "to keep records of inquiries;",
            "to ensure the security and stable operation of the site.",
        ],
        after: ["We do not use your data for newsletters without separate consent."],
    },
    {
        title: "Basis for Processing",
        text: [
            `We process data based on your consent, which you provide by submitting the form. You can withdraw your consent at any time by writing to ${legal.email}. In cases provided by law, data may be processed on other legal grounds.`,
        ],
    },
    {
        title: "To Whom We Transfer Data",
        text: [
            "We do not sell or transfer your data to third parties for their purposes. To operate the site and communicate with you, services are used that process data on our behalf: Google (Google Ads) — measurement of advertising effectiveness and conversions;",
        ],
        // The list must match the actually connected services
        items: [
            "Cloudflare — site hosting and delivery network;",
            "Resend — delivery of the email with the request to our mail;",
            "Telegram — internal notification of our specialist about a new request.",
        ],
        after: [
            "The servers of these services may be located outside of Ukraine. Data may also be provided to state authorities in cases and in the manner determined by law.",
        ],
    },
    {
        title: "Storage Period",
        text: [
            `We store requests no longer than necessary for the purpose of processing, and no more than ${legal.retention}, unless otherwise provided by an agreement on the provision of legal aid or by law. After that, the data is deleted.`,
        ],
    },
    {
        title: "Security",
        text: [
            "The site works through a secure connection (HTTPS); only authorized employees have access to requests. No data transmission system on the Internet guarantees absolute security.",
        ],
    },
    {
        title: "What Should Not Be Sent via the Form",
        text: [
            "The form is intended for the first contact only. Do not provide details of the case, passport, or other sensitive data in it, and do not attach documents. We will discuss details during the consultation directly with the lawyer.",
        ],
    },
    {
        title: "Your Rights",
        items: [
            "to receive information about what data of yours we process;",
            "to demand correction or deletion of data;",
            "to withdraw consent for processing;",
            "to file a complaint with the Commissioner of the Verkhovna Rada of Ukraine for Human Rights or with a court.",
        ],
        after: [`To exercise your rights, write to ${legal.email}. We will respond within the time limits established by law.`],
    },
    {
        title: "Policy Changes",
        text: ["We may update this policy. The current version is always available on this page, the date of the last update is indicated at the top."],
    },
    {
        title: "Cookies",
        text: ["To measure advertising effectiveness and traffic, we use cookies and Google technologies (including Google Ads). You can reject them in the banner on the site or delete cookies in your browser settings. Technical cookies required for the security and operation of the site's delivery network may be set automatically.",]
    }
];

export default function PrivacyPage() {
    return (
        <>
            <header className="border-b border-line">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
                    <Link href="/" aria-label={`${site.name} — to home`}><Logo /></Link>
                    <Link href="/" className="text-sm uppercase tracking-[0.14em] text-gold-300 hover:text-gold-500">← To home</Link>
                </div>
            </header>

            <main className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
                <p className="eyebrow">Document</p>
                <h1 className="mt-4 font-display text-4xl uppercase sm:text-5xl">
                    Privacy <span className="text-gold">Policy</span>
                </h1>
                <p className="mt-4 text-sm text-muted">Updated: {legal.updated}</p>

                <div className="mt-10 space-y-10">
                    {blocks.map((b, i) => (
                        <section key={b.title}>
                            <h2 className="font-display text-2xl">{i + 1}. {b.title}</h2>
                            {b.text?.map((t) => <p key={t} className="mt-3 leading-relaxed text-muted">{t}</p>)}
                            {b.items && (
                                <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-muted marker:text-gold-500">
                                    {b.items.map((it) => <li key={it}>{it}</li>)}
                                </ul>
                            )}
                            {b.after?.map((t) => <p key={t} className="mt-3 leading-relaxed text-muted">{t}</p>)}
                        </section>
                    ))}
                </div>

                <Link href="/" className="mt-14 inline-block text-sm uppercase tracking-[0.14em] text-gold-300 hover:text-gold-500">← Return to home</Link>
            </main>

            <footer className="border-t border-line">
                <p className="mx-auto max-w-3xl px-6 py-6 text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            </footer>
        </>
    );
}
