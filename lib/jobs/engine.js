// The signing service engine: booking -> payment -> offer to local notaries -> first to accept gets it
// -> notary marks it done -> notary is paid their share through Stripe Connect.
import "server-only";
import { randomBytes } from "node:crypto";
import { q } from "@/lib/connect/db";
import { JOBS, money, normTown, SERVICES, URGENCIES } from "./config";
import { sendEmail } from "./email";
import { stripe, stripeOn } from "./stripe";

export const newId = (n = 9) => randomBytes(n).toString("base64url").replace(/[-_]/g, "x").slice(0, n + 3);
const serviceLabel = (k) => SERVICES.find((s) => s.key === k)?.label || k;
const urgencyLabel = (k) => URGENCIES.find((u) => u.key === k)?.label || k;

export async function getJob(id) {
  return (await q("SELECT * FROM jobs WHERE id = $1", [id]))[0] || null;
}

// What a notary sees before accepting: no customer name, phone or email.
export function jobSummary(j) {
  return [
    `${serviceLabel(j.service)} in ${j.town}`,
    `When: ${j.requested_time} · ${urgencyLabel(j.urgency)}`,
    `Documents: ${j.doc_type || "Not given"} · ${j.signers} signer${j.signers === 1 ? "" : "s"}${j.witnesses ? ` · bring ${j.witnesses} witness${j.witnesses === 1 ? "" : "es"}` : ""}`,
    `You earn: ${money(j.notary_cents)}`,
  ].join("\n");
}

function jobDetails(j) {
  return [
    jobSummary(j),
    `Address: ${j.address}`,
    `Customer: ${j.customer_name} · ${j.customer_phone} · ${j.customer_email}`,
    j.notes ? `Notes: ${j.notes}` : "",
  ].filter(Boolean).join("\n");
}

export async function createJob(f, quoteResult) {
  const id = newId();
  await q(
    `INSERT INTO jobs (id, site, state, service, urgency, town, address, requested_time, signers, witnesses, doc_type, notes,
       customer_name, customer_email, customer_phone, price_cents, notary_cents, test_mode)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)`,
    [id, JOBS.site, JOBS.state, f.service, f.urgency, f.town, f.address, f.requestedTime, f.signers, f.witnesses, f.docType, f.notes,
      f.name, f.email, f.phone, quoteResult.total, quoteResult.notary, !stripeOn()]
  );
  return getJob(id);
}

// Called from the Stripe webhook, the thank-you page, or right away in test mode. Safe to call twice.
export async function markPaid(id, { session = null, charge = null } = {}, origin) {
  const rows = await q(
    `UPDATE jobs SET paid = TRUE, stripe_session = COALESCE($2, stripe_session), stripe_charge = COALESCE($3, stripe_charge), updated_at = now()
     WHERE id = $1 AND paid = FALSE RETURNING *`,
    [id, session, charge]
  );
  if (!rows[0]) return getJob(id); // already handled
  const j = rows[0];
  await sendEmail({
    to: j.customer_email,
    replyTo: JOBS.ownerEmail,
    subject: `Your notary appointment is booked (${money(j.price_cents)})`,
    text: `Hi ${j.customer_name},\n\nThanks for booking with ${JOBS.site}. We received your payment of ${money(j.price_cents)}.\n\n${serviceLabel(j.service)} in ${j.town}\nWhen: ${j.requested_time}\nAddress: ${j.address}\n\nWe are matching you with a local commissioned notary now. You will get another email with your notary's name as soon as they accept.\n\nPlease have a valid government photo ID for every signer, and do not sign your documents before the notary arrives.\n\nQuestions? Reply to this email.\n\n${JOBS.site}`,
  });
  await dispatch(j, origin);
  return getJob(id);
}

