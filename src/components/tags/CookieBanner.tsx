"use client";
import { useSyncExternalStore } from "react";

export function CookieBanner() {
    return (
        <div role="dialog" aria-label="Cookie" className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-ink-900/95 p-4 backdrop-blur">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
                <p className="max-w-2xl text-sm text-muted">
                    We use cookies for analytics and advertising. More details in the <a href="/privacy" className="text-gold-300 underline underline-offset-4">privacy policy</a>.
                </p>
                <div className="flex gap-3">
                </div>
            </div>
        </div>
    );
}