// Small Stripe client. API version and browser script (components/booking/PayBox.jsx) are pinned to the same
// release family, because the names for embedded checkout differ between releases.
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { isDemo } from "./config";

const API = process.env.STRIPE_API_BASE || "https://api.stripe.com";
export const stripeOn = () => !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_PUBLISHABLE_KEY;
// Practice payments are only possible on a preview or a computer, never on the live site.
export const practicePay = () => !stripeOn() && (isDemo || process.env.VERCEL_ENV === "preview");

function encode(obj, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") encode(v, key, out); else out.append(key, String(v));
  }
  return out;
}
export async function stripe(path, params, { idempotencyKey } = {}) {
  const res = await fetch(`${API}/v1/${path}`, {
    method: params ? "POST" : "GET",
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Stripe-Version": "2025-03-31.basil", "Content-Type": "application/x-www-form-urlencoded", ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}) },
    body: params ? encode(params) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data?.error?.message || `Stripe ${res.status}`), { type: data?.error?.type });
  return data;
}
export function verifyWebhook(raw, header) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !header) return null;
  const t = Number((header.match(/(?:^|,)t=(\d+)/) || [])[1]);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return null;
  const want = Buffer.from(createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex"));
  const ok = header.split(",").filter((p) => p.startsWith("v1=")).some((p) => { const g = Buffer.from(p.slice(3)); return g.length === want.length && timingSafeEqual(g, want); });
  try { return ok ? JSON.parse(raw) : null; } catch { return null; }
}
