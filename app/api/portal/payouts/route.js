import { q } from "@/lib/connect/db";
import { currentNotary } from "@/lib/connect/auth";
import { json, sameOrigin } from "@/lib/connect/http";
import { stripe, stripeOn } from "@/lib/jobs/stripe";
import { payWaiting } from "@/lib/jobs/engine";

export const dynamic = "force-dynamic";

// POST: start or continue Stripe payout setup (Stripe Connect Express). Returns the Stripe onboarding link.
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  if (!stripeOn()) return json({ error: "Payouts are in test mode. Stripe is not connected yet." }, 400);
  const origin = new URL(req.url).origin;
  let acct = (await q("SELECT stripe_account FROM notaries WHERE id = $1", [me.id]))[0]?.stripe_account;
  if (!acct) {
    const a = await stripe("accounts", {
      type: "express",
      country: "US",
      email: me.email,
      business_type: "individual",
      capabilities: { transfers: { requested: true } },
      business_profile: { product_description: "Mobile notary signings", mcc: "7399" },
      metadata: { notary_id: me.id },
    }, { idempotencyKey: `acct-${me.id}` });
    acct = a.id;
    await q("UPDATE notaries SET stripe_account = $2 WHERE id = $1", [me.id, acct]);
  }
  const link = await stripe("account_links", {
    account: acct,
    type: "account_onboarding",
    refresh_url: `${origin}/notary-portal?payouts=retry`,
    return_url: `${origin}/notary-portal?payouts=done`,
  });
  return json({ ok: true, url: link.url });
}

// GET: after returning from Stripe, check whether payouts are switched on and pay anything waiting.
export async function GET() {
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  const row = (await q("SELECT stripe_account FROM notaries WHERE id = $1", [me.id]))[0];
  if (!stripeOn() || !row?.stripe_account) return json({ ready: false });
  const a = await stripe(`accounts/${row.stripe_account}`);
  await q("UPDATE notaries SET payouts_ready = $2 WHERE id = $1", [me.id, !!a.payouts_enabled]);
  const paid = a.payouts_enabled ? await payWaiting(me.id) : 0;
  return json({ ready: !!a.payouts_enabled, paid });
}
