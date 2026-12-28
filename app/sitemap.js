import { SITE } from "@/lib/site";
import { INDUSTRIES } from "@/lib/enterprise";
import { TOWNS } from "@/lib/towns";
import { FL_CITIES, FL_COUNTIES } from "@/lib/florida";
import { SERVICES } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { HOSPITALS, JAILS, EVERYDAY } from "@/lib/places";
import { CARE_FACILITIES } from "@/lib/carehomes";
export default function sitemap() {
  const pages = ["", "/mobile-notary", "/online-notary", "/services", "/pricing", "/es", "/es/precios", "/es/reservar", "/enterprise", "/law-firms", "/law-firms/apply", "/construction-companies", "/construction-companies/apply", "/car-dealerships", "/car-dealerships/apply", "/title-companies", "/title-companies/apply", "/mortgage-lenders", "/mortgage-lenders/apply", "/business-rates", "/reviews", "/about", "/locations", "/team", "/faq", "/uf-employees", "/contact", "/accessibility", "/what-is-a-notary-how-does-an-online-notary-work", "/service-areas", "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`), "/places", "/hospital-notary-gainesville", "/jail-notary-gainesville", "/nursing-home-notary-gainesville", "/assisted-living-notary-gainesville", ...EVERYDAY.map((p) => `/${p.slug}`), ...HOSPITALS.map((p) => `/${p.slug}`), ...JAILS.map((p) => `/${p.slug}`), ...CARE_FACILITIES.map((p) => `/${p.slug}`), ...SERVICES.map((s) => `/${s.slug}`), ...TOWNS.map((t) => `/${t.slug}`), "/florida-mobile-notary", ...FL_COUNTIES.map((k) => `/${k.slug}`), ...FL_CITIES.map((c) => `/${c.slug}`)];
  for (const i of INDUSTRIES) for (const p of [`/${i.slug}`, `/${i.slug}/apply`]) if (!pages.includes(p)) pages.push(p);
  return pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}
