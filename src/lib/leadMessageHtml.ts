import type { Lead } from "@/lib/schema";

const POLICY = "policy of 24.11.2026"; // update when you change the policy text

export const kyivTime = () =>
    new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Kyiv",
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit",
        hour12: false
    }).format(new Date());

export const consentLine = () => `yes · ${kyivTime()} (Kyiv) · ${POLICY}`;

// GMAIL
const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const emailHtml = (l: Lead) => {
    const tel = l.phone.replace(/[^\d+]/g, "");
    const row = (label: string, value: string) => `
    <tr>
      <td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8a8a8a;">${label}</div>
        <div style="margin-top:6px;font-size:17px;color:#f2efe8;line-height:1.5;">${value}</div>
      </td>
    </tr>`;

    return `<!doctype html>
<html lang="en"><body style="margin:0;padding:0;background:#0b0b0c;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b0c;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#141415;border:1px solid #2a2a2a;font-family:Georgia,'Times New Roman',serif;">
        <tr><td style="height:4px;background:#c9a24b;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:32px 32px 8px;">
          <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c9a24b;">ORDEN · New Lead</div>
          <h1 style="margin:12px 0 0;font-size:26px;font-weight:normal;color:#f2efe8;">Request for consultation</h1>
        </td></tr>
        <tr><td style="padding:8px 32px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row("Name", esc(l.name))}
            ${row("Phone", `<a href="tel:${esc(tel)}" style="color:#c9a24b;text-decoration:none;">${esc(l.phone)}</a>`)}
            ${row("Situation", l.message ? esc(l.message).replace(/\n/g, "<br>") : "—")}
            ${row("Data processing consent", esc(consentLine()))}
          </table>
        </td></tr>
        <tr><td align="center" style="padding:24px 32px 32px;">
          <a href="tel:${esc(tel)}" style="display:inline-block;background:#c9a24b;color:#0b0b0c;padding:14px 28px;font-family:Arial,sans-serif;font-size:13px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;text-decoration:none;">Call Now</a>
        </td></tr>
        <tr><td style="padding:16px 32px;border-top:1px solid #2a2a2a;font-family:Arial,sans-serif;font-size:12px;color:#6b6b6b;">
          Automatic notification from ORDEN website
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
};


// TELEGRAM
const escTg = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// 0501234567 / +380 50 123 45 67 → 380501234567 (for wa.me and t.me links)
export const intlPhone = (p: string) => {
    const d = p.replace(/\D/g, "");
    if (d.startsWith("380")) return d;
    if (d.startsWith("0")) return "38" + d;
    return d;
};

export const tgText = (l: Lead) => {
    return [
        "🔔 <b>New Lead · ORDEN</b>",
        "",
        `👤 <b>Name:</b> ${escTg(l.name)}`,
        `📞 <b>Phone:</b> ${escTg(l.phone)}`,
        l.message ? `\n💬 <b>Situation:</b>\n<blockquote>${escTg(l.message)}</blockquote>` : "",
        `\n✅ <b>Data processing consent:</b> yes (${POLICY})`,
        `\n🕐 <i>${kyivTime()}</i>`,
    ].filter((x) => x !== "").join("\n");
};