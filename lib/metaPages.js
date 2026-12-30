import { HOSPITALS } from "@/lib/places";
import { CARE_FACILITIES } from "@/lib/carehomes";

// Every page counts as a visit for Meta (components/MetaPixel.jsx). On the health related pages below, Meta is not told which page it was.
// Meta's Business Tools Terms forbid sending it anything based on people's health, and the page address counts.
// Nicolette, Dec 29, 2026: jail, divorce, will and power of attorney pages are fine to include.
// The hospital, nursing home, healthcare and senior living overview pages are caught by the word list in lib/metaRules.js.
// Same file on all three site branches. Server side only (used in app/layout.jsx), so the facility lists are not shipped twice.
export const META_SKIP = [
  ...HOSPITALS.map((p) => `/${p.slug}`), ...CARE_FACILITIES.map((p) => `/${p.slug}`),
];
