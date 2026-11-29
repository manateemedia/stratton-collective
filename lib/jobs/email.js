// Emails for the signing service, sent through Resend (same key and domain as the account sign-up forms).
// Without RESEND_API_KEY (local testing) emails are printed to the server log instead of sent.
import "server-only";
import { SITE } from "@/lib/site";

const FROM_DOMAIN = "mail.theatxnotary.com";
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export async function sendEmail({ to, subject, text, replyTo, from = "jobs" }) {
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  const list = (Array.isArray(to) ? to : [to]).filter(Boolean);
  if (!list.length) return false;
  if (!key) {
    console.log(`[email not sent: no RESEND_API_KEY] to=${list.join(",")} subject=${subject}\n${text}`);
    globalThis.__sentEmails = [...(globalThis.__sentEmails || []), { to: list, subject, text }].slice(-50);
    return true;
  }
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${esc(text).replace(/\n/g, "<br>").replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')}</div>`;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: `${SITE.name} <${from}@${FROM_DOMAIN}>`, to: list, subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    if (!r.ok) console.error("Resend send failed", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) {
    console.error("Resend send failed", e.message);
    return false;
  }
}
