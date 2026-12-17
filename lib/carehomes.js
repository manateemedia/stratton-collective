import { IMG } from "./images";

// One page per care community in Citrus and Hernando counties (Dec 16, 2026).
// Names and addresses from Florida AHCA, CMS (via ProPublica) and facility listings.
// We are not affiliated with any of these facilities. Never claim a partnership or list staff names.
// kind: "nursing" (skilled nursing and rehab), "assisted", "memory", "ccrc", "hospice".

const CR = "tgh-crystal-river-hospital-notary";
const CIT = "hca-florida-citrus-hospital-notary";
const OAK = "hca-florida-oak-hill-hospital-notary";
const BRK = "tgh-brooksville-hospital-notary";
const SPH = "tgh-spring-hill-hospital-notary";
const ENC = "encompass-health-rehab-spring-hill-notary";

export const CARE_FACILITIES = [
  // Skilled nursing and rehab, Citrus County
  { slug: "cypress-cove-care-center-notary", name: "Cypress Cove Care Center", short: "Cypress Cove", address: "700 SE Dr Martin Luther King Jr Ave, Crystal River, FL 34429", kind: "nursing", area: "Southeast Crystal River",
    near: [CR, CIT, OAK], images: [IMG.walkerAssist, IMG.wheelchairRoom],
    blurb: "Cypress Cove is a skilled nursing and rehab center in Crystal River, a few minutes from TGH Crystal River. Many residents come straight from the hospital, which is when families find out a power of attorney was never signed." },
  { slug: "crystal-river-health-rehab-notary", name: "Crystal River Health and Rehabilitation Center", short: "Crystal River Health and Rehab", address: "136 NE 12th Ave, Crystal River, FL 34429", kind: "nursing", area: "Northeast Crystal River, near downtown",
    near: [CR, CIT, OAK], images: [IMG.rehabWeights, IMG.holdingHands],
    blurb: "Crystal River Health and Rehabilitation is close to downtown Crystal River and one of the larger centers in the county. Short-term rehab patients often want their paperwork done before discharge day so the move home isn't held up." },
  { slug: "arbor-trail-rehab-notary", name: "Arbor Trail Rehab and Skilled Nursing Center", short: "Arbor Trail", address: "611 Turner Camp Rd, Inverness, FL 34453", kind: "nursing", area: "Inverness, off Turner Camp Rd near the lakes",
    near: [CIT, CR, OAK], images: [IMG.wheelchairRoom, IMG.agedHands],
    blurb: "Arbor Trail sits off Turner Camp Road in Inverness, near the Tsala Apopka lakes. We often see families here who drove in for the weekend and finally have everyone in the same room to sign." },
  { slug: "citrus-health-rehab-notary", name: "Citrus Health and Rehabilitation Center", short: "Citrus Health and Rehab", address: "701 Medical Court East, Inverness, FL 34452", kind: "nursing", area: "Inverness medical district, near HCA Florida Citrus Hospital",
    near: [CIT, CR, OAK], images: [IMG.walkerAssist, IMG.laughingTogether],
    blurb: "Citrus Health and Rehabilitation is in the Inverness medical district by HCA Florida Citrus Hospital. If your family has documents at both the hospital and the rehab center, tell us and we'll handle both in one trip." },
  { slug: "avante-at-inverness-notary", name: "Avante at Inverness", short: "Avante at Inverness", address: "304 S Citrus Ave, Inverness, FL 34452", kind: "nursing", area: "Inverness, near HCA Florida Citrus Hospital",
    near: [CIT, CR, OAK], images: [IMG.holdingHands, IMG.wheelchairRoom],
    blurb: "Avante at Inverness is on South Citrus Avenue, close to HCA Florida Citrus Hospital. Long-term residents here often need updated powers of attorney and Medicaid paperwork signed as their needs change." },
  { slug: "life-care-center-citrus-county-notary", name: "Life Care Center of Citrus County", short: "Life Care Center", address: "3325 W Jerwayne Ln, Lecanto, FL 34461", kind: "nursing", area: "Lecanto, central Citrus County",
    near: [CR, CIT, OAK], images: [IMG.agedHands, IMG.walkerAssist],
    blurb: "Life Care Center of Citrus County is in Lecanto, central to Homosassa, Crystal River and Inverness. It's one of our quickest trips, so same day visits are usually possible." },
  { slug: "diamond-ridge-health-rehab-notary", name: "Diamond Ridge Health and Rehabilitation Center", short: "Diamond Ridge", address: "2730 W Marc Knighton Ct, Lecanto, FL 34461", kind: "nursing", area: "Lecanto, central Citrus County",
    near: [CR, CIT, OAK], images: [IMG.rehabWeights, IMG.coupleCouch],
    blurb: "Diamond Ridge is a rehab and skilled nursing center in Lecanto. Evening visits work well here for adult children who stop by after work." },
  { slug: "aviata-at-brentwood-notary", name: "Aviata at Brentwood", formerly: "Health Center at Brentwood", short: "Aviata at Brentwood", address: "2333 N Brentwood Cir, Lecanto, FL 34461", kind: "nursing", area: "Lecanto, inside the Brentwood retirement area",
    near: [CR, CIT, OAK], images: [IMG.wheelchairRoom, IMG.gardenFlowers],
    blurb: "Aviata at Brentwood, which many people still call the Health Center at Brentwood, is a skilled nursing center in Lecanto. Residents often sign in their room with family joining by video." },
  { slug: "grove-health-rehab-notary", name: "The Grove Health and Rehabilitation Center", short: "The Grove", address: "124 W Norvell Bryant Hwy, Hernando, FL 34442", kind: "nursing", area: "Hernando, Citrus County, on CR 486 near Citrus Hills",
    near: [CIT, CR, OAK], images: [IMG.walkerAssist, IMG.holdingHands],
    blurb: "The Grove is on Norvell Bryant Highway in Hernando, near Citrus Hills. Rehab residents here are usually a short drive from home, and many want their documents finished before they head back." },

  // Skilled nursing and rehab, Hernando County
  { slug: "aviata-at-spring-hill-notary", name: "Aviata at Spring Hill", formerly: "Spring Hill Health and Rehabilitation Center", short: "Aviata at Spring Hill", address: "12170 Cortez Blvd, Brooksville, FL 34613", kind: "nursing", area: "Cortez Blvd (SR 50), near HCA Florida Oak Hill Hospital",
    near: [OAK, ENC, SPH], images: [IMG.rehabWeights, IMG.wheelchairRoom],
    blurb: "Aviata at Spring Hill is on Cortez Boulevard, down the road from HCA Florida Oak Hill Hospital. Families often have documents at both, and we can see the patient wherever they are that day." },
  { slug: "northbrook-rehab-notary", name: "Northbrook Center for Rehabilitation and Healing", short: "Northbrook", address: "575 Lamar Ave, Brooksville, FL 34601", kind: "nursing", area: "Brooksville, near downtown",
    near: [BRK, OAK, SPH], images: [IMG.walkerAssist, IMG.agedHands],
    blurb: "Northbrook is a rehab and skilled nursing center near downtown Brooksville. Short-term rehab residents often want their paperwork done before discharge." },
  { slug: "brooksville-healthcare-center-notary", name: "Brooksville Healthcare Center", short: "Brooksville Healthcare Center", address: "1114 Chatman Blvd, Brooksville, FL 34601", kind: "nursing", area: "Brooksville, off Chatman Blvd",
    near: [BRK, OAK, SPH], images: [IMG.holdingHands, IMG.gardenFlowers],
    blurb: "Brooksville Healthcare Center is a nonprofit skilled nursing center in Brooksville. Long-term residents here often need powers of attorney and Medicaid forms updated as their care changes." },
  { slug: "aspire-at-brooksville-notary", name: "Aspire at Brooksville", short: "Aspire at Brooksville", address: "1445 Howell Ave, Brooksville, FL 34601", kind: "nursing", area: "Brooksville, on Howell Ave",
    near: [BRK, OAK, SPH], images: [IMG.wheelchairRoom, IMG.rehabWeights],
    blurb: "Aspire at Brooksville is on Howell Avenue in Brooksville. We work around therapy and meal times so the resident isn't rushed." },
  { slug: "evergreen-woods-health-center-notary", name: "Evergreen Woods", short: "Evergreen Woods", address: "7045 Evergreen Woods Trl, Spring Hill, FL 34608", kind: "nursing", area: "Spring Hill, on the Evergreen Woods campus",
    near: [SPH, OAK, ENC], images: [IMG.agedHands, IMG.walkerAssist],
    blurb: "Evergreen Woods is a skilled nursing center in Spring Hill, next to the Vitality Living Spring Hill senior community. Couples who live on the campus often sign their documents together." },

  // Assisted living and memory care, Citrus County
  { slug: "reserve-at-citrus-notary", name: "The Reserve at Citrus", short: "The Reserve", address: "2341 W Norvell Bryant Hwy, Lecanto, FL 34461", kind: "assisted", area: "Lecanto, on CR 486",
    near: [CR, CIT, OAK], images: [IMG.knitting, IMG.coloringActivity],
    blurb: "The Reserve at Citrus offers assisted living and memory care in Lecanto. Families often call us right after a move-in, when banks, insurers and pension plans start asking for notarized forms." },
  { slug: "compass-rose-of-lecanto-notary", name: "Compass Rose of Lecanto", formerly: "Rosecastle of Citrus", short: "Compass Rose", address: "279 N Lecanto Hwy, Lecanto, FL 34461", kind: "assisted", area: "Lecanto, on CR 491",
    near: [CR, CIT, OAK], images: [IMG.socialGathering, IMG.knittingPair],
    blurb: "Compass Rose of Lecanto, still known to many as Rosecastle of Citrus, offers assisted living and memory care on 15 acres in Lecanto. Residents usually sign in their apartment or a quiet common room." },
  { slug: "grand-living-citrus-hills-notary", name: "Grand Living at Citrus Hills", short: "Grand Living", address: "850 W Norvell Bryant Hwy, Hernando, FL 34442", kind: "assisted", area: "Hernando, near Citrus Hills",
    near: [CIT, CR, OAK], images: [IMG.chessGame, IMG.socialGathering],
    blurb: "Grand Living at Citrus Hills has independent living, assisted living and memory care in Hernando. Many residents handle their own estate paperwork, and we're glad to meet them on their schedule." },
  { slug: "superior-residences-lecanto-notary", name: "Superior Residences of Lecanto", short: "Superior Residences", address: "4865 W Gulf to Lake Hwy, Lecanto, FL 34461", kind: "assisted", area: "Lecanto, on SR 44",
    near: [CR, CIT, OAK], images: [IMG.laughingTogether, IMG.coloringActivity],
    blurb: "Superior Residences of Lecanto offers assisted living and memory care on Gulf to Lake Highway. We plan memory care visits for the time of day the resident is usually most clear." },
  { slug: "sunshine-gardens-crystal-river-notary", name: "Sunshine Gardens Crystal River", short: "Sunshine Gardens", address: "311 NE 4th Ave, Crystal River, FL 34429", kind: "assisted", area: "Crystal River, near downtown",
    near: [CR, CIT, OAK], images: [IMG.gardenFlowers, IMG.knitting],
    blurb: "Sunshine Gardens offers assisted living and memory care near downtown Crystal River. It's a short trip from TGH Crystal River, so we often see residents in both places in the same week." },
  { slug: "cedar-creek-assisted-living-notary", name: "Cedar Creek Assisted Living", short: "Cedar Creek", address: "231 NW US Hwy 19, Crystal River, FL 34428", kind: "assisted", area: "Crystal River, on US 19",
    near: [CR, CIT, OAK], images: [IMG.coupleCouch, IMG.laughingTogether],
    blurb: "Cedar Creek is an assisted living community right on US 19 in Crystal River. Residents usually sign in their own apartment, with family joining by video when needed." },
  { slug: "royal-dalton-house-notary", name: "The Royal Dalton House", short: "Royal Dalton House", address: "5445 W Oak Park Blvd, Homosassa, FL 34446", kind: "assisted", area: "Homosassa, off US 19",
    near: [CR, CIT, OAK], images: [IMG.knittingPair, IMG.gardenFlowers],
    blurb: "The Royal Dalton House offers assisted living and memory care right here in Homosassa. It's one of our closest stops, so same day visits are usually easy." },
  { slug: "sugarmill-manor-notary", name: "Sugarmill Manor", short: "Sugarmill Manor", address: "8985 S Suncoast Blvd, Homosassa, FL 34446", kind: "assisted", area: "Homosassa, on US 19 near Sugarmill Woods",
    near: [CR, CIT, OAK], images: [IMG.socialGathering, IMG.agedHands],
    blurb: "Sugarmill Manor is a family-owned assisted living community on US 19 in Homosassa, near Sugarmill Woods. We can usually be there the same day." },
  { slug: "vera-pleasant-grove-notary", name: "Vera Assisted Living Pleasant Grove", formerly: "Pleasant Grove Manor", short: "Vera Pleasant Grove", address: "5701 S Pleasant Grove Rd, Inverness, FL 34452", kind: "assisted", area: "South Inverness, on Pleasant Grove Rd",
    near: [CIT, CR, OAK], images: [IMG.coloringActivity, IMG.coupleCouch],
    blurb: "Vera Assisted Living Pleasant Grove offers assisted living and memory care south of Inverness. Families often need powers of attorney and benefits forms notarized soon after a move-in." },

  // Assisted living and memory care, Hernando County
  { slug: "vitality-living-spring-hill-notary", name: "Vitality Living Spring Hill", formerly: "Atria Evergreen Woods", short: "Vitality Living", address: "7030 Evergreen Woods Trl, Spring Hill, FL 34608", kind: "ccrc", area: "Spring Hill, on 16 wooded acres",
    near: [SPH, OAK, ENC], images: [IMG.chessGame, IMG.knitting],
    blurb: "Vitality Living Spring Hill, formerly Atria Evergreen Woods, has independent living, assisted living and memory care on one wooded campus. Residents tend to keep their estate plans current, so we see a lot of will and trust updates here." },
  { slug: "residence-at-timber-pines-notary", name: "The Residence at Timber Pines", short: "Timber Pines", address: "3140 Forest Rd, Spring Hill, FL 34606", kind: "assisted", area: "West Spring Hill, beside the Timber Pines community",
    near: [SPH, OAK, ENC], images: [IMG.socialGathering, IMG.gardenFlowers],
    blurb: "The Residence at Timber Pines offers independent living, assisted living and memory care in west Spring Hill. Many residents moved here from Timber Pines itself, and their families often live out of state and sign by video." },
  { slug: "casalia-gardens-notary", name: "Casalia Gardens", short: "Casalia Gardens", address: "13031 Partridge St, Spring Hill, FL 34608", kind: "assisted", area: "Spring Hill",
    near: [SPH, OAK, ENC], images: [IMG.knittingPair, IMG.coloringActivity],
    blurb: "Casalia Gardens offers assisted living and memory care in Spring Hill. We check in at the front desk and meet residents wherever they're most comfortable." },
  { slug: "elevated-estates-forest-oaks-notary", name: "Elevated Estates Forest Oaks", short: "Elevated Estates Forest Oaks", address: "8055 Forest Oaks Blvd, Spring Hill, FL 34606", kind: "assisted", area: "Spring Hill, on Forest Oaks Blvd",
    near: [SPH, OAK, ENC], images: [IMG.laughingTogether, IMG.knitting],
    blurb: "Elevated Estates Forest Oaks offers assisted living and memory care in Spring Hill. Memory care signings are planned around the resident's best time of day." },
  { slug: "elevated-estates-brooksville-notary", name: "Elevated Estates of Brooksville", short: "Elevated Estates Brooksville", address: "307 Howell Ave, Brooksville, FL 34601", kind: "assisted", area: "Brooksville, on Howell Ave",
    near: [BRK, OAK, SPH], images: [IMG.coupleCouch, IMG.socialGathering],
    blurb: "Elevated Estates of Brooksville offers assisted living and memory care near downtown Brooksville. Out of town family can sign their own part online by video." },
  { slug: "spring-oaks-notary", name: "Spring Oaks", short: "Spring Oaks", address: "7251 Grove Rd, Brooksville, FL 34613", kind: "assisted", area: "Grove Rd, between Brooksville and Spring Hill",
    near: [OAK, ENC, SPH], images: [IMG.gardenFlowers, IMG.coloringActivity],
    blurb: "Spring Oaks offers assisted living and memory care on Grove Road. Families often call us after a move-in, when banks and insurers start asking for notarized forms." },
  { slug: "oak-hill-assisted-living-notary", name: "Oak Hill Assisted Living", short: "Oak Hill Assisted Living", address: "7411 Cortez Oaks Blvd, Brooksville, FL 34613", kind: "assisted", area: "Off Cortez Blvd (SR 50), near HCA Florida Oak Hill Hospital",
    near: [OAK, ENC, SPH], images: [IMG.knitting, IMG.walkerAssist],
    blurb: "Oak Hill Assisted Living is just off Cortez Boulevard near HCA Florida Oak Hill Hospital. Residents who come back from a hospital stay often need documents updated, and we can see them in either place." },
  { slug: "opal-at-spring-hill-notary", name: "The Opal at Spring Hill", short: "The Opal", address: "10440 Palmgren Ln, Spring Hill, FL 34608", kind: "assisted", area: "Spring Hill",
    near: [SPH, OAK, ENC], images: [IMG.socialGathering, IMG.knittingPair],
    blurb: "The Opal offers independent living, assisted living and memory care in Spring Hill. We bring witnesses when the document needs them, since staff often can't witness." },

  // Hospice
  { slug: "vitas-inpatient-hospice-citrus-notary", name: "VITAS Inpatient Hospice Unit of Citrus County", short: "VITAS Inpatient Hospice", address: "3350 W Audubon Park Path, Lecanto, FL 34461", kind: "hospice", area: "Lecanto, off CR 491",
    near: [CR, CIT, OAK], images: [IMG.restingHand, IMG.holdingHands],
    blurb: "The VITAS inpatient hospice unit in Lecanto, once Hospice of Citrus and the Nature Coast's hospice house, cares for up to 16 patients. Visits here are usually urgent and always gentle. We come as fast as we can, keep it quiet and bring witnesses." },
  { slug: "hph-hospice-care-center-citrus-notary", name: "HPH Hospice Care Center of Citrus County", short: "HPH Hospice Care Center", address: "2939 W Gulf to Lake Hwy, Lecanto, FL 34461", kind: "hospice", area: "Lecanto, on SR 44",
    near: [CR, CIT, OAK], images: [IMG.holdingHands, IMG.restingHand],
    blurb: "HPH Hospice's care center in Lecanto is on Gulf to Lake Highway. We keep hospice visits short and quiet, and work around the care team." },
];

export const KIND = {
  nursing: { label: "Skilled nursing and rehab", hub: "/nursing-home-notary-homosassa", hubName: "Nursing homes and rehab", resident: "resident" },
  ccrc: { label: "Senior living community", hub: "/assisted-living-notary-homosassa", hubName: "Assisted living and memory care", resident: "resident" },
  assisted: { label: "Assisted living and memory care", hub: "/assisted-living-notary-homosassa", hubName: "Assisted living and memory care", resident: "resident" },
  memory: { label: "Memory care", hub: "/assisted-living-notary-homosassa", hubName: "Assisted living and memory care", resident: "resident" },
  hospice: { label: "Inpatient hospice", hub: "/nursing-home-notary-homosassa", hubName: "Nursing homes and rehab", resident: "patient" },
};

export const careBySlug = (slug) => CARE_FACILITIES.find((f) => f.slug === slug);
export const careByKinds = (...kinds) => CARE_FACILITIES.filter((f) => kinds.includes(f.kind));

// Site settings for the care and hospital page template (components/Venue.jsx). Florida rules.
const CITRUS = /(Homosassa|Crystal River|Lecanto|Inverness|Hernando|Beverly Hills|Citrus Springs|Floral City), FL/;
export const VENUE = {
  isLocal: () => true, // same day anywhere we serve (Nicolette, Dec 16): a local notary takes it
  hospitalHub: "/hospital-notary-homosassa",
  guides: [["/guides/how-to-notarize-a-power-of-attorney-in-florida", "power of attorney rules"], ["/guides/healthcare-surrogate-vs-power-of-attorney-florida", "health care surrogate vs. power of attorney"], ["/guides/does-a-will-need-to-be-notarized-in-florida", "will signing rules"]],
  slipWitness: "We bring them, $40 each",
  witnessFaq: "Yes. Powers of attorney, wills, health care surrogates and living wills need two witnesses. We bring them for $40 each, so you don't have to ask staff or find neighbors.",
  cantSign: (who) => `Florida lets another person sign at the ${who}'s direction and in their presence, as long as the ${who} understands and can communicate. Tell us when you book.`,
  priceFaq: "Scheduled visits start at $75, next day from $125 and same day is $200 flat. Witnesses are $40 each. We confirm the total before we come.",
  signs: {
  nursing: ["Durable power of attorney, with two witnesses", "Health care surrogate and living will", "Medicaid, insurance and financial forms", "Deed and closing papers when the house is sold", "Vehicle title and power of attorney when the car is sold", "Will and self-proving affidavit"],
  assisted: ["Durable power of attorney, with two witnesses", "Health care surrogate and living will", "Will, trust and self-proving affidavit updates", "Bank, pension and insurance forms after a move-in", "Deed and closing papers when the family home is sold", "Vehicle title and power of attorney when the car is sold"],
  ccrc: ["Trust amendments and will updates", "Durable power of attorney, with two witnesses", "Health care surrogate and living will", "Deeds and closing papers for a home sale", "Bank, pension and insurance forms", "Vehicle title and power of attorney"],
  memory: ["Durable power of attorney, while the resident can still understand it", "Health care surrogate and living will", "Forms family members sign for the resident's care", "Bank, insurance and benefits forms", "Deed and vehicle paperwork when property is sold"],
  hospice: ["Will and self-proving affidavit", "Durable power of attorney", "Health care surrogate and living will", "Vehicle title transfers", "Bank, beneficiary and insurance forms", "Affidavits families need afterward"],
  hospital: ["Durable power of attorney, with two witnesses", "Health care surrogate and living will", "HIPAA authorization so doctors can talk to family", "Will and self-proving affidavit", "Vehicle titles, deeds and bank forms that can't wait for discharge"],
},
  tips: {
    nursing: [
      "Visits work best mid-morning or after lunch, outside of therapy sessions and meal times.",
      "Staff are often not allowed to act as witnesses. We bring two for $40 each.",
      "If the resident's ID is in a family member's wallet or at home, bring it, or tell us and we'll plan for credible witnesses.",
    ],
    assisted: [
      "Most residents sign in their own apartment. A quiet common room works too.",
      "Community staff often can't witness documents. We bring two witnesses for $40 each.",
      "Out of town family can sign their own part online by video the same day.",
    ],
    ccrc: [
      "Residents can sign in their apartment, or in the health center if they're staying there for care.",
      "Trust and deed signings usually come from an attorney. Send us their instructions and we follow them exactly.",
      "We bring two witnesses when the document needs them, $40 each.",
    ],
    memory: [
      "We visit at the time of day the resident is usually most clear. Staff can tell you when that is.",
      "We talk with the resident before anything is signed. If they don't understand the document, we won't notarize it, which protects the family later.",
      "Keep the group small and the room quiet. Too many people can be overwhelming.",
    ],
    hospice: [
      "Call or text. Hospice visits go to the front of our line.",
      "We keep it short and quiet, and work around the care team.",
      "We can only notarize if the patient understands what they are signing. If they're having a hard moment, we wait or come back.",
    ],
  },
};
