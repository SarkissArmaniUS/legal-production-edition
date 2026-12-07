import type { Lead } from "./schema";
import { consentLine, emailHtml, intlPhone, tgText } from "@/lib/leadMessageHtml";

const body = (l: Lead) =>
    `New lead from ORDEN website\nName: ${l.name}\nPhone: ${l.phone}\nMessage: ${l.message || "—"}\nData processing consent: ${consentLine()}`;

export async function sendTelegram(l: Lead) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chats = (process.env.TELEGRAM_CHAT_ID ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    if (!token || !chats.length) return;

    const num = intlPhone(l.phone);
    const results = await Promise.allSettled(chats.map(async (chat) => {
        const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chat,
                text: tgText(l),
                parse_mode: "HTML",
                link_preview_options: { is_disabled: true },
                reply_markup: { inline_keyboard: [[
                        { text: "💬 WhatsApp", url: `https://wa.me/${num}` },
                        { text: "✈️ Telegram", url: `https://t.me/+${num}` },
                    ]] },
            }),
        });
        if (!r.ok) throw new Error(`telegram ${chat} ${r.status}: ${await r.text()}`);
    }));
    results.forEach((r) => r.status === "rejected" && console.error(r.reason));
    if (results.every((r) => r.status === "rejected")) throw new Error("telegram: all recipients unreachable");
}

export async function sendEmail(l: Lead) {
    const { RESEND_API_KEY, LEAD_EMAIL_TO, LEAD_EMAIL_FROM } = process.env;
    if (!RESEND_API_KEY || !LEAD_EMAIL_TO || !LEAD_EMAIL_FROM) return
    const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
            from: LEAD_EMAIL_FROM,
            to: LEAD_EMAIL_TO,
            subject: `New lead: ${l.name} · ${l.phone}`,
            html: emailHtml(l),
            text: body(l),
        }),
    });
    if (!r.ok) throw new Error(`email ${r.status}: ${await r.text()}`);
}