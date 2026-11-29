import { verifyWebhook, stripe } from "@/lib/jobs/stripe";
import { markPaid, payWaiting } from "@/lib/jobs/engine";
import { q } from "@/lib/connect/db";

export const dynamic = "force-dynamic";

// Stripe webhook. Events to send: checkout.session.completed, account.updated (Connect, for notary payouts).
// URL: https://<site>/api/stripe/webhook  Secret: STRIPE_WEBHOOK_SECRET.
export async function POST(req) {
  const raw = await req.text();
  const event = verifyWebhook(raw, req.headers.get("stripe-signature"));
  if (!event) return new Response("Bad signature", { status: 400 });
  const origin = new URL(req.url).origin;

  if (event.type === "checkout.session.completed") {
    const s = event.data.object;
    const jobId = s.metadata?.job_id || s.client_reference_id;
    if (jobId && s.payment_status === "paid") {
      let charge = null;
      if (s.payment_intent) {
        const pi = await stripe(`payment_intents/${s.payment_intent}`);
        charge = pi.latest_charge || null;
      }
      await markPaid(jobId, { session: s.id, charge }, origin);
    }
  }

  if (event.type === "account.updated") {
    const a = event.data.object;
    const rows = await q("UPDATE notaries SET payouts_ready = $2 WHERE stripe_account = $1 RETURNING id", [a.id, !!a.payouts_enabled]);
    if (rows[0] && a.payouts_enabled) await payWaiting(rows[0].id);
  }

  return new Response("ok");
}
