// One job from first question to paid. Every step is a single conditional update, so a double tap or two
// people acting at once cannot run a step twice.
import "server-only";
import { randomBytes } from "node:crypto";
import { SITE } from "@/lib/site";
import { q, tx } from "./db";
import { RULES, OWNER_EMAIL, money, suggestPrice } from "./config";
import { fmtWhen, isOpen, openDays, validStart } from "./time";
import { say } from "./messages";
import { stripe, stripeOn, practicePay } from "./stripe";
import { CONSENT } from "./consent";

export class Oops extends Error {}
const id = (n) => randomBytes(n).toString("hex");
const LIVE = "('hold','booked','assigned','confirmed','on_the_way')";
const first = (n) => String(n || "").trim().split(/\s+/)[0] || "there";
const cityOf = (a) => String(a || "").split(",").map((x) => x.trim()).filter(Boolean).pop() || "";
export const placeOf = (j) => (j.kind === "online" ? "Online by video" : cityOf(j.address) || SITE.city);
const link = (o, j) => `${o}/b/${j.token}`;
const owner = { email: OWNER_EMAIL };

export const getJob = async (jobId) => (await q("SELECT * FROM bk_jobs WHERE id = $1", [jobId]))[0] || null;
export const byToken = async (t) => (await q("SELECT * FROM bk_jobs WHERE token = $1", [String(t || "")]))[0] || null;
const notaryOf = async (nid) => (nid ? (await q("SELECT * FROM bk_notaries WHERE id = $1", [nid]))[0] : null);

async function busy(run, except = "") {
  const rows = await run(`SELECT start_at, minutes FROM bk_jobs WHERE site = $1 AND id <> $2 AND start_at > now() - interval '1 day' AND (status IN ('booked','assigned','confirmed','on_the_way') OR (status = 'hold' AND hold_until > now()))`, [SITE.name, except]);
  return rows.map((r) => { const s = new Date(r.start_at).getTime(); return { start: s, end: s + r.minutes * 6e4 }; });
}
export const days = async (kind, except) => openDays(kind, await busy(q, except));

const FIELDS = ["kind", "name", "email", "phone", "doc", "pages", "printed", "witnesses", "signers", "address", "when_pref", "notes", "page"];
// Saves quiz answers as they come in. Only a job that is still a lead can be changed this way.
export async function saveLead(jobId, a) {
  const v = FIELDS.map((f) => a[f] || (["kind", "name", "email", "phone"].includes(f) ? "" : null));
  const r = await q(
    `INSERT INTO bk_jobs (id, token, site, ${FIELDS.join(",")}) VALUES ($1,$2,$3,${FIELDS.map((_, i) => `$${i + 4}`).join(",")})
     ON CONFLICT (id) DO UPDATE SET ${FIELDS.map((f) => `${f} = EXCLUDED.${f}`).join(",")}, updated_at = now() WHERE bk_jobs.status = 'lead' RETURNING id`,
    [jobId, id(16), SITE.name, ...v]);
  return !!r[0];
}

// Holds a time. The lock makes two people booking the last opening at the same second take turns.
export async function hold(jobId, startIso, { anyTime = false, minutes = RULES.holdMinutes } = {}) {
  return tx(async (run) => {
    await run("SELECT pg_advisory_xact_lock(hashtext($1))", [`bk:${SITE.name}`]);
    const j = (await run("SELECT * FROM bk_jobs WHERE id = $1", [jobId]))[0];
    if (!j || !["lead", "hold"].includes(j.status)) throw new Oops("This booking is already finished. Start a new one to book again.");
    const start = new Date(startIso);
    if (Number.isNaN(+start)) throw new Oops("Pick a time.");
    if (!anyTime) {
      if (!validStart(startIso, j.kind)) throw new Oops(`That time is too soon to book online. Please call us at ${SITE.phone}.`);
      if (!isOpen(+start, j.kind, await busy(run, jobId))) throw new Oops("Someone just took that time. Please pick another.");
    }
    return (await run(
      `UPDATE bk_jobs SET status = 'hold', start_at = $2, minutes = $3, hold_until = now() + ($4 || ' minutes')::interval, updated_at = now() WHERE id = $1 RETURNING *`,
      [jobId, start.toISOString(), RULES.minutes[j.kind] || 90, String(minutes)]))[0];
  });
}

