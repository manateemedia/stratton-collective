import Shell from "@/app/desk/shell";
import { NotaryJob } from "@/components/booking/NotaryPages";
import { SITE } from "@/lib/site";
import { q } from "@/lib/booking/db";
import { placeOf } from "@/lib/booking/engine";
import { fmtWhen } from "@/lib/booking/time";
export const metadata = { title: "Notary job", robots: { index: false, follow: false }, referrer: "no-referrer" };
export const dynamic = "force-dynamic";
export default async function Page({ params }) {
  const { token } = await params;
  const j = (await q("SELECT j.*, o.passed_at, o.notary_id AS mine, n.name AS notary_name FROM bk_offers o JOIN bk_jobs j ON j.id = o.job_id JOIN bk_notaries n ON n.id = o.notary_id WHERE o.token = $1 AND n.active", [token]))[0];
  if (!j) return <Shell><NotaryJob token={token} j={{ state: "gone" }} /></Shell>;
  const mine = j.notary_id === j.mine;
  const state = mine ? j.status : j.notary_id || j.status !== "booked" ? "gone" : j.passed_at ? "passed" : "offer";
  if (state === "gone") return <Shell><NotaryJob token={token} j={{ state }} /></Shell>;
  // Client details only for the notary who has the job, and not for longer than a week after it.
  const show = mine && !["cancelled"].includes(j.status) && Date.now() - new Date(j.start_at) < 7 * 864e5;
  const view = { state, kind: j.kind, when: fmtWhen(j.start_at), place: placeOf(j), doc: j.doc, pages: j.pages, signers: j.signers, witnesses: /provide/i.test(j.witnesses || "") ? "Client needs us to bring them" : /my own/i.test(j.witnesses || "") ? "Client has their own" : j.witnesses ? "None needed" : "", printed: /print the/i.test(j.printed || "") ? "Please print the documents" : j.printed ? "Client has them printed" : "", pay: j.notary_cents,
    ...(show ? { name: j.name, phone: j.phone, address: j.kind === "online" ? "" : j.address, notes: j.notes, hello: `Hi ${j.name.split(" ")[0]}, this is ${j.notary_name.split(" ")[0]} with ${SITE.name}. I'm your notary for ${fmtWhen(j.start_at)}. Does that still work for you?` } : {}) };
  return <Shell><NotaryJob token={token} j={view} /></Shell>;
}
