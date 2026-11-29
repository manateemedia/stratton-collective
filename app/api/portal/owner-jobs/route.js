import { q } from "@/lib/connect/db";
import { safeEqual } from "@/lib/connect/auth";
import { json, sameOrigin } from "@/lib/connect/http";
import { dispatch, getJob, payout } from "@/lib/jobs/engine";

export const dynamic = "force-dynamic";

// Owner jobs board. Protected by the same owner key as adding notaries (PORTAL_ADMIN_KEY).
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const body = await req.json().catch(() => ({}));
  const key = process.env.PORTAL_ADMIN_KEY || (process.env.NODE_ENV !== "production" ? "dev-admin-key" : "");
  if (!key || !safeEqual(body.adminKey, key)) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: "That owner key is not right." }, 401);
  }
  const origin = new URL(req.url).origin;
  const id = String(body.id || "");

  if (body.action === "resend") {
    const j = await getJob(id);
    if (!j || !j.paid || j.notary_id) return json({ error: "Only paid jobs with no notary can be re-sent." }, 400);
    const r = await dispatch(j, origin);
    return json({ ok: true, offered: r.offered });
  }
  if (body.action === "retry_payout") {
    const j = await getJob(id);
    if (!j || !["failed", "waiting_on_notary_stripe"].includes(j.payout_status)) return json({ error: "Nothing to retry." }, 400);
    await q("UPDATE jobs SET payout_status = 'due' WHERE id = $1", [id]);
    return json({ ok: true, result: await payout({ ...j, payout_status: "due" }) });
  }
  if (body.action === "cancel") {
    await q("UPDATE jobs SET status = 'cancelled', updated_at = now() WHERE id = $1 AND status <> 'completed'", [id]);
    return json({ ok: true });
  }

  const jobs = await q(
    `SELECT j.id, j.site, j.state, j.town, j.requested_time, j.customer_name, j.customer_phone, j.price_cents, j.notary_cents,
            j.status, j.paid, j.payout_status, j.test_mode, j.created_at, n.name AS notary_name,
            (SELECT count(*) FROM job_offers o WHERE o.job_id = j.id)::int AS offers
     FROM jobs j LEFT JOIN notaries n ON n.id = j.notary_id
     ORDER BY j.created_at DESC LIMIT 100`
  );
  const notaries = await q("SELECT id, name, email, states, towns, payouts_ready, password_hash IS NOT NULL AS active FROM notaries ORDER BY name");
  return json({ jobs, notaries });
}
