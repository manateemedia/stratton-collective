import { SITE } from "@/lib/site";
import * as J from "@/lib/join";

// Notary team applications from /join.
// 1. Emails info@ every answer, with the headshot and background check attached (Resend, same key as the other forms).
// 2. If JOIN_SHEET_WEBHOOK is set in Vercel, sends the row to the Google Sheet script (see JOIN-SHEET-SETUP.md),
//    which adds it to "All notaries", to each service area tab, and to the online tab, and saves the headshot to Drive.
// 3. Sends the notary a short confirmation.
// Nothing is stored on our servers.
const TO = "info@strattoncollective.org";
const FROM_DOMAIN = "mail.theatxnotary.com";

const clean = (v, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, options) => (options.includes(v) ? v : "");
const many = (v, options) => (Array.isArray(v) ? v.filter((x) => options.includes(x)) : []);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dataUrl = (v, types, maxBytes) => {
  const m = typeof v === "string" && v.match(/^data:([\w.+/-]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!m || !types.some((t) => m[1].startsWith(t)) || m[2].length * 0.75 > maxBytes) return null;
  return { mime: m[1], b64: m[2] };
};
const ext = (mime) => ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "application/pdf": "pdf" }[mime] || "bin");

async function send(key, body) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) console.error("Resend send failed", r.status, (await r.text()).slice(0, 300));
  return r.ok;
}

export async function POST(req) {
  let d;
  try { d = await req.json(); } catch { return Response.json({ ok: false, error: "bad_request" }, { status: 400 }); }

  // Spam: hidden field plus a too-fast timer (nobody answers 15 screens in under 20 seconds). Dropped quietly.
  const ms = Number(d.zq_ms);
  if (clean(d.zq_hp_field) && Number.isFinite(ms) && ms < 20000) return Response.json({ ok: true });
  const maybeSpam = !!clean(d.zq_hp_field) || (Number.isFinite(ms) && ms < 20000);

  const work = pick(d.work, J.WORK_TYPES);
  const online = J.doesOnline(work), mobile = J.doesMobile(work);
  const bgBy = pick(d.bgBy, J.BG_BY);
  const certs = [...many(d.certs, J.CERTS), clean(d.certsOther, 150)].filter(Boolean);
  const f = {
    submitted: new Date().toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "medium", timeStyle: "short" }),
    status: "New",
    first: clean(d.first, 60), last: clean(d.last, 60), phone: clean(d.phone, 30), email: clean(d.email, 150), home: clean(d.home, 80),
    work, areas: many(d.areas, J.ALL_AREAS).join(", "), towns: clean(d.towns, 300),
    travel: mobile ? pick(d.travel, J.TRAVEL) : "", places: mobile ? many(d.places, J.PLACES).join(", ") : "",
    days: many(d.days, J.DAYS).join(", "), times: many(d.times, J.TIMES).join(", "), rush: pick(d.rush, J.RUSH),
    notaryId: d.pending ? "Pending" : clean(d.notaryId, 20).replace(/\D/g, ""), expires: d.pending ? "Pending" : clean(d.expires, 12),
    ron: online ? pick(d.ron, J.RON_STATUS) : "", platforms: online ? many(d.platforms, J.RON_PLATFORMS).join(", ") : "",
    nna: pick(d.nna, J.NNA), certs: certs.join(", "),
    bgWhen: pick(d.bgWhen, J.BG_WHEN), bgBy: bgBy === "Other" ? clean(d.bgByOther, 80) || "Other" : bgBy, bgCopy: pick(d.bgCopy, J.BG_COPY),
    eo: pick(d.eo, J.EO), eoAmount: d.eo === "Yes" ? clean(d.eoAmount, 40) : "",
    years: pick(d.years, J.YEARS), signings: pick(d.signings, J.SIGNINGS), languages: clean(d.languages, 120),
    gear: many(d.gear, J.GEAR).join(", "), photo: "", listing: pick(d.listing, J.LISTING),
    heard: many(d.heard, J.HEARD).join(", "), notes: clean(d.notes, 2000), ourNotes: "",
  };
  if (!f.first || !f.last || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) || f.phone.replace(/\D/g, "").length < 10 || !work || !f.areas || !d.consent) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  const photo = dataUrl(d.photo, ["image/"], 1.5 * 1024 * 1024);
  const bg = d.bg && dataUrl(d.bg.data, ["application/pdf", "image/"], 2.6 * 1024 * 1024);
  const slug = `${f.first}-${f.last}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  f.photo = photo ? "Attached (see sheet link)" : d.photoLater ? "Sending later" : "None";
  if (bg) f.bgCopy = "Uploaded (in the email)";

  const key = process.env.RESEND_API_KEY || process.env.resend_api_key;
  if (!key) return Response.json({ ok: false, error: "not_configured" }, { status: 503 });

  // Google Sheet first, so the email can say whether the row landed.
  let sheet = "not set up yet (add JOIN_SHEET_WEBHOOK in Vercel)";
  const hook = process.env.JOIN_SHEET_WEBHOOK;
  if (hook) {
    try {
      const r = await fetch(hook, {
        method: "POST", headers: { "Content-Type": "text/plain" }, redirect: "follow",
        body: JSON.stringify({
          headers: J.SHEET_COLUMNS.map(([, h]) => h), row: J.SHEET_COLUMNS.map(([k]) => f[k] ?? ""),
          photoCol: J.SHEET_COLUMNS.findIndex(([k]) => k === "photo"),
          areas: f.areas ? f.areas.split(", ") : [], online, onlineTab: J.ONLINE_TAB,
          photo: photo ? { name: `${slug}.${ext(photo.mime)}`, mime: photo.mime, b64: photo.b64 } : null,
        }),
      });
      const out = await r.json().catch(() => ({}));
      sheet = out.ok ? "added" : `failed (${r.status} ${out.error || ""})`;
      if (!out.ok) console.error("join: sheet webhook failed", r.status, out);
    } catch (e) { sheet = "failed (could not reach the script)"; console.error("join: sheet webhook error", e); }
  }

  const rows = J.SHEET_COLUMNS.filter(([k]) => !["status", "ourNotes", "submitted"].includes(k)).map(([k, h]) => [h, f[k]]).filter(([, v]) => v);
  const html = `<h2>New notary application: ${esc(f.first)} ${esc(f.last)}</h2>