// Booking is final: after the $25 booking fee, or right away if the owner skipped the fee.
export async function book(jobId, { paidCents = 0, session = null, customer = null, pm = null } = {}, origin) {
  const r = (await q(
    `UPDATE bk_jobs SET status = 'booked', hold_until = NULL, deposit_cents = $2, deposit_paid_at = CASE WHEN $2::int > 0 THEN now() END,
       pay_status = CASE WHEN $2::int > 0 THEN 'deposit' ELSE 'none' END, deposit_session = COALESCE($3, deposit_session), stripe_customer = $4, stripe_pm = $5, updated_at = now()
     WHERE id = $1 AND status IN ('lead','hold') RETURNING *`, [jobId, paidCents, session, customer, pm]))[0];
  if (!r) {
    const j = await getJob(jobId);
    if (j && paidCents && j.deposit_session !== session) await say(jobId, "owner", owner, { subject: `Check a payment: ${j.name}`, body: `${j.name} paid ${money(paidCents)}, but this job is already ${j.status}. Look at it in Stripe and refund it if it is a duplicate.\n\n${origin}/desk?job=${jobId}` });
    return j;
  }
  const full = !isOpenIgnoringNotice(r, await busy(q, r.id));
  await say(r.id, "client", r, {
    subject: `You're booked: ${fmtWhen(r.start_at)}`,
    body: `Hi ${first(r.name)},\n\nYou're booked with ${SITE.name}.\n\nWhen: ${fmtWhen(r.start_at)}\nWhere: ${r.kind === "online" ? "Online by video" : r.address}\nDocuments: ${r.doc || "not given"}\n${paidCents ? `Booking fee paid: ${money(paidCents)}. It goes toward your total.\n` : ""}\nNext, we'll send your final price to confirm.\n\nHave a valid government photo ID ready for every signer, and please don't sign anything before the notary is with you.\n\nSee, move or cancel your appointment:\n${link(origin, r)}\n\n${SITE.name}\n${SITE.phone}`,
    sms: `${SITE.name}: You're booked for ${fmtWhen(r.start_at)}. We'll text your final price next. Details: ${link(origin, r)} Reply STOP to opt out.`,
  });
  await say(r.id, "owner", owner, {
    subject: `New booking: ${r.name}, ${placeOf(r)}, ${fmtWhen(r.start_at)}`,
    body: `${full ? "HEADS UP: this makes more jobs at this time than your limit.\n\n" : ""}${r.name}\n${r.phone}\n${r.email}\n${r.kind === "online" ? "Online" : r.address}\n${fmtWhen(r.start_at)}\n${r.doc || ""}\n\nSuggested price: ${money(suggestPrice(r).total)}\nApprove the price and pick a notary:\n${origin}/desk?job=${r.id}`,
  });
  return r;
}
const isOpenIgnoringNotice = (j, others) => isOpen(+new Date(j.start_at), j.kind, others, 0);

