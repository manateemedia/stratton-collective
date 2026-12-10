import { quitclaimPdf } from "@/lib/deeds/quitclaim";

// Test run only: returns the watermarked draft PDF for posted answers. Switched off on the live site.
export async function POST(req) {
  if (process.env.VERCEL_ENV === "production") return new Response("Not found", { status: 404 });
  let d;
  try { d = await req.json(); } catch { return new Response("Bad request", { status: 400 }); }
  const s = (v, n = 300) => (typeof v === "string" ? v.slice(0, n) : "");
  const party = (v) => (Array.isArray(v) ? v.slice(0, 6).map((p) => ({ name: s(p?.name, 160), address: s(p?.address, 240), agent: p?.byAgent ? s(p?.agent, 160) : "" })) : []);
  const grantors = party(d.grantors), grantees = party(d.grantees);
  if (!grantors.length || !grantees.length) return new Response("Bad request", { status: 400 });
  const pdf = await quitclaimPdf({ county: s(d.county, 60), parcel: s(d.parcel, 60), legal: s(d.legal, 6000), vesting: s(d.vesting), consideration: s(d.consideration, 20), grantors, grantees, returnName: grantees[0].name, returnAddress: grantees[0].address }, { draft: d.final !== true });
  return new Response(Buffer.from(pdf), { headers: { "Content-Type": "application/pdf", "Cache-Control": "no-store" } });
}
