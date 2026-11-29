// Small Stripe client (no SDK needed). Uses STRIPE_SECRET_KEY. Without it the signing service runs in
// test mode: bookings are marked paid right away and payouts are recorded but no money moves.
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export const stripeOn = () => !!process.env.STRIPE_SECRET_KEY;

// Turns {a: 1, b: {c: 2}, d: ["x"]} into a=1&b[c]=2&d[0]=x, the form encoding Stripe expects.
function encode(obj, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") encode(Array.isArray(v) ? Object.fromEntries(v.map((x, i) => [i, x])) : v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

export async function stripe(path, params = null, { method, idempotencyKey } = {}) {
  const m = method || (params ? "POST" : "GET");
  const qs = m === "GET" && params ? `?${encode(params)}` : "";
  const res = await fetch(`https://api.stripe.com/v1/${path}${qs}`, {
    method: m,
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: m === "GET" ? undefined : encode(params || {}),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Stripe ${path}: ${data?.error?.message || res.status}`);
  return data;
}

// Checks the Stripe-Signature header on a webhook (STRIPE_WEBHOOK_SECRET). Returns the event or null.
export function verifyWebhook(raw, header) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !header) return null;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  const t = Number(parts.t);
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return null;
  const want = Buffer.from(createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex"));
  const ok = sigs.some((s) => { const got = Buffer.from(s); return got.length === want.length && timingSafeEqual(got, want); });
  if (!ok) return null;
  try { return JSON.parse(raw); } catch { return null; }
}
