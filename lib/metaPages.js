// Pages allowed to report visits to Meta (components/MetaPixel.jsx). This is an ALLOW list on purpose:
// anything not listed stays private, including hospital, nursing home, hospice, jail, healthcare, divorce,
// will and power of attorney pages, and any new page until someone adds it here.
const OK = new Set([
  "/", "/mobile-notary", "/online-notary", "/pricing", "/services", "/reviews", "/about", "/team", "/faq", "/contact",
  "/locations", "/service-areas", "/florida-mobile-notary", "/quiz",
  "/what-is-a-notary-how-does-an-online-notary-work",
  "/notary-at-your-home", "/notary-at-your-office", "/notary-at-coffee-shop",
  "/real-estate", "/vin-verification-vehicle-title-notary",
  "/enterprise", "/business-rates", "/law-firms", "/construction-companies", "/car-dealerships", "/title-companies",
  "/mortgage-lenders", "/real-estate-agents", "/property-management-companies", "/banks-and-credit-unions",
  "/insurance-agencies", "/staffing-and-hr",
]);
export function metaAllowed(path) {
  const p = (path || "/").replace(/\/+$/, "") || "/";
  return OK.has(p) || /^\/[a-z-]+-florida$/.test(p) && p !== "/power-of-attorney-in-florida"; // city and county pages
}
export const META_OPT_OUT = "meta_opt_out";