export async function sendPrice(jobId, cents, origin) {
  if (!(cents >= 0 && cents <= 1000000)) throw new Oops("Enter the price.");
  const j = (await q("UPDATE bk_jobs SET price_cents = $2, price_status = 'sent', approved_cents = NULL, updated_at = now() WHERE id = $1 AND status IN ('booked','assigned','confirmed') RETURNING *", [jobId, cents]))[0];
  if (!j) throw new Oops("The price can be sent once the job is booked and before the signing starts.");
  const paid = j.deposit_paid_at ? j.deposit_cents : 0;
  const due = Math.max(0, cents - paid);
  await say(j.id, "client", j, {
    subject: `Your final price: ${money(cents)}`,
    body: `Hi ${first(j.name)},\n\nYour total for ${fmtWhen(j.start_at)} is ${money(cents)}.\n${paid ? `You already paid ${money(paid)}, so ${money(due)} is due after your appointment.\n` : ""}\nPlease tap to confirm it's okay:\n${link(origin, j)}\n\nQuestions? Reply here or call ${SITE.phone}.\n\n${SITE.name}`,
    sms: `${SITE.name}: Your total is ${money(cents)}${paid ? `, and ${money(due)} is due after your appointment` : ""}. Please confirm it's okay: ${link(origin, j)}`,
  });
}
export async function approvePrice(j, cents, origin) {
  const r = (await q("UPDATE bk_jobs SET price_status = 'approved', approved_cents = price_cents, updated_at = now() WHERE id = $1 AND price_status = 'sent' AND price_cents = $2 RETURNING *", [j.id, cents]))[0];
  if (!r) throw new Oops("The price changed. Please look at the new one.");
  await say(r.id, "owner", owner, { subject: `Price approved: ${r.name}, ${money(r.approved_cents)}`, body: `${r.name} approved ${money(r.approved_cents)}.\n\n${origin}/desk?job=${r.id}` });
}

export const jobLine = (j) => `${j.kind === "online" ? "Online signing" : `Signing in ${cityOf(j.address)}`}, ${fmtWhen(j.start_at)}`;
// What a notary sees before saying yes: no name, phone, email or street address.
export const teaser = (j) => ({ line: jobLine(j), doc: j.doc, pages: j.pages, signers: j.signers, witnesses: j.witnesses, printed: j.printed, pay: j.notary_cents });

