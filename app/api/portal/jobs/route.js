import { q } from "@/lib/connect/db";
import { currentNotary } from "@/lib/connect/auth";
import { json, sameOrigin } from "@/lib/connect/http";
import { acceptJob, declineOffer, completeJob, escalate, jobSummary } from "@/lib/jobs/engine";
import { stripeOn } from "@/lib/jobs/stripe";

export const dynamic = "force-dynamic";

// The Jobs section of the notary portal: open offers, my signings, payout status.
export async function GET(req) {
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  escalate(new URL(req.url).origin).catch(() => {});
  const offers = await q(
    `SELECT j.id, j.town, j.requested_time, j.notary_cents, j.service, j.urgency, j.signers, j.witnesses, j.doc_type, j.created_at
     FROM job_offers o JOIN jobs j ON j.id = o.job_id
     WHERE o.notary_id = $1 AND o.declined_at IS NULL AND j.status = 'offered' AND j.notary_id IS NULL
     ORDER BY j.created_at DESC LIMIT 30`,
    [me.id]
  );
  const mine = await q(
    `SELECT id, town, address, requested_time, notary_cents, service, urgency, signers, witnesses, doc_type, notes,
            customer_name, customer_phone, customer_email, status, payout_status, completed_at, created_at
     FROM jobs WHERE notary_id = $1 ORDER BY (status = 'assigned') DESC, created_at DESC LIMIT 50`,
    [me.id]
  );
  const acct = (await q("SELECT towns, stripe_account, payouts_ready FROM notaries WHERE id = $1", [me.id]))[0];
  return json({
    offers: offers.map((j) => ({ ...j, summary: jobSummary(j) })),
    mine,
    towns: acct.towns,
    payouts: { live: stripeOn(), started: !!acct.stripe_account, ready: !!acct.payouts_ready },
  });
}

export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const me = await currentNotary();
  if (!me) return json({ error: "Signed out" }, 401);
  const { action, id } = await req.json().catch(() => ({}));
  const jobId = String(id || "");
  if (action === "accept") {
    const offered = await q("SELECT 1 FROM job_offers WHERE job_id = $1 AND notary_id = $2", [jobId, me.id]);
    if (!offered[0]) return json({ error: "That signing was not offered to you." }, 403);
    return (await acceptJob(jobId, me.id)) ? json({ ok: true }) : json({ error: "Another notary already accepted this signing." }, 409);
  }
  if (action === "decline") { await declineOffer(jobId, me.id); return json({ ok: true }); }
  if (action === "complete") {
    return (await completeJob(jobId, me.id)) ? json({ ok: true }) : json({ error: "That signing is not open, or it is not yours." }, 400);
  }
  return json({ error: "Unknown action" }, 400);
}