// Offers the job to every notary who covers this state and town. Nobody covers it: alert the owner.
export async function dispatch(j, origin) {
  const town = normTown(j.town);
  const notaries = (await q(
    "SELECT id, name, email, towns FROM notaries WHERE password_hash IS NOT NULL AND $1 = ANY(string_to_array(states, ','))",
    [j.state]
  )).filter((n) => {
    const list = String(n.towns || "*").split(",").map(normTown).filter(Boolean);
    return list.includes("*") || list.includes(town) || String(n.towns || "").trim() === "*";
  });

  if (!notaries.length) {
    await q("UPDATE jobs SET status = 'unassigned', updated_at = now() WHERE id = $1", [j.id]);
    await sendEmail({
      to: JOBS.ownerEmail,
      subject: `No notary covers ${j.town}: new paid job needs a notary`,
      text: `A customer booked and paid, but no notary in the system covers ${j.town}, ${j.state}.\n\n${jobDetails(j)}\n\nFind a notary, add them at ${origin}/notary-portal/team with ${j.town} in their towns, then open this link to send them the job:\n${origin}/notary-portal/jobs?job=${j.id}`,
    });
    return { offered: 0 };
  }

  for (const n of notaries) {
    const token = newId(18);
    const ins = await q(
      "INSERT INTO job_offers (job_id, notary_id, token) VALUES ($1,$2,$3) ON CONFLICT (job_id, notary_id) DO NOTHING RETURNING token",
      [j.id, n.id, token]
    );
    if (!ins[0]) continue; // already offered to this notary
    await sendEmail({
      to: n.email,
      subject: `New signing in ${j.town}: ${money(j.notary_cents)} for you`,
      text: `Hi ${n.name},\n\nA new signing is available. First notary to accept gets it.\n\n${jobSummary(j)}\n\nAccept or pass here:\n${origin}/notary-portal/offer?token=${token}\n\nThe customer's name, address and phone show after you accept.`,
    });
  }
  await q("UPDATE jobs SET status = 'offered', offered_at = COALESCE(offered_at, now()), updated_at = now() WHERE id = $1 AND status IN ('pending_payment','unassigned','offered')", [j.id]);
  return { offered: notaries.length };
}

// First notary to accept wins. Returns the job, or null if someone else already took it.
export async function acceptJob(jobId, notaryId) {
  const rows = await q(
    `UPDATE jobs SET notary_id = $2, status = 'assigned', accepted_at = now(), updated_at = now()
     WHERE id = $1 AND status IN ('offered','unassigned') AND notary_id IS NULL AND paid = TRUE RETURNING *`,
    [jobId, notaryId]
  );
  const j = rows[0];
  if (!j) return null;
  const n = (await q("SELECT name, email, phone FROM notaries WHERE id = $1", [notaryId]))[0];
  await sendEmail({
    to: n.email,
    subject: `You got the ${j.town} signing: details inside`,
    text: `Hi ${n.name},\n\nThe signing is yours.\n\n${jobDetails(j)}\n\nPlease contact the customer to confirm the time. When the signing is done, mark it done in the portal and your ${money(j.notary_cents)} is sent to your Stripe account.\n\nPortal: open the Jobs section after signing in.`,
  });
  await sendEmail({
    to: j.customer_email,
    replyTo: JOBS.ownerEmail,
    subject: `Your notary is ${n.name}`,
    text: `Hi ${j.customer_name},\n\nGood news: ${n.name}, a commissioned ${JOBS.stateName} notary, accepted your appointment and will contact you to confirm the time.\n\nWhen: ${j.requested_time}\nAddress: ${j.address}\n\nPlease have a valid government photo ID for every signer.\n\n${JOBS.site}`,
  });
  return j;
}

export async function declineOffer(jobId, notaryId) {
  await q("UPDATE job_offers SET declined_at = now() WHERE job_id = $1 AND notary_id = $2", [jobId, notaryId]);
}

export async function completeJob(jobId, notaryId) {
  const rows = await q(
    `UPDATE jobs SET status = 'completed', completed_at = now(), payout_status = 'due', updated_at = now()
     WHERE id = $1 AND notary_id = $2 AND status = 'assigned' RETURNING *`,
    [jobId, notaryId]
  );
  if (!rows[0]) return null;
  await payout(rows[0]);
  return getJob(jobId);
}

