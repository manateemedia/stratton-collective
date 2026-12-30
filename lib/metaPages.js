import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES } from "@/lib/carehomes";

// Which pages report visits to Meta (components/MetaPixel.jsx): all of them, except health related ones.
// Meta's Business Tools Terms forbid sending it anything based on people's health, and the page address counts.
// Nicolette, Dec 29, 2026: jail, divorce, will and power of attorney pages are fine to include.
// Server side only (used in app/layout.jsx), so the facility lists are not shipped twice.
export const META_SKIP = [
  "/hospital-notary-gainesville", "/nursing-home-notary-gainesville", "/assisted-living-notary-gainesville",
  "/healthcare-documents-notary", "/hospitals-and-senior-living", "/hospitals-and-senior-living/apply",
  ...HOSPITALS.map((p) => `/${p.slug}`), ...CARE_FACILITIES.map((p) => `/${p.slug}`),
];
