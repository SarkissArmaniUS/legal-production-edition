"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ServiceItem } from "@/types/types";
import Link from "next/link";

interface ServiceModalProps {
    service: ServiceItem;
    romanIndex?: string;
}

export function ServiceModal({ service, romanIndex }: ServiceModalProps) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    const details = service.details;

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="mt-2 cursor-pointer text-left text-xs uppercase tracking-[0.18em] text-gold-500 group-hover:text-gold-300 sm:order-3 sm:mt-4 sm:text-sm after:absolute after:inset-0"
            >
                Детальніше<span className="sr-only"> про {service.title.toLowerCase()}</span>
            </button>

            {open &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="service-modal-title"
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    >
                        <div
                            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col border border-line bg-ink-900 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-start justify-between gap-4 border-b border-line p-6 sm:p-8">
                                <div>
                                    <p className="eyebrow">
                                        Напрям практики{romanIndex ? ` · ${romanIndex}` : ""}
                                    </p>
                                    <h3
                                        id="service-modal-title"
                                        className="mt-2 font-display text-2xl uppercase sm:text-3xl"
                                    >
                                        {service.title}
                                    </h3>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    aria-label="Закрити вікно"
                                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-line text-muted transition-colors hover:border-gold-500 hover:text-gold-300"
                                >
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 24"
                                        className="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={1.75}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                                    </svg>
                                </button>
                            </div>

                            <div className="overflow-y-auto p-6 sm:p-8">
                                <p className="text-base leading-relaxed text-muted">
                                    {details?.lead ?? service.text}
                                </p>

                                {details && details.items.length > 0 && (
                                    <div className="mt-6 border-t border-line pt-6">
                                        <h4 className="text-xs uppercase tracking-[0.18em] text-gold-300">
                                            {details.itemsTitle ?? "Що ми робимо:"}
                                        </h4>
                                        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed sm:text-base">
                                            {details.items.map((item) => (
                                                <li key={item} className="flex items-start gap-3">
                          <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-500"
                          />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {details?.note && (
                                    <div className="mt-6 border border-line bg-ink-800 px-4 py-3 text-sm font-medium uppercase tracking-[0.14em] text-gold-300">
                                        {details.note}
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-ink-800 px-6 py-4 sm:px-8">
                                <a
                                    href="#contact"
                                    onClick={() => setOpen(false)}
                                    className="text-xs uppercase tracking-[0.18em] text-gold-300 transition-colors hover:text-gold sm:text-sm"
                                >
                                    { details?.btn ?? "Отримати консультацію →"}
                                </a>
                                <Link
                                    href={`/poslugy/${service.slug}`}
                                    className="inline-flex items-center justify-center border border-gold-500/70 px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-gold-300 transition hover:bg-gold-500/10"
                                >
                                    Докладніше на сторінці
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="cursor-pointer text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-gold-300"
                                >
                                    Закрити
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}