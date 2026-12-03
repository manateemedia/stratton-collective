import { SITE, PRICING, ADDONS } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { TOWNS } from "@/lib/towns";
import { HOSPITALS, JAILS, EVERYDAY } from "@/lib/places";
import { GUIDES } from "@/lib/guides";

export const dynamic = "force-static";

export function GET() {
  const u = (p) => `${SITE.url}${p}`;
  const lines = [
    `# ${SITE.legalName}`,
    "",
    `> Mobile and online notary based in Gainesville, Florida. A commissioned Florida notary public, remote online notary and loan signing agent that travels to homes, offices, coffee shops, parking lots, hospitals, nursing homes and jails across Alachua County, and notarizes online by live video anywhere. Open 7 days, 8am to 8pm. Rated ${SITE.rating} stars from ${SITE.reviewCount} Google reviews.`,
    "",
    `Phone (call or text): ${SITE.phone}`,
    `Email: ${SITE.email}`,
    `Book a mobile notary: ${SITE.bookMobile}`,
    `Book an online notary: ${SITE.bookOnline}`,
    "Service area: Gainesville and all of Alachua County, Florida, plus Lake City and Jacksonville by appointment. Online notarization anywhere.",
    "A notary is not an attorney and cannot give legal advice or prepare legal documents.",
    "",
    "## Pricing (mobile notary)",
    ...PRICING.map((p) => `- ${p.name} (${p.when}): ${p.price}. ${p.note}`),
    ...ADDONS.map((a) => `- ${a}`),
    "",
    "## Main pages",
    `- [Mobile notary](${u("/mobile-notary")}): how in-person visits work, pricing`,
    `- [Online notary](${u("/online-notary")}): Florida remote online notarization by video`,
    `- [Pricing](${u("/pricing")})`,
    `- [For law firms and attorneys](${u("/law-firms")}): firms upload documents and client contact info; we contact the client, the client joins online any time 8am to 8pm with no appointment, and completed documents go back to the firm portal and by email`,
    `- [Enterprise accounts](${u("/enterprise")}): the same process and pricing for law firms, title companies, mortgage lenders, car dealerships, construction companies, real estate brokerages, property managers, banks and credit unions, insurance agencies, hospitals and senior living, and HR and staffing companies`,
    `- [Apostille services](${u("/apostille-services")}): apostilles for documents from all 50 states, federal documents (FBI background checks) and embassy legalization; most orders $250 to $1,200; free quote at ${u("/apostille-quote")}`,
    `- [For construction companies](${u("/construction-companies")}): lien releases, affidavits and contracts signed online or on the job site`,
    `- [For car dealerships](${u("/car-dealerships")}): remote and out of state buyers sign title and power of attorney paperwork online or at delivery`,
    `- [For title companies](${u("/title-companies")}): closing documents signed online or with a mobile loan signing agent`,
    `- [For mortgage lenders](${u("/mortgage-lenders")}): borrowers sign online or with a mobile loan signing agent`,
    `- [Law firm and business rates](${u("/business-rates")}): online notary sessions $50, flat $35 per session at 10+ sessions a week, monthly plans from $750`,
    `- [Reviews](${u("/reviews")})`,
    `- [FAQ](${u("/faq")})`,
    `- [Contact](${u("/contact")})`,
    "",
    "## Documents we notarize",
    ...SERVICES.map((s) => `- [${s.short}](${u("/" + s.slug)}): ${s.description}`),
    `- [UF employee forms](${u("/uf-employees")}): Florida loyalty oath, domestic partnership affidavits, ORP forms`,
    "",
    "## Where we meet clients",
    ...EVERYDAY.map((e) => `- [${e.short}](${u("/" + e.slug)}): ${e.description}`),
    `- [Hospitals](${u("/hospital-notary-gainesville")})`,
    ...HOSPITALS.map((h) => `  - [${h.name}](${u("/" + h.slug)}), ${h.address}`),
    `- [Jails and prisons](${u("/jail-notary-gainesville")}): $175 per visit`,
    ...JAILS.map((j) => `  - [${j.name}](${u("/" + j.slug)}), ${j.address}`),
    `- [Nursing homes, assisted living and hospice](${u("/nursing-home-notary-gainesville")})`,
    "",
    "## Guides (Florida notary rules explained)",
    ...GUIDES.map((g) => `- [${g.title}](${u("/guides/" + g.slug)}): ${g.description}`),
    "",
    "## Towns served",
    ...TOWNS.map((t) => `- [Mobile notary in ${t.name}, FL](${u("/" + t.slug)})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
