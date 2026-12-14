import { SITE, PRICING } from "@/lib/site";

// "The ATX Notary info" email sent from the QR sticker page. Table layout so it holds together in every mail app.
export const STICKERS = { sunset: "Keep Austin Notarized", howdy: "Howdy, Y'all Need a Notary?", weird: "Weirdly Fast Notary", bigger: "Everything's Bigger in Texas", bless: "Bless Your Heart", sweettea: "Hold My Texas Tea", i35: "I-35 Forever", bbq: "No 4-Hour BBQ Line", grackle: "Grackles", seal: "Seal of Approval", binding: "Legally Binding*", sitting: "Already Sitting Down?", signhere: "Sign Here", taco: "Taco", runner: "Lady Bird Lake Loop", neon: "Neon Notary", bluebonnet: "Bluebonnets", dillo: "Notary-dillo", missing: "Lost: Your Notary?", ticket: "Admit One" };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const INK = "#2a1240";      // deep purple (shows as light lavender in Gmail's dark mode)
const GOLD = "#ffc23d";
const SOFT = "#f6f0fb";     // pale lavender panels
const TEXT = "#2b2b38";
const MUTED = "#6b6880";

const book = (href, label) => `<tr><td style="padding:0 0 10px"><a href="${href}" style="display:block;padding:15px 12px;border-radius:999px;background:${INK};color:${GOLD};font-weight:700;font-size:16px;text-align:center;text-decoration:none">${label}</a></td></tr>`;

export function infoEmail({ name, sticker }) {
  const first = name ? esc(name.split(" ")[0]) : "";
  const stickerBlock = sticker
    ? `<img src="${SITE.url}/stickers/${sticker}.png" alt="${esc(STICKERS[sticker])} sticker" width="170" style="width:170px;max-width:60%;height:auto;border:0;display:inline-block">`
    : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;margin:0 auto"><tr>${Object.entries(STICKERS).slice(0, 3).map(([k, label]) => `<td style="padding:0 5px"><img src="${SITE.url}/stickers/${k}.png" alt="${esc(label)} sticker" width="104" style="width:104px;height:auto;border:0;display:block"></td>`).join("")}</tr></table>`;
  const priceRows = (PRICING || []).map((p) => `<tr><td style="padding:7px 0;border-bottom:1px solid #e6dcf0;color:${TEXT}"><b>${esc(p.name)}</b> <span style="color:${MUTED}">${esc(p.when.toLowerCase())}</span></td><td align="right" style="padding:7px 0;border-bottom:1px solid #e6dcf0;color:${TEXT};white-space:nowrap"><b>${esc(p.price)}</b></td></tr>`).join("");

  return `<!doctype html><html><body style="margin:0;padding:0;background:#ffffff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr><td align="center" style="padding:20px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;max-width:520px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:${TEXT}">

<tr><td align="center" style="padding:0 0 18px"><img src="${SITE.url}/atx-notary-logo-wide.png" alt="${esc(SITE.name)}" width="220" style="width:220px;max-width:70%;height:auto;border:0"></td></tr>

<tr><td style="padding:0 0 6px;font-size:22px;font-weight:700;color:${INK}">${first ? `Hi ${first}, thanks for scanning!` : "Thanks for scanning!"}</td></tr>
<tr><td style="padding:0 0 18px">Whenever you need something notarized, we come to you or meet you online by video. Austin and nearby, 7 days a week, 6am to 10pm.</td></tr>

<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">
${book(SITE.bookMobile, "Book a mobile notary")}
${book(SITE.bookOnline, "Book an online notary")}
</table></td></tr>
<tr><td align="center" style="padding:2px 0 22px;font-size:15px">Rather talk? <a href="${SITE.phoneHref}" style="color:${INK};font-weight:700">Call ${esc(SITE.phone)}</a> &nbsp;or&nbsp; <a href="${SITE.url}/text" style="color:${INK};font-weight:700">text us</a></td></tr>

<tr><td align="center" style="padding:18px 12px 16px;background:${SOFT};border-radius:16px">
<div style="font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${MUTED};padding:0 0 10px">${sticker ? "The sticker you scanned" : "Which sticker did you find?"}</div>
${stickerBlock}
<div style="font-size:13px;color:${MUTED};padding:10px 0 0">Our contact card is attached so you can save us in your phone.</div>
</td></tr>

<tr><td style="padding:24px 0 4px;font-size:17px;font-weight:700;color:${INK}">Mobile notary, we come to you</td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse">${priceRows}</table></td></tr>

<tr><td style="padding:20px 0 4px;font-size:17px;font-weight:700;color:${INK}">Online notary</td></tr>
<tr><td style="padding:0 0 4px">Starting at $50 per session (1 signer, up to 2 stamps), from anywhere with your phone or computer.</td></tr>

<tr><td style="padding:20px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr>
<td width="50%" valign="top" style="padding:14px;background:${SOFT};border-radius:14px"><b style="color:${INK}">In the hospital?</b><br><span style="font-size:14px">We can often be at the bedside within 1 hour.</span></td>
<td width="12"></td>
<td width="50%" valign="top" style="padding:14px;background:${SOFT};border-radius:14px"><b style="color:${INK}">What to have ready</b><br><span style="font-size:14px">A photo ID for every signer and your documents, unsigned.</span></td>
</tr></table></td></tr>

<tr><td style="padding:24px 0 0">Questions? Just reply to this email.<br><br>Keep Austin notarized,<br><b>Nicolette</b><br>${esc(SITE.name)} &middot; <a href="${SITE.url}" style="color:${INK}">theatxnotary.com</a></td></tr>

<tr><td style="padding:22px 0 0;font-size:12px;color:#8a8799">You got this one email because you asked for our info at theatxnotary.com/book. No mailing list. ${esc(SITE.commissionText || "")}</td></tr>
</table></td></tr></table></body></html>`;
}
