import { q } from "@/lib/connect/db";
import { json, sameOrigin } from "@/lib/connect/http";
import { acceptJob, declineOffer } from "@/lib/jobs/engine";

export const dynamic = "force-dynamic";

// A notary accepts or passes straight from the link in their offer email (no sign-in needed; the token is theirs alone).
export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: "Bad request" }, 403);
  const body = await req.json().catch(() => ({}));
  const offer = (await q("SELECT job_id, notary_id FROM job_offers WHERE token = $1", [String(body.token || "")]))[0];
  if (!offer) return json({ error: "That offer link is not valid." }, 404);
  if (body.action === "decline") {
    await declineOffer(offer.job_id, offer.notary_id);
    return json({ ok: true, result: "declined" });
  }
  const job = await acceptJob(offer.job_id, offer.notary_id);
  if (!job) return json({ error: "Sorry, another notary already accepted this signing." }, 409);
  return json({ ok: true, result: "accepted" });
}
