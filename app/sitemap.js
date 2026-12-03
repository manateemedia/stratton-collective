import { SITE } from "@/lib/site";
import { APOSTILLE_GUIDES } from "@/lib/apostille";
import { INDUSTRIES } from "@/lib/enterprise";
import { TOWNS } from "@/lib/towns";
import { SERVICES } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { HOSPITALS, JAILS, EVERYDAY } from "@/lib/places";
export default function sitemap() {
  const pages = ["", "/mobile-notary", "/online-notary", "/services", "/pricing", "/enterprise", "/law-firms", "/law-firms/apply", "/construction-companies", "/construction-companies/apply", "/car-dealerships", "/car-dealerships/apply", "/title-companies", "/title-companies/apply", "/mortgage-lenders", "/mortgage-lenders/apply", "/business-rates", "/reviews", "/about", "/faq", "/uf-employees", "/contact", "/what-is-a-notary-how-does-an-online-notary-work", "/service-areas", "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`), "/places", "/hospital-notary-gainesville", "/jail-notary-gainesville", "/nursing-home-notary-gainesville", ...EVERYDAY.map((p) => `/${p.slug}`), ...HOSPITALS.map((p) => `/${p.slug}`), ...JAILS.map((p) => `/${p.slug}`), ...SERVICES.map((s) => `/${s.slug}`), ...TOWNS.map((t) => `/${t.slug}`)];
  for (const i of INDUSTRIES) for (const p of [`/${i.slug}`, `/${i.slug}/apply`]) if (!pages.includes(p)) pages.push(p);
  pages.push("/apostille-services", "/apostille-quote", ...APOSTILLE_GUIDES.map((g) => `/apostille-services/${g.slug}`));
  return pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.8 }));
}
