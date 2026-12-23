import Link from "next/link";
import Shell from "@/app/desk/shell";
import { SignIn, SignOut } from "@/components/booking/NotaryPages";
import { currentNotary } from "@/lib/booking/auth";
import { q, dbReady } from "@/lib/booking/db";
import { money } from "@/lib/booking/config";
import { placeOf } from "@/lib/booking/engine";
import { fmtDay, fmtTime } from "@/lib/booking/time";
export const metadata = { title: "My notary jobs", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function Page() {
  const me = dbReady() ? await currentNotary() : null;
  if (!me) return <Shell work="notary"><SignIn who="notary" /></Shell>;
  const rows = await q("SELECT j.*, o.token AS tok FROM bk_offers o JOIN bk_jobs j ON j.id = o.job_id WHERE o.notary_id = $1 AND (j.notary_id = $1 OR (j.notary_id IS NULL AND j.status = 'booked' AND o.passed_at IS NULL)) ORDER BY j.start_at DESC LIMIT 100", [me.id]);
  const groups = [["New offers", rows.filter((j) => !j.notary_id)], ["Coming up", rows.filter((j) => ["assigned", "confirmed", "on_the_way"].includes(j.status)).reverse()], ["Finished", rows.filter((j) => j.status === "done")]];
  return (
    <Shell work="notary">
      <div className="bk-mine"><h1>Hi {me.name.split(" ")[0]}</h1>
        {!rows.length && <p>No jobs yet. We&apos;ll text you when one is a fit.</p>}
        {groups.filter(([, l]) => l.length).map(([t, l]) => <section key={t}><h2>{t}</h2><div className="dk-rows">{l.map((j) => (
          <Link className="dk-row" key={j.tok} href={`/notary-jobs/${j.tok}`}><span className="dk-time">{fmtTime(j.start_at)}</span><span className="dk-who"><b>{placeOf(j)}</b><small>{fmtDay(j.start_at)}</small></span><span className="dk-pay">{money(j.notary_cents)}{j.status === "done" && <small>{j.notary_paid_at ? "Paid" : "Not paid yet"}</small>}</span></Link>))}</div></section>)}
        <SignOut /></div>
    </Shell>
  );
}