export async function offer(jobId, notaryIds, payCents, origin) {
  if (!(payCents > 0 && payCents <= 1000000)) throw new Oops("Enter what the notary earns.");
  const list = notaryIds.length ? await q("SELECT * FROM bk_notaries WHERE active AND id = ANY($1::int[])", [notaryIds]) : [];
  if (!list.length) throw new Oops("Pick at least one notary.");
  const j = (await q("UPDATE bk_jobs SET notary_cents = $2, offered_at = now(), alerted_at = NULL, updated_at = now() WHERE id = $1 AND status = 'booked' AND notary_id IS NULL RETURNING *", [jobId, payCents]))[0];
  if (!j) throw new Oops("This job already has a notary, or it isn't booked yet.");
  for (const n of list) {
    const o = (await q("INSERT INTO bk_offers (job_id, notary_id, token) VALUES ($1,$2,$3) ON CONFLICT (job_id, notary_id) DO UPDATE SET passed_at = NULL, created_at = now() RETURNING token", [j.id, n.id, id(20)]))[0];
    const url = `${origin}/notary-jobs/${o.token}`;
    await say(j.id, "notary", n, {
      subject: `Can you take this? ${jobLine(j)}`,
      body: `Hi ${first(n.name)},\n\n${jobLine(j)}\nDocuments: ${j.doc || "not given"}\nSigners: ${j.signers || "1"}\nYou earn: ${money(payCents)}\n\nAccept or pass:\n${url}\n\nThe client's name, phone and address show once you accept.`,
      sms: `${SITE.name}: ${jobLine(j)}. You earn ${money(payCents)}. Accept or pass: ${url}`,
    });
  }
  return list.length;
}
export async function accept(jobId, notaryId, origin) {
  const j = (await q(
    `UPDATE bk_jobs SET notary_id = $2, status = 'assigned', updated_at = now() WHERE id = $1 AND status = 'booked' AND notary_id IS NULL
       AND EXISTS (SELECT 1 FROM bk_offers o JOIN bk_notaries n ON n.id = o.notary_id WHERE o.job_id = $1 AND o.notary_id = $2 AND n.active) RETURNING *`, [jobId, notaryId]))[0];
  if (!j) throw new Oops("Sorry, this job is no longer available.");
  const n = await notaryOf(notaryId);
  const tok = (await q("SELECT token FROM bk_offers WHERE job_id = $1 AND notary_id = $2", [jobId, notaryId]))[0].token;
  await say(j.id, "notary", n, {
    subject: `It's yours: ${jobLine(j)}`,
    body: `Hi ${first(n.name)},\n\nThe job is yours.\n\n${jobLine(j)}\nClient: ${j.name}\nPhone: ${j.phone}\n${j.kind === "online" ? "" : `Address: ${j.address}\n`}Documents: ${j.doc || "not given"}\n\nPlease text the client to introduce yourself and confirm, then tap "Confirmed with client" here:\n${origin}/notary-jobs/${tok}`,
    sms: `${SITE.name}: The job is yours. Please text the client to introduce yourself, then tap Confirmed: ${origin}/notary-jobs/${tok}`,
  });
  await say(j.id, "client", j, {
    subject: `Your notary is ${first(n.name)}`,
    body: `Hi ${first(j.name)},\n\n${first(n.name)} will be your notary on ${fmtWhen(j.start_at)} and will reach out to introduce themselves and confirm.\n\nYour appointment:\n${link(origin, j)}\n\n${SITE.name}\n${SITE.phone}`,
    sms: `${SITE.name}: ${first(n.name)} will be your notary on ${fmtWhen(j.start_at)} and will text you to confirm.`,
  });
  await say(j.id, "owner", owner, { subject: `${n.name} accepted: ${j.name}`, body: `${n.name} accepted ${j.name}, ${jobLine(j)}.\n\n${origin}/desk?job=${j.id}` });
}
export async function pass(jobId, notaryId, origin) {
  const r = await q("UPDATE bk_offers o SET passed_at = now() FROM bk_jobs j WHERE o.job_id = $1 AND o.notary_id = $2 AND o.passed_at IS NULL AND j.id = o.job_id AND j.notary_id IS NULL RETURNING o.job_id", [jobId, notaryId]);
  if (!r[0]) return;
  const left = (await q("SELECT count(*)::int AS n FROM bk_offers WHERE job_id = $1 AND passed_at IS NULL", [jobId]))[0].n;
  const [j, n] = [await getJob(jobId), await notaryOf(notaryId)];
  if (!left) await say(jobId, "owner", owner, { subject: `Needs a notary: ${jobLine(j)}`, body: `${n.name} passed, and nobody else has this offer.\n\nPick another notary:\n${origin}/desk?job=${jobId}` });
}
const NEXT = { confirmed: ["assigned"], on_the_way: ["assigned", "confirmed"] };
export async function progress(jobId, notaryId, to) {
  if (!NEXT[to]) throw new Oops("Unknown step.");
  const j = (await q("UPDATE bk_jobs SET status = $3, updated_at = now() WHERE id = $1 AND notary_id = $2 AND status = ANY($4::text[]) RETURNING *", [jobId, notaryId, to, NEXT[to]]))[0];
  if (!j) throw new Oops("That step was already done.");
  const n = await notaryOf(notaryId);
  if (to === "on_the_way" && j.kind !== "online") await say(j.id, "client", j, { subject: "Your notary is on the way", body: `Hi ${first(j.name)},\n\n${first(n.name)} is on the way. Please have your photo ID ready.\n\n${SITE.name}`, sms: `${SITE.name}: ${first(n.name)} is on the way. Please have your photo ID ready.` });
}
// The notary's report. Same as planned and price already approved: the balance is collected right away.
// Anything different, or no approved price: it waits for the owner.
export async function done(jobId, notaryId, rep, origin) {
  const report = { acts: Math.max(0, Math.min(200, parseInt(rep.acts, 10) || 0)), witnesses: Math.max(0, Math.min(10, parseInt(rep.witnesses, 10) || 0)), asPlanned: rep.asPlanned === true, note: String(rep.note || "").slice(0, 1000) };
  if (!report.acts) throw new Oops("How many notarizations did you do?");
  if (!report.asPlanned && !report.note.trim()) throw new Oops("Please say what was different.");
  const j = (await q("UPDATE bk_jobs SET status = 'done', report = $3::jsonb, pay_status = 'review', updated_at = now() WHERE id = $1 AND notary_id = $2 AND status IN ('assigned','confirmed','on_the_way') RETURNING *", [jobId, notaryId, report]))[0];
  if (!j) throw new Oops("This job was already finished.");
  const n = await notaryOf(notaryId);
  if (report.asPlanned && j.price_status === "approved") return collect(j.id, j.approved_cents, origin);
  await say(j.id, "owner", owner, { subject: `Check the final price: ${j.name}`, body: `${n.name} finished ${j.name}'s signing.\n${report.asPlanned ? "It went as planned, but the client never approved a price." : `Something was different: ${report.note}`}\n\nCheck the total and send it:\n${origin}/desk?job=${j.id}` });
}

