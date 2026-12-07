import { site } from "@/lib/content";

const btn =
    "inline-flex items-center justify-center px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em]";

/**
 * Google Maps without API key.
 * Address is set in lib/content.ts (site.mapQuery or site.mapEmbedUrl).
 */
export function MapEmbed() {
    const q = encodeURIComponent(site.mapQuery);

    const src =
        site.mapEmbedUrl ??
        `https://www.google.com/maps?q=${q}&hl=en&z=15&output=embed`;

    return (
        <div className="relative mx-auto mt-14 max-w-7xl px-6 sm:mt-20">
            <div className="relative border border-line">
                <iframe
                    title={`${site.name} office on the map: ${site.address}`}
                    src={src}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="block h-[320px] w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)] sm:h-[440px] lg:h-[600px]"
                />

                {/* Address card */}
                <div className="border-t border-line bg-ink-950 p-6 lg:absolute lg:left-6 lg:top-1/2 lg:w-80 lg:-translate-y-1/2 lg:border lg:bg-ink-950/95">
                    <p className="eyebrow">Our office</p>

                    <p className="mt-3 font-display text-2xl">
                        {site.address}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                        {site.hours}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                        <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${btn} bg-gold text-ink-950`}
                        >
                            Get directions
                        </a>

                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${q}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${btn} border border-gold-500/70 text-gold-300 hover:bg-gold-500/10`}
                        >
                            Google Maps
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
