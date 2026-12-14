import { SITE } from "@/lib/site";
import { INDUSTRIES } from "@/lib/enterprise";
import { TOWNS } from "@/lib/towns";
import { SERVICES } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { HOSPITALS, JAILS, EVERYDAY } from "@/lib/places";
import LASTMOD from "@/lib/lastmod.json";

// Sign-up form pages (/[industry]/apply) are left out on purpose: they are thin and set to noindex.
// lastModified comes from lib/lastmod.json (real last-change dates from git). Refresh it with
// `node scripts/lastmod.mjs` after content changes. A page with no entry gets no date, which Google
// prefers to a wrong one.
export default function sitemap() {
  const pages = ["", "/mobile-notary", "/online-notary", "/services", "/pricing", "/enterprise", "/law-firms", "/construction-companies", "/car-dealerships", "/title-companies", "/mortgage-lenders", "/business-rates", "/reviews", "/about", "/team", "/faq", "/uf-employees", "/contact", "/what-is-a-notary-how-does-an-online-notary-work", "/service-areas", "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`), "/places", "/hospital-notary-gainesville", "/jail-notary-gainesville", "/nursing-home-notary-gainesville", ...EVERYDAY.map((p) => `/${p.slug}`), ...HOSPITALS.map((p) => `/${p.slug}`), ...JAILS.map((p) => `/${p.slug}`), ...SERVICES.map((s) => `/${s.slug}`), ...TOWNS.map((t) => `/${t.slug}`)];
  for (const i of INDUSTRIES) if (!pages.includes(`/${i.slug}`)) pages.push(`/${i.slug}`);
  return pages.map((p) => ({ url: `${SITE.url}${p}`, ...(LASTMOD[p || "/"] ? { lastModified: LASTMOD[p || "/"] } : {}) }));
}