const claim = (jobId, from, to, final) => q(`UPDATE bk_jobs SET pay_status = $3, final_cents = COALESCE($4, final_cents), updated_at = now() WHERE id = $1 AND status = 'done' AND pay_status = ANY($2::text[]) RETURNING *`, [jobId, from, to, final]).then((r) => r[0]);
export const balanceOf = (j) => Math.max(0, (j.final_cents || 0) - (j.deposit_paid_at ? j.deposit_cents : 0));

// Collects what is left. The saved card is only charged up to the price the client approved. More than that,
// no saved card, or a declined card: the client gets a payment link instead.
export async function collect(jobId, finalCents, origin) {
  if (!(finalCents >= 0 && finalCents <= 1000000)) throw new Oops("Enter the final total.");
  const j = await claim(jobId, ["review"], "charging", finalCents);
  if (!j) throw new Oops("This one was already sent or paid.");
  return charge(j, origin);
}
export async function retryCharge(jobId, origin) {
  const j = await getJob(jobId);
  if (j?.pay_status !== "charging") throw new Oops("Nothing to try again.");
  return charge(j, origin);
}
async function charge(j, origin) {
  const due = balanceOf(j);
  if (!due) return settle(j.id, null, origin);
  const allowed = j.price_status === "approved" && j.final_cents <= j.approved_cents && !!j.stripe_pm;
  if (allowed && practicePay()) return settle(j.id, "practice", origin);
  if (allowed && stripeOn() && j.stripe_customer) {
    try {
      const pi = await stripe("payment_intents", { amount: due, currency: "usd", customer: j.stripe_customer, payment_method: j.stripe_pm, off_session: true, confirm: true, description: `${SITE.name} ${j.id}`, metadata: { job_id: j.id, what: "balance" } }, { idempotencyKey: `balance-${j.id}-${due}` });
      if (pi.status === "succeeded") return settle(j.id, pi.id, origin);
    } catch (e) {
      // Only a declined card moves on to a link. For any other error we can't be sure, so it stays put and the
      // owner can try again; the idempotency key stops a second charge.
      if (e.type !== "card_error") { console.error("charge failed", j.id, e.message); await say(j.id, "owner", owner, { subject: `Payment needs a look: ${j.name}`, body: `Stripe did not answer clearly when charging ${money(due)}. It is safe to tap "Try again".\n\n${origin}/desk?job=${j.id}` }); return; }
    }
  }
  const r = await claim(j.id, ["charging"], "due", null);
  if (r) await sendInvoice(r, origin);
}
export async function sendInvoice(j, origin) {
  const due = balanceOf(j);
  await say(j.id, "client", j, {
    subject: `Your invoice from ${SITE.name}: ${money(due)}`,
    body: `Hi ${first(j.name)},\n\nThank you for choosing us.\n\nTotal: ${money(j.final_cents)}\n${j.deposit_paid_at ? `Booking fee paid: ${money(j.deposit_cents)}\n` : ""}Balance due: ${money(due)}\n\nPay here:\n${link(origin, j)}\n\n${SITE.name}\n${SITE.phone}`,
    sms: `${SITE.name}: Thank you! Your balance is ${money(due)}. Pay here: ${link(origin, j)}`,
  });
}
// Florida: the notary's own fee is capped per act ($10 in person, $25 online), so it is listed apart from the service.
export function receiptLines(j) {
  const total = j.final_cents ?? 0, acts = j.report?.acts || 0;
  if (SITE.region !== "FL" || !acts) return [["Notary service", total]];
  const fee = Math.min(total, acts * (j.kind === "online" ? 2500 : 1000));
  return [[`Notary fee (${acts} notarization${acts > 1 ? "s" : ""})`, fee], [j.kind === "online" ? "Online session and service" : "Travel and service", total - fee]].filter((l) => l[1] > 0);
}
export async function settle(jobId, ref, origin) {
  const j = (await q("UPDATE bk_jobs SET pay_status = 'paid', paid_at = now(), balance_session = COALESCE($2, balance_session), updated_at = now() WHERE id = $1 AND status = 'done' AND pay_status IN ('charging','due','review') RETURNING *", [jobId, ref]))[0];
  if (!j) return;
  await say(j.id, "client", j, {
    subject: `Receipt from ${SITE.name}: ${money(j.final_cents)}`,
    body: `Hi ${first(j.name)},\n\nYou're all paid up. Thank you!\n\n${receiptLines(j).map(([l, c]) => `${l}: ${money(c)}`).join("\n")}\nTotal: ${money(j.final_cents)}\nBalance: $0\n\nIf we made this easy, a quick Google review helps us a lot:\n${SITE.googleWriteReview}\n\n${SITE.name}\n${SITE.phone}`,
    sms: `${SITE.name}: You're all paid up, thank you! If we made this easy, a quick review helps us a lot: ${SITE.googleWriteReview}`,
  });
}

