import type { Lead } from "./schema";
import { consentLine, emailHtml, intlPhone, tgText } from "@/lib/leadMessageHtml";

const body = (l: Lead) =>
    `New request from ORDEN site\nName: ${l.name}\nPhone: ${l.phone}\nSituation: ${l.message || "—"}\nConsent to data processing: ${consentLine()}`;

export async function sendTelegram(l: Lead) {
}

export async function sendEmail(l: Lead) {
}