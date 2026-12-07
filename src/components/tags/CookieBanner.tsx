"use client";
import { useSyncExternalStore } from "react";

type Choice = "granted" | "denied";

const listeners = new Set<() => void>();
let memory: Choice | null = null; // in case localStorage is unavailable

const subscribe = (cb: () => void) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
};
const getSnapshot = () => {
    if (memory) return memory;
    try { return localStorage.getItem("cookie_consent"); } catch { return null; }
};
const getServerSnapshot = () => "pending"; // banner hidden on server and during hydration

export function CookieBanner() {
    const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    if (saved !== null) return null; // choice already made (or it's server render)

    const choose = (v: Choice) => {
        memory = v;
        try { localStorage.setItem("cookie_consent", v); } catch {}
        window.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
        listeners.forEach((l) => l());
    };

    return (
        <div role="dialog" aria-label="Cookie" className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-ink-900/95 p-4 backdrop-blur">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
                <p className="max-w-2xl text-sm text-muted">
                    We use cookies for analytics and advertising. More details in the <a href="/privacy" className="text-gold-300 underline underline-offset-4">privacy policy</a>.
                </p>
                <div className="flex gap-3">
                    <button onClick={() => choose("denied")} className="border border-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:border-gold-500">Decline</button>
                    <button onClick={() => choose("granted")} className="bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-950">Accept</button>
                </div>
            </div>
        </div>
    );
}