export async function cancel(j, by, origin) {
  const r = (await q(`UPDATE bk_jobs SET status = 'cancelled', updated_at = now() WHERE id = $1 AND (status IN ${LIVE} OR status = 'lead') RETURNING *`, [j.id]))[0];
  if (!r) throw new Oops("This job can't be cancelled now.");
  if (j.status === "lead" || j.status === "hold") return;
  const n = await notaryOf(r.notary_id);
  if (n) await say(r.id, "notary", n, { subject: `Cancelled: ${jobLine(r)}`, body: `Hi ${first(n.name)},\n\nThis job was cancelled: ${jobLine(r)}. You don't need to do anything.\n\n${SITE.name}`, sms: `${SITE.name}: Cancelled: ${jobLine(r)}.` });
  await say(r.id, "client", r, { subject: "Your appointment is cancelled", body: `Hi ${first(r.name)},\n\nYour appointment on ${fmtWhen(r.start_at)} is cancelled.${r.deposit_paid_at ? " We'll be in touch about your booking fee." : ""}\n\nNeed a new time? Call or text ${SITE.phone}.\n\n${SITE.name}`, sms: `${SITE.name}: Your appointment on ${fmtWhen(r.start_at)} is cancelled. Need a new time? Call or text ${SITE.phone}.` });
  if (by === "client") await say(r.id, "owner", owner, { subject: `Client cancelled: ${r.name}`, body: `${r.name} cancelled ${jobLine(r)}.${r.deposit_paid_at ? `\n\nThey paid ${money(r.deposit_cents)}. Nothing was refunded: do that in Stripe if you want to.` : ""}\n\n${origin}/desk?job=${r.id}` });
}
// Moving the time releases the notary, because they said yes to the old one.
export async function move(j, startIso, { anyTime = false } = {}, origin) {
  const { r, old } = await tx(async (run) => {
    await run("SELECT pg_advisory_xact_lock(hashtext($1))", [`bk:${SITE.name}`]);
    const c = (await run("SELECT * FROM bk_jobs WHERE id = $1", [j.id]))[0];
    if (!["booked", "assigned", "confirmed"].includes(c.status)) throw new Oops("This appointment can't be moved now.");
    const start = new Date(startIso);
    if (Number.isNaN(+start)) throw new Oops("Pick a time.");
    if (!anyTime) {
      if (+new Date(c.start_at) < Date.now() + RULES.noticeHours * 36e5) throw new Oops(`Your appointment is less than ${RULES.noticeHours} hours away. Please call us at ${SITE.phone} to move it.`);
      if (!validStart(startIso, c.kind) || !isOpen(+start, c.kind, await busy(run, c.id))) throw new Oops("That time isn't open. Please pick another.");
    }
    await run("DELETE FROM bk_offers WHERE job_id = $1", [c.id]);
    const u = (await run("UPDATE bk_jobs SET start_at = $2, status = 'booked', notary_id = NULL, offered_at = NULL, alerted_at = NULL, reminded_at = NULL, updated_at = now() WHERE id = $1 RETURNING *", [c.id, start.toISOString()]))[0];
    return { r: u, old: c };
  });
  const n = await notaryOf(old.notary_id);
  if (n) await say(r.id, "notary", n, { subject: `Time changed: ${jobLine(old)}`, body: `Hi ${first(n.name)},\n\nThe client moved this job to ${fmtWhen(r.start_at)}, so it is off your list. We'll send you a new offer if you're a fit for the new time.\n\n${SITE.name}`, sms: `${SITE.name}: ${jobLine(old)} was moved to a new time, so it is off your list.` });
  await say(r.id, "client", r, { subject: `New time: ${fmtWhen(r.start_at)}`, body: `Hi ${first(r.name)},\n\nYour appointment is now ${fmtWhen(r.start_at)}.\n\n${link(origin, r)}\n\n${SITE.name}`, sms: `${SITE.name}: Your appointment is now ${fmtWhen(r.start_at)}.` });
  await say(r.id, "owner", owner, { subject: `Moved: ${r.name} to ${fmtWhen(r.start_at)}`, body: `${r.name} is now ${fmtWhen(r.start_at)}. ${n ? `${n.name} was released. ` : ""}Pick a notary, and check that the price still fits:\n${origin}/desk?job=${r.id}` });
}

