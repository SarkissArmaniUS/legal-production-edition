"use client";

import { useState, type FormEvent } from "react";

const field =
    "w-full border border-line bg-ink-800 px-5 py-4 text-paper placeholder:text-muted focus:border-gold-500";

export function ContactForm() {
    const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
    const [error, setError] = useState("");
    const [consent, setConsent] = useState(false);

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!consent) return;

        setState("sending");

        const data = Object.fromEntries(new FormData(e.currentTarget));

        try {
            const res = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const json = await res.json().catch(
                () => ({} as { ok?: boolean; error?: string })
            );

            if (!res.ok || !json.ok) {
                throw new Error(json.error ?? "Submission error");
            }

            window.location.assign("/success");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Submission error"
            );
            setState("error");
        }
    }

    if (state === "ok") {
        return (
            <p
                role="status"
                className="border border-gold-500/50 p-10 font-display text-3xl"
            >
                Thank you! A lawyer will contact you shortly.
            </p>
        );
    }

    return (
        <form
            onSubmit={onSubmit}
            className="relative space-y-4 border border-line bg-ink-900 p-8 sm:p-10"
        >
            <h3 className="font-display text-3xl">
                Consultation Request
            </h3>

            <div>
                <label htmlFor="name" className="sr-only">
                    Your name
                </label>
                <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name*"
                    className={field}
                />
            </div>

            <div>
                <label htmlFor="phone" className="sr-only">
                    Phone
                </label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Phone*"
                    className={field}
                />
            </div>

            <div>
                <label htmlFor="message" className="sr-only">
                    Describe the situation
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Optionally, describe the situation"
                    className={field}
                />
            </div>

            {/* Honeypot */}
            <input
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px]"
            />

            <label className="flex items-start gap-3 text-sm text-muted">
                <input
                    type="checkbox"
                    name="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-1 size-4 shrink-0 accent-[#c9a96a]"
                />

                <span>
                    I agree to the processing of personal data in accordance with the{" "}
                    <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold-300 underline underline-offset-4"
                    >
                        privacy policy
                    </a>
                </span>
            </label>

            <button
                disabled={state === "sending" || !consent}
                className="w-full bg-gold px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink-950 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {state === "sending" ? "Sending…" : "Send request"}
            </button>

            {state === "error" && (
                <p role="alert" className="text-sm text-red-300">
                    {error}
                </p>
            )}
        </form>
    );
}
