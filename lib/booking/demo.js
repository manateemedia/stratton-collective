// Invented people for the demo only.
import "server-only";
import { SITE } from "@/lib/site";
import { gridFor, ymd } from "./time";

export async function seed(q) {
  const day = (n) => ymd(Date.now() + n * 864e5);
  const at = (n, i) => new Date(gridFor(day(n), "mobile")[i]).toISOString();
  for (const [name, email, areas, online] of [["Sample Notary One", "one@example.com", "Gainesville, Newberry, Alachua", true], ["Sample Notary Two", "two@example.com", "Gainesville, Lake City", false], ["Sample Notary Three", "three@example.com", "", true]])
    await q("INSERT INTO bk_notaries (name, email, phone, areas, online) VALUES ($1,$2,'(352) 555-0100',$3,$4)", [name, email, areas, online]);
  const add = (o) => {
    const d = { site: SITE.name, token: `demo-client-${o.id}-link`, phone: "(352) 555-0142", pages: "1 to 5", signers: "1", witnesses: "No, my documents do not need witnesses", deposit_cents: 2500, ...o };
    const k = Object.keys(d);
    return q(`INSERT INTO bk_jobs (${k.join(",")}) VALUES (${k.map((_, i) => `$${i + 1}`).join(",")})`, Object.values(d));
  };
  const now = new Date().toISOString();
  await add({ id: "demo1", status: "booked", kind: "mobile", name: "Dana Sample", email: "dana@example.com", doc: "Power of attorney", witnesses: "Yes, please provide witnesses for me", printed: "I have the documents printed", address: "100 Example St, Gainesville", start_at: at(1, 8), deposit_paid_at: now, pay_status: "deposit" });
  await add({ id: "demo2", status: "assigned", kind: "mobile", name: "Lee Sample", email: "lee@example.com", doc: "Deed", signers: "2", address: "22 Test Ave, Newberry", start_at: at(2, 14), deposit_paid_at: now, pay_status: "deposit", price_cents: 12500, approved_cents: 12500, price_status: "approved", notary_id: 1, notary_cents: 7500, stripe_pm: "demo" });
  await add({ id: "demo3", status: "lead", kind: "online", name: "Pat Sample", email: "pat@example.com", when_pref: "Tomorrow", doc: "Affidavit" });
}