// Payments through Stripe's embedded checkout. An open checkout for the same amount is reused, so opening the
// page twice does not make two payments.
export async function checkout(j, what, origin) {
  let amount;
  if (what === "deposit") {
    if (j.status !== "hold") throw new Oops("There is no booking fee to pay on this appointment.");
    if (new Date(j.hold_until) < new Date()) throw new Oops("We could only keep that time for a little while. Please pick a time again.");
    amount = RULES.depositCents;
  } else {
    if (j.pay_status !== "due") throw new Oops("There is nothing to pay right now.");
    amount = balanceOf(j);
  }
  if (practicePay()) return { practice: true, amount };
  if (!stripeOn()) throw new Oops(`Card payment isn't available right now. Please call us at ${SITE.phone}.`);
  const col = what === "deposit" ? "deposit_session" : "balance_session";
  if (j[col]) {
    const s = await stripe(`checkout/sessions/${j[col]}`).catch(() => null);
    if (s?.status === "open" && s.amount_total === amount) return { clientSecret: s.client_secret, key: process.env.STRIPE_PUBLISHABLE_KEY, amount };
    if (s?.status === "complete") { await finish(s.id, origin); throw new Oops("That payment already went through. Refresh the page to see it."); }
  }
  const save = what === "deposit";
  const s = await stripe("checkout/sessions", {
    mode: "payment", ui_mode: "embedded", redirect_on_completion: "if_required", return_url: `${origin}/b/${j.token}?paid={CHECKOUT_SESSION_ID}`,
    client_reference_id: j.id, metadata: { job_id: j.id, what }, expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
    line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: amount, product_data: { name: save ? "Booking fee (goes toward your total)" : "Notary service balance" } } }],
    ...(j.stripe_customer ? { customer: j.stripe_customer } : { customer_email: j.email || undefined, customer_creation: "always" }),
    payment_intent_data: { metadata: { job_id: j.id, what }, ...(save ? { setup_future_usage: "off_session" } : {}) },
    ...(save ? { custom_text: { submit: { message: CONSENT } } } : {}),
  });
  await q(`UPDATE bk_jobs SET ${col} = $2, updated_at = now() WHERE id = $1`, [j.id, s.id]);
  return { clientSecret: s.client_secret, key: process.env.STRIPE_PUBLISHABLE_KEY, amount };
}

