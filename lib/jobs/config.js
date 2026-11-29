// Signing service settings. Prices come from the PRICING list in lib/site.js so the booking page
// always matches the pricing page. Change the notary share or alert timing here.
import { SITE, PRICING } from "@/lib/site";

const dollars = (text) => {
  const m = String(text || "").match(/\$(\d+(?:\.\d{2})?)/);
  return m ? Math.round(Number(m[1]) * 100) : null;
};

// One choice per row of the pricing page, in the same order.
const URGENCY_KEYS = ["standard", "next_day", "same_day", "emergency"];
export const URGENCIES = PRICING.slice(0, 4).map((p, i) => ({
  key: URGENCY_KEYS[i],
  label: `${p.name} (${p.when.toLowerCase()})`,
  cents: dollars(p.price),
})).filter((u) => u.cents);

export const SERVICES = [
  { key: "home", label: "Home, office or public place" },
  { key: "hospital", label: "Hospital or rehab center" },
  { key: "senior", label: "Nursing home or assisted living" },
  { key: "jail", label: "Jail or detention center", flatCents: 17500 },
  { key: "business", label: "Business or law firm signing" },
];

export const DOC_TYPES = [
  "Power of attorney",
  "Will, trust or healthcare directive",
  "Real estate or deed",
  "Affidavit or sworn statement",
  "Vehicle paperwork",
  "Travel consent letter",
  "Business or court document",
  "Something else",
];

export const JOBS = {
  site: SITE.name,
  state: SITE.region,
  stateName: { FL: "Florida", TX: "Texas" }[SITE.region] || SITE.region,
  witnessCents: 3000, // each witness we bring
  extraSignerCents: 0, // set above 0 to charge for each signer after the first
  notaryShare: 0.6, // notary gets 60% of the job price
  escalateMinutes: Number(process.env.JOBS_ESCALATE_MINUTES || 15), // no notary accepted in this time: alert the owner
  ownerEmail: process.env.JOBS_OWNER_EMAIL || "info@strattoncollective.org",
};

// Price in cents for a booking. Returns null for an unknown choice.
export function quote({ service, urgency, signers = 1, witnesses = 0 }) {
  const s = SERVICES.find((x) => x.key === service);
  const u = URGENCIES.find((x) => x.key === urgency);
  if (!s || !u) return null;
  const base = s.flatCents ?? u.cents;
  const total = base + witnesses * JOBS.witnessCents + Math.max(0, signers - 1) * JOBS.extraSignerCents;
  return { total, notary: Math.round(total * JOBS.notaryShare), base, service: s, urgency: u };
}

export const money = (cents) => `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`;

// Town names notaries can pick when they set their service area. Free text is allowed too.
export const normTown = (t) => String(t || "").toLowerCase().replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();
