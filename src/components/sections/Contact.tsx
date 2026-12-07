import { MapEmbed } from "./MapEmbed";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/content";

export function Contact() {
    const rows = [
        ["Phone", site.phone],
        ["Messengers", "Telegram · Viber · WhatsApp"],
        ["Office", site.address],
        ["Schedule", `${site.hours.split(" · ")[0]} · online across Ukraine`],
    ];

    return (
        <section
            id="contact"
            className="relative overflow-hidden border-t border-line bg-ink-900 py-24"
        >
            <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
                <div>
                    <p className="eyebrow">Booking a consultation</p>

                    <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">
                        Let's find a solution{" "}
                        <span className="text-gold">together</span>
                    </h2>

                    <p className="mt-6 max-w-md text-lg text-muted">
                        A specialized lawyer will contact you,
                        clarify the details, and suggest a format of work.
                    </p>

                    <dl className="mt-10 grid border border-line sm:grid-cols-2">
                        {rows.map(([k, v]) => (
                            <div
                                key={k}
                                className="border-b border-line p-6 sm:odd:border-r [&:nth-last-child(-n+2)]:border-b-0"
                            >
                                <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                                    {k}
                                </dt>
                                <dd className="mt-2">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <ContactForm />
            </div>

            <MapEmbed />
        </section>
    );
}
