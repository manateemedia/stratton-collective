import { json, clean, isEmail } from "@/lib/connect/http";
import { quote, JOBS, SERVICES, money } from "@/lib/jobs/config";
import { createJob, markPaid } from "@/lib/jobs/engine";
import { stripe, stripeOn } from "@/lib/jobs/stripe";

export const dynamic = "force-dynamic";

// Customer books a mobile notary. Live: sends them to Stripe Checkout. Test mode: marks paid and dispatches now.
export async function POST(req) {
  const d = await req.json().catch(() => ({}));
  if (clean(d.zq_hp_field)) return json({ error: "Please try again." }, 400);
  const f = {
    service: clean(d.service, 30),
    urgency: clean(d.urgency, 30),
    town: clean(d.town, 80),
    address: clean(d.address, 300),
    requestedTime: clean(d.requestedTime, 120),
    signers: Math.min(10, Math.max(1, parseInt(d.signers, 10) || 1)),
    witnesses: Math.min(4, Math.max(0, parseInt(d.witnesses, 10) || 0)),
    docType: clean(d.docType, 80),
    notes: clean(d.notes, 1500),
    name: clean(d.name, 120),
    email: clean(d.email, 254).toLowerCase(),
    phone: clean(d.phone, 40),
  };
  const price = quote(f);
  if (!price) return json({ error: "Pick a type of visit and how soon you need it." }, 400);
  if (!f.town || !f.address || !f.requestedTime) return json({ error: "Add the town, the address and when you need the notary." }, 400);
  if (!f.name || !isEmail(f.email) || f.phone.replace(/\D/g, "").length < 10) return json({ error: "Add your name, email and a 10 digit phone number." }, 400);
  if (!d.agree) return json({ error: "Please confirm you have read the booking terms." }, 400);

  const job = await createJob(f, price);
  const origin = new URL(req.url).origin;

  if (!stripeOn()) {
    await markPaid(job.id, {}, origin);
    return json({ ok: true, next: `/book/thanks?job=${job.id}`, testMode: true });
  }

  const session = await stripe("checkout/sessions", {
    mode: "payment",
    customer_email: f.email,
    client_reference_id: job.id,
    metadata: { job_id: job.id, site: JOBS.site },
    payment_intent_data: { transfer_group: job.id, metadata: { job_id: job.id }, description: `${JOBS.site} notary visit in ${f.town}` },
    line_items: [{
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: price.total,
        product_data: {
          name: `Mobile notary: ${SERVICES.find((s) => s.key === f.service).label}`,
          description: `${price.urgency.label} in ${f.town}. ${f.witnesses ? `${f.witnesses} witness(es). ` : ""}Total ${money(price.total)}.`,
        },
      },
    }],
    success_url: `${origin}/book/thanks?job=${job.id}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/book?cancelled=1`,
  }, { idempotencyKey: `checkout-${job.id}` });
  return json({ ok: true, next: session.url });
}
