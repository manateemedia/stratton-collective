import Link from "next/link";
import Shell from "@/app/desk/shell";
import { SignIn, SignOut } from "@/components/booking/NotaryPages";
import { currentNotary } from "@/lib/booking/auth";
import { q, dbReady } from "@/lib/booking/db";
import { money } from "@/lib/booking/config";
import { jobLine } from "@/lib/booking/engine";
export const metadata = { title: "My notary jobs", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";
export default async function Page() {
  const me = dbReady() ? await currentNotary() : null;
  if (!me) return <Shell><SignIn who="notary" /></Shell>;
  const rows = await q("SELECT j.*, o.token AS tok FROM bk_offers o JOIN bk_jobs j ON j.id = o.job_id WHERE o.notary_id = $1 AND (j.notary_id = $1 OR (j.notary_id IS NULL AND j.status = 'booked' AND o.passed_at IS NULL)) ORDER BY j.start_at DESC LIMIT 100", [me.id]);
  const groups = [["New offers", rows.filter((j) => !j.notary_id)], ["Coming up", rows.filter((j) => ["assigned", "confirmed", "on_the_way"].includes(j.status)).reverse()], ["Finished", rows.filter((j) => j.status === "done")]];
  return <Shell><div className="bk-desk"><h1>Hi {me.name.split(" ")[0]}</h1>{groups.map(([t, l]) => <section className="bk-group" key={t}><h2>{t} <span>{l.length}</span></h2>{!l.length && <p>Nothing here right now.</p>}{l.map((j) => <Link className="bk-job bk-job-h" key={j.tok} href={`/notary-jobs/${j.tok}`}><span><b>{jobLine(j)}</b><small>{j.doc}</small></span><em>{money(j.notary_cents)}{j.status === "done" ? (j.notary_paid_at ? " paid" : " on its way") : ""}</em></Link>)}</section>)}<SignOut /></div></Shell>;
}