// Sends the notary's share. In test mode, records it as paid. No Stripe account yet: waits until they set one up.
export async function payout(j) {
  if (j.payout_status !== "due") return j.payout_status;
  if (!stripeOn() || j.test_mode) {
    await q("UPDATE jobs SET payout_status = 'paid_test', updated_at = now() WHERE id = $1", [j.id]);
    return "paid_test";
  }
  const n = (await q("SELECT stripe_account, payouts_ready, email, name FROM notaries WHERE id = $1", [j.notary_id]))[0];
  if (!n?.stripe_account || !n.payouts_ready) {
    await q("UPDATE jobs SET payout_status = 'waiting_on_notary_stripe', updated_at = now() WHERE id = $1", [j.id]);
    await sendEmail({
      to: n.email,
      subject: `Set up payouts to receive ${money(j.notary_cents)}`,
      text: `Hi ${n.name},\n\nYour ${j.town} signing is marked done. To receive your ${money(j.notary_cents)}, sign in to the notary portal and click "Set up payouts". It takes about 5 minutes with Stripe, and every payment waiting for you is sent as soon as you finish.`,
    });
    return "waiting_on_notary_stripe";
  }
  try {
    const t = await stripe("transfers", {
      amount: j.notary_cents,
      currency: "usd",
      destination: n.stripe_account,
      transfer_group: j.id,
      ...(j.stripe_charge ? { source_transaction: j.stripe_charge } : {}),
      description: `${JOBS.site} signing ${j.id} in ${j.town}`,
      metadata: { job_id: j.id },
    }, { idempotencyKey: `payout-${j.id}` });
    await q("UPDATE jobs SET payout_status = 'paid', stripe_transfer = $2, updated_at = now() WHERE id = $1", [j.id, t.id]);
    return "paid";
  } catch (e) {
    console.error("Payout failed", j.id, e.message);
    await q("UPDATE jobs SET payout_status = 'failed', updated_at = now() WHERE id = $1", [j.id]);
    await sendEmail({ to: JOBS.ownerEmail, subject: `Payout failed for job ${j.id}`, text: `Stripe said: ${e.message}\n\nNotary: ${n.name}\nAmount: ${money(j.notary_cents)}\nRetry from the jobs board once fixed.` });
    return "failed";
  }
}

// After a notary finishes Stripe setup, pay everything that was waiting for them.
export async function payWaiting(notaryId) {
  const due = await q("SELECT * FROM jobs WHERE notary_id = $1 AND payout_status IN ('waiting_on_notary_stripe','failed')", [notaryId]);
  for (const j of due) {
    await q("UPDATE jobs SET payout_status = 'due' WHERE id = $1", [j.id]);
    await payout({ ...j, payout_status: "due" });
  }
  return due.length;
}

// No one accepted within JOBS.escalateMinutes: tell the owner once. Run by the cron route and on portal activity.
export async function escalate(origin) {
  const late = await q(
    `UPDATE jobs SET escalated_at = now() WHERE status = 'offered' AND notary_id IS NULL AND escalated_at IS NULL
       AND offered_at < now() - ($1 || ' minutes')::interval RETURNING *`,
    [String(JOBS.escalateMinutes)]
  );
  for (const j of late) {
    const offers = await q("SELECT n.name, o.declined_at FROM job_offers o JOIN notaries n ON n.id = o.notary_id WHERE o.job_id = $1", [j.id]);
    await sendEmail({
      to: JOBS.ownerEmail,
      subject: `No notary has accepted the ${j.town} job after ${JOBS.escalateMinutes} minutes`,
      text: `${jobDetails(j)}\n\nOffered to: ${offers.map((o) => `${o.name}${o.declined_at ? " (passed)" : ""}`).join(", ") || "nobody"}\n\nAdd or call a notary, then open:\n${origin}/notary-portal/jobs?job=${j.id}`,
    });
  }
  return late.length;
}
