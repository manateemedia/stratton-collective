import { q } from "@/lib/connect/db";
import { jobSummary } from "@/lib/jobs/engine";
import { OfferCard } from "@/components/jobs/JobsUI";

export const metadata = { title: "New signing", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const token = String(sp?.token || "");
  const row = token
    ? (await q("SELECT j.*, o.notary_id AS offered_to FROM job_offers o JOIN jobs j ON j.id = o.job_id WHERE o.token = $1", [token]))[0]
    : null;
  return (
    <section className="band portal-band">
      <div className="wrap portal-narrow">
        {row
          ? <OfferCard token={token} summary={jobSummary(row)} taken={!!row.notary_id && row.notary_id !== row.offered_to} />
          : <div className="connect-card"><h1 className="portal-h">Offer not found</h1><p>This link is not valid. Sign in to the notary portal to see your offers.</p></div>}
      </div>
    </section>
  );
}
