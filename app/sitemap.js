import { SITE } from "@/lib/site";
import { INDUSTRIES } from "@/lib/enterprise";
import { TOWNS } from "@/lib/towns";
import { SERVICES } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { HOSPITALS, JAILS, EVERYDAY } from "@/lib/places";
export default function sitemap() {
  const pages = ["", "/mobile-notary", "/online-notary", "/services", "/pricing", "/enterprise", "/law-firms", "/construction-companies", "/car-dealerships", "/title-companies", "/mortgage-lenders", "/business-rates", "/reviews", "/about", "/faq", "/contact", "/what-is-a-notary-how-does-an-online-notary-work", "/service-areas", "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`), "/places", "/hospital-notary-homosassa", "/jail-notary-homosassa", "/nursing-home-notary-homosassa", ...EVERYDAY.map((p) => `/${p.slug}`), ...HOSPITALS.map((p) => `/${p.slug}`), ...JAILS.map((p) => `/${p.slug}`), ...SERVICES.map((s) => `/${s.slug}`), ...TOWNS.map((t) => `/${t.slug}`)];
  // Sign-up form pages (/[industry]/apply) are left out on purpose: they are thin and set to noindex.
  for (const i of INDUSTRIES) if (!pages.includes(`/${i.slug}`)) pages.push(`/${i.slug}`);
  // No lastModified: a date that is always "today" is ignored by Google. See scripts/lastmod.mjs on main for real dates.
  return pages.map((p) => ({ url: `${SITE.url}${p}` }));
}
