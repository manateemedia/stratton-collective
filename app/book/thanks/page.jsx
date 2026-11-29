import { getJob, markPaid } from "@/lib/jobs/engine";
import { stripe, stripeOn } from "@/lib/jobs/stripe";
import { money } from "@/lib/jobs/config";
import { SITE } from "@/lib/site";
import { headers } from "next/headers";

export const metadata = { title: "Booking received", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  let job = sp?.job ? await getJob(String(sp.job)) : null;

  // Back from Stripe: confirm the payment here too, in case the webhook is slow or not set up yet.
  if (job && !job.paid && stripeOn() && sp?.session_id) {
    try {
      const s = await stripe(`checkout/sessions/${sp.session_id}`, { expand: ["payment_intent"] });
      if (s.payment_status === "paid" && (s.metadata?.job_id === job.id || s.client_reference_id === job.id)) {
        const h = await headers();
        const origin = `${h.get("x-forwarded-proto") || "https"}://${h.get("host")}`;
        job = await markPaid(job.id, { session: s.id, charge: s.payment_intent?.latest_charge || null }, origin);
      }
    } catch (e) {
      console.error("Thank-you page payment check failed", e.message);
    }
  }

  return (
    <section className="band connect-band">
      <div className="wrap portal-narrow">
        <div className="connect-card">
          {job?.paid ? (
            <>
              <h1 className="portal-h">You are booked</h1>
              <p>We received your payment of <strong>{money(job.price_cents)}</strong>. We are matching you with a local notary in {job.town} now.</p>
              <p>You will get an email with your notary&apos;s name as soon as they accept. Check your inbox (and spam folder) for a confirmation from {SITE.name}.</p>
              {job.test_mode && <p className="portal-note">Test mode: no card was charged.</p>}
            </>
          ) : (
            <>
              <h1 className="portal-h">Almost done</h1>
              <p>We have not received your payment yet. If you just paid, refresh this page in a moment.</p>
            </>
          )}
          <p className="muted small">Questions? Call or text <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
        </div>
      </div>
    </section>
  );
}
