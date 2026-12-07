import type { Lead } from "@/lib/schema";

const POLICY = "policy from 24.11.2026"; // update when you change the policy text

export const kyivTime = () =>
    new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Kyiv",
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit",
    }).format(new Date());

export const consentLine = () => `yes · ${kyivTime()} (Kyiv) · ${POLICY}`;

// GMAIL
const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const emailHtml = (l: Lead) => {
};


// TELEGRAM
const escTg = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// 0501234567 / +380 50 123 45 67 → 380501234567 (for wa.me and t.me links)
export const intlPhone = (p: string) => {
};

export const tgText = (l: Lead) => {
};