// Per-site settings for the connect flow. Everything is derived from lib/site.js, so the same code
// runs on both branches (Gainesville = FL, Austin = TX).
import { SITE } from "@/lib/site";

export const CONNECT = {
  site: SITE.name,
  state: SITE.region, // which notaries may take this site's clients
  stateName: { FL: "Florida", TX: "Texas" }[SITE.region] || SITE.region,
  maxFileBytes: 4 * 1024 * 1024, // Vercel caps a request at 4.5 MB
  docTypes: [
    "Power of attorney",
    "Affidavit or sworn statement",
    "Real estate or deed",
    "Travel consent letter",
    "Vehicle paperwork",
    "Business or employment form",
    "Court or family document",
    "Something else",
  ],
};

export const ACTIVE_STATUSES = ["waiting", "started"];
