// Every text and email goes through say(), which also writes it to the job's message log.
// Texts need TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_FROM. Until the number is approved and those are set,
// texts are logged as "not sent" and the desk offers a button to send them from her own phone.
import "server-only";
import { SITE } from "@/lib/site";
import { isDemo } from "./config";
import { q } from "./db";

const FROM_DOMAIN = "mail.theatxnotary.com";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const textsOn = () => !isDemo && !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM);
const e164 = (p) => { const d = String(p || "").replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); return d.length === 10 ? `+1${d}` : null; };

async function email(to, subject, body) {
  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (isDemo || !key) return "not_sent";
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">${esc(body).replace(/\n/g, "<br>").replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>')}</div>`;
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: `${SITE.name} <bookings@${FROM_DOMAIN}>`, to: [to], reply_to: SITE.email, subject, text: body, html }) });
  return r.ok ? "sent" : "failed";
}
async function text(to, body) {
  const num = e164(to);
  if (!num) return "bad_number";
  if (!textsOn()) return "not_sent";
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const r = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, { method: "POST", headers: { Authorization: `Basic ${Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ To: num, From: process.env.TWILIO_FROM, Body: body }) });
  return r.ok ? "sent" : "failed";
}
// A message that fails never undoes the booking step it belongs to; the failure shows on the desk.
export async function say(jobId, who, to, { subject, body, sms }) {
  const one = async (channel, address, send, sub, content) => {
    if (!address || !content) return;
    const result = await send().catch((e) => { console.error("message failed", channel, e.message); return "failed"; });
    await q("INSERT INTO bk_messages (job_id, who, channel, address, subject, body, result) VALUES ($1,$2,$3,$4,$5,$6,$7)", [jobId, who, channel, address, sub, content, result]);
  };
  await Promise.all([one("email", to.email, () => email(to.email, subject, body), subject, body), one("text", to.phone, () => text(to.phone, sms), null, sms)]);
}