<p><b>${esc(work)}</b> · ${esc(f.areas)}${f.towns ? ` (${esc(f.towns)})` : ""}</p>
<p>Reply to this email to reach ${esc(f.first)}. Check the commission at the Texas SOS notary search before sending jobs. Google Sheet: ${esc(sheet)}.</p>
<table cellpadding="6" style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #ddd;vertical-align:top"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #ddd">${esc(v)}</td></tr>`).join("")}</table>`;
  const attachments = [];
  if (photo) attachments.push({ filename: `${slug}-headshot.${ext(photo.mime)}`, content: photo.b64 });
  if (bg) attachments.push({ filename: `${slug}-background-check.${ext(bg.mime)}`, content: bg.b64 });

  const ok = await send(key, {
    from: `Notary team <join@${FROM_DOMAIN}>`, to: [TO], reply_to: f.email,
    subject: `${maybeSpam ? "[Possible spam] " : ""}New notary application: ${f.first} ${f.last} · ${work} · ${f.areas}`,
    html, text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nGoogle Sheet: ${sheet}`, attachments,
  });
  if (!ok) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });

  if (!maybeSpam) await send(key, {
    from: `${SITE.name} <hello@${FROM_DOMAIN}>`, to: [f.email], reply_to: TO,
    subject: `We got your application, ${f.first}`,
    text: `Hi ${f.first},\n\nThanks for applying to join the ${SITE.name} notary team. We'll check your commission and reach out by text or email, usually within a few days.\n\n${f.photo === "Sending later" ? "When you're ready, reply to this email with a headshot or selfie.\n\n" : ""}${f.bgCopy === "Yes, I'll email it later" ? "You can reply to this email with a copy of your background check too.\n\n" : ""}Questions? Call or text ${SITE.phone} or reply to this email.\n\n${SITE.name}\n${SITE.url}`,
  });
  return Response.json({ ok: true });
}
