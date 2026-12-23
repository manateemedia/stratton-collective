import { randomUUID } from "node:crypto";
import { post } from "@/lib/booking/route";
import { json, clean, isEmail } from "@/lib/booking/http";
import { isOwner, newToken } from "@/lib/booking/auth";
import { answers } from "@/lib/booking/answers";
import { q } from "@/lib/booking/db";
import { RULES, money, suggestPrice } from "@/lib/booking/config";
import { fmtDay, fmtTime, fmtWhen, peak, ymd, zoned } from "@/lib/booking/time";
import { book, cancel, collect, days, getJob, hold, move, offer, retryCharge, saveLead, sendInvoice, sendPrice, settle, sweep, Oops } from "@/lib/booking/engine";
import { say, textsOn } from "@/lib/booking/messages";
import { SITE } from "@/lib/site";

const cents = (v) => { const n = Math.round(Number(String(v ?? "").replace(/[$,\s]/g, "")) * 100); return String(v ?? "").trim() === "" || Number.isNaN(n) ? NaN : n; };
const when = (b) => { if (!/^\d{4}-\d\d-\d\d$/.test(b.date) || !/^\d\d:\d\d$/.test(b.time)) throw new Oops("Pick a date and time."); return zoned(b.date, b.time); };

export const POST = post(async (b, origin) => {
  if (!(await isOwner())) return json({ error: "Signed out" }, 401);
  const need = async () => { const j = await getJob(String(b.id || "")); if (!j) throw new Oops("Job not found."); return j; };
  switch (b.action) {
    case "list": {
      sweep(origin).catch((e) => console.error("sweep", e.message));
      const jobs = await q(`SELECT j.*, n.name AS notary_name, (SELECT json_agg(json_build_object('id', n2.id, 'name', n2.name, 'passed', o.passed_at IS NOT NULL)) FROM bk_offers o JOIN bk_notaries n2 ON n2.id = o.notary_id WHERE o.job_id = j.id) AS offers
        FROM bk_jobs j LEFT JOIN bk_notaries n ON n.id = j.notary_id WHERE j.site = $1 ORDER BY j.start_at NULLS LAST, j.created_at DESC LIMIT 400`, [SITE.name]);
      const notaries = await q("SELECT id, name, email, phone, areas, online, active, password_hash IS NOT NULL AS ready FROM bk_notaries ORDER BY active DESC, name");
      return { texts: textsOn(), notaries, jobs: jobs.map((j) => ({ ...j, client_link: `${origin}/b/${j.token}`, suggest: suggestPrice(j), when: j.start_at && fmtWhen(j.start_at), day: j.start_at && fmtDay(j.start_at), time: j.start_at && fmtTime(j.start_at), isToday: !!j.start_at && ymd(j.start_at) === ymd(Date.now()), isTomorrow: !!j.start_at && ymd(j.start_at) === ymd(Date.now() + 864e5), lapsed: j.status === "hold" && new Date(j.hold_until) < new Date(), stripe_customer: undefined, stripe_pm: undefined, card: !!j.stripe_pm })) };
    }
    case "messages": return { messages: await q("SELECT id, who, channel, address, subject, body, result, created_at FROM bk_messages WHERE job_id = $1 ORDER BY id", [String(b.id)]) };
    case "slots": return { days: await days(b.kind === "online" ? "online" : "mobile") };
    case "new": {
      const a = answers(b), start = when(b);
      if (!a.kind || !a.name) throw new Oops("Pick in person or online, and add the client's name.");
      if (a.phone.replace(/\D/g, "").length < 10) throw new Oops("Check the phone number.");
      if (a.email && !isEmail(a.email)) throw new Oops("Check the email address.");
      if (a.kind === "mobile" && !a.address) throw new Oops("Add the address.");
      if (+start < Date.now()) throw new Oops("That time has already passed.");
      const s = +start, minutes = RULES.minutes[a.kind];
      const rows = await q("SELECT start_at, minutes FROM bk_jobs WHERE site = $1 AND (status IN ('booked','assigned','confirmed','on_the_way') OR (status = 'hold' AND hold_until > now()))", [SITE.name]);
      const most = peak(rows.map((r) => ({ start: +new Date(r.start_at), end: +new Date(r.start_at) + r.minutes * 6e4 })), s, s + minutes * 6e4);
      if (most >= RULES.perSlot && !b.overbook) return { full: `You already have ${most} jobs at that time.` };
      const id = randomUUID();
      await saveLead(id, a);
      await q("UPDATE bk_jobs SET source = 'phone' WHERE id = $1", [id]);
      const j = await hold(id, start.toISOString(), { anyTime: true, minutes: RULES.phoneHoldHours * 60 });
      const link = `${origin}/b/${j.token}`;
      if (b.fee === false) { await book(id, {}, origin); return { id, link, booked: true }; }
      const sms = `${SITE.name}: Hi ${a.name.split(" ")[0]}, here is the link to pay your ${money(RULES.depositCents)} booking fee and lock in ${fmtWhen(j.start_at)}. It goes toward your total: ${link}`;
      await say(id, "client", j, { subject: `Finish booking: ${fmtWhen(j.start_at)}`, body: `Hi ${a.name.split(" ")[0]},\n\nThank you for calling ${SITE.name}. We're keeping ${fmtWhen(j.start_at)} for you for the next ${RULES.phoneHoldHours} hours.\n\nPay the ${money(RULES.depositCents)} booking fee to lock it in. It goes toward your total:\n${link}\n\n${SITE.name}\n${SITE.phone}`, sms });
      return { id, link, sms };
    }
    case "price": return sendPrice((await need()).id, cents(b.amount), origin);
    case "offer": return { offered: await offer((await need()).id, (Array.isArray(b.notaries) ? b.notaries : []).map(Number).filter(Number.isInteger), cents(b.pay), origin) };
    case "move": return move(await need(), when(b).toISOString(), { anyTime: true }, origin);
    case "cancel": return cancel(await need(), "owner", origin);
    case "collect": return void (await collect((await need()).id, cents(b.amount), origin));
    case "retry": return void (await retryCharge((await need()).id, origin));
    case "invoice": { const j = await need(); if (j.pay_status !== "due") throw new Oops("Nothing is due."); return sendInvoice(j, origin); }
    case "paid_other": { const j = await need(); if (!["due", "review"].includes(j.pay_status)) throw new Oops("Nothing is due."); if (j.pay_status === "review") { const c = cents(b.amount); if (!(c >= 0)) throw new Oops("Enter the final total."); await q("UPDATE bk_jobs SET final_cents = $2 WHERE id = $1", [j.id, c]); } return settle(j.id, "paid another way", origin); }
    case "notary_paid": return void (await q("UPDATE bk_jobs SET notary_paid_at = CASE WHEN notary_paid_at IS NULL THEN now() END WHERE id = $1 AND status = 'done'", [(await need()).id]));
    case "notary_save": {
      const name = clean(b.name, 80), email = clean(b.email, 254).toLowerCase(), phone = clean(b.phone, 40), areas = clean(b.areas, 1000);
      if (!name || !isEmail(email)) throw new Oops("Add the notary's name and email.");
      const t = newToken();
      const r = (await q("INSERT INTO bk_notaries (name, email, phone, areas, online, setup_token) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (email) DO UPDATE SET name = $1, phone = $3, areas = $4, online = $5, setup_token = $6, active = TRUE RETURNING id", [name, email, phone, areas, b.online === true, t]))[0];
      return { id: r.id, link: `${origin}/notary-jobs/setup?t=${t}` };
    }
    case "notary_active": return void (await q("UPDATE bk_notaries SET active = $2 WHERE id = $1", [Number(b.notary), b.active === true]));
    default: throw new Oops("Unknown step.");
  }
});