// Always asks Stripe what happened instead of trusting the browser. Used by the webhook and by the page after paying.
export async function finish(sessionId, origin) {
  const s = await stripe(`checkout/sessions/${encodeURIComponent(sessionId)}`);
  if (s.payment_status !== "paid" || !s.metadata?.job_id) return false;
  const jobId = s.metadata.job_id;
  if (s.metadata.what === "balance") {
    const j = await getJob(jobId);
    if (j?.pay_status === "paid" && j.balance_session !== s.id) await say(jobId, "owner", owner, { subject: `Possible double payment: ${j.name}`, body: `A second payment came in for a job that was already paid. Check it in Stripe.\n\n${origin}/desk?job=${jobId}` });
    else await settle(jobId, s.id, origin);
  } else {
    const pi = s.payment_intent ? await stripe(`payment_intents/${s.payment_intent}`) : null;
    await book(jobId, { paidCents: s.amount_total, session: s.id, customer: s.customer || null, pm: pi?.payment_method || null }, origin);
  }
  return true;
}
export async function practice(j, what, origin) {
  if (!practicePay()) throw new Oops("Practice payments are off.");
  await checkout(j, what, origin);
  if (what === "deposit") await book(j.id, { paidCents: RULES.depositCents, session: `practice-${j.id}`, pm: "practice" }, origin);
  else await settle(j.id, "practice", origin);
}

// Every 5 minutes on the live site, and whenever the desk is opened.
export async function sweep(origin) {
  for (const j of await q(`UPDATE bk_jobs SET alerted_at = now() WHERE site = $1 AND status = 'booked' AND notary_id IS NULL AND alerted_at IS NULL AND offered_at < now() - ($2 || ' minutes')::interval RETURNING *`, [SITE.name, String(RULES.offerAlertMinutes)]))
    await say(j.id, "owner", owner, { subject: `No notary yet: ${jobLine(j)}`, body: `Nobody has accepted ${j.name}'s job after ${RULES.offerAlertMinutes} minutes.\n\nOffer it to someone else:\n${origin}/desk?job=${j.id}` });
  for (const j of await q(`UPDATE bk_jobs SET reminded_at = now() WHERE site = $1 AND status IN ('booked','assigned','confirmed') AND reminded_at IS NULL AND start_at BETWEEN now() AND now() + interval '24 hours' AND created_at < now() - interval '12 hours' RETURNING *`, [SITE.name]))
    await say(j.id, "client", j, { subject: `Reminder: ${fmtWhen(j.start_at)}`, body: `Hi ${first(j.name)},\n\nA reminder of your appointment: ${fmtWhen(j.start_at)}, ${j.kind === "online" ? "online by video" : j.address}.\n\nPlease have a valid photo ID for every signer.\n\nMove or cancel:\n${link(origin, j)}\n\n${SITE.name}\n${SITE.phone}`, sms: `${SITE.name}: Reminder, your appointment is ${fmtWhen(j.start_at)}. Please have your photo ID ready. ${link(origin, j)}` });
}
