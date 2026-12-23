// Booking rules (Nicolette, Dec 23, 2026). Change them here.
import { SITE, PRICING } from "@/lib/site";

export const RULES = {
  noticeHours: 4,            // sooner than this: "call us"
  perSlot: 3,                // jobs at the same time in this site's area, in person and online together
  slotMinutes: 30,
  minutes: { mobile: 90, online: 30 },  // time held per job (in person includes the drive)
  firstStart: "06:00",
  lastStart: { mobile: "21:00", online: "21:30" },
  daysAhead: 30,
  depositCents: 2500,
  holdMinutes: 35,           // website: time kept while they pay (Stripe checkout closes after 31)
  phoneHoldHours: 24,        // phone bookings: time kept while they open the payment link
  offerAlertMinutes: 15,     // no notary has said yes: alert the owner
  notaryShare: 0.6,          // suggested notary pay, decided Nov 29; editable on every job
  witnesses: 2,              // assumed when the client asks us to bring witnesses
};
export const TZ = SITE.chatTimeZone || "America/New_York";
export const OWNER_EMAIL = process.env.JOBS_OWNER_EMAIL || SITE.email;

export const isProd = process.env.VERCEL_ENV === "production";
// Demo: a preview with no database. Sample data in memory, no emails, texts or money. Never on the live site.
export const isDemo = !process.env.DATABASE_URL && !isProd;
// Our own calendar replaces Calendly only when this is true. On the live site that takes OWN_BOOKING=1 in Vercel.
export const ownBooking = isProd ? process.env.OWN_BOOKING === "1" : true;

export const money = (c) => `$${((c || 0) / 100).toFixed((c || 0) % 100 ? 2 : 0)}`;
const cents = (t) => { const m = String(t || "").match(/\$(\d+(?:\.\d+)?)/); return m ? Math.round(Number(m[1]) * 100) : 0; };
const tier = (n) => cents((PRICING.find((p) => p.name === n) || {}).price);

// Suggested price from the site's own price list. The owner checks and can change it before the client sees it.
export function suggestPrice(j) {
  const lines = [];
  const bring = /provide witnesses/i.test(j.witnesses || "");
  if (j.kind === "online") {
    lines.push({ label: "Online notarization", cents: cents(SITE.onlinePrice || "$50") });
    const extra = Math.max(0, (parseInt(j.signers, 10) || 1) - 1);
    if (extra) lines.push({ label: `${extra} extra signer${extra > 1 ? "s" : ""}`, cents: extra * 1000 });
    if (bring) lines.push({ label: `${RULES.witnesses} online witnesses`, cents: RULES.witnesses * cents(SITE.witnessPrice?.online) });
  } else {
    const hrs = j.start_at ? (new Date(j.start_at) - new Date(j.created_at || Date.now())) / 36e5 : 24;
    const day = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(d));
    const same = j.start_at && day(j.start_at) === day(j.created_at || Date.now());
    const t = hrs < 1.5 ? "Emergency" : same ? "Same day" : hrs < 72 ? "Next day" : "Basic";
    lines.push({ label: `Mobile notary visit (${t.toLowerCase()})`, cents: tier(t) });
    if (bring) lines.push({ label: `${RULES.witnesses} witnesses`, cents: RULES.witnesses * cents(SITE.witnessPrice?.mobile) });
  }
  return { lines, total: lines.reduce((s, l) => s + l.cents, 0) };
}
