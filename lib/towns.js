// Location pages. Each one has its own local details so Google sees unique pages, not copies.
const BASE_TOWNS = [
  {
    slug: "austin-texas",
    name: "Austin",
    county: "Travis County",
    intro:
      "Austin is home base. We come to your house, apartment, office, hospital room or coffee shop anywhere in the city, usually the same day.",
    places: ["Downtown", "The Domain", "Mueller", "South Congress", "East Austin", "Hyde Park", "Westlake", "Circle C", "Riverside", "Allandale", "Zilker", "Del Valle"],
    focus: [
      ["Hospital and senior living visits", "Bedside notarizations at Dell Seton, St. David's, Ascension Seton, Dell Children's and senior living communities across town."],
      ["Real estate and closings", "Deeds, closing packages and loan signings for Austin title companies, lenders, buyers and sellers."],
      ["Tech, startups and small business", "Contracts, affidavits, corporate forms and employee paperwork, at your office or by video."],
    ],
  },
  {
    slug: "round-rock-texas",
    name: "Round Rock",
    county: "Williamson County",
    intro:
      "Round Rock is a quick drive up I-35. We meet you at home, at work or at the hospital, often the same day.",
    places: ["Downtown Round Rock", "La Frontera", "Teravista", "Forest Creek", "Brushy Creek", "University Blvd", "Dell campus area"],
    focus: [
      ["Hospital visits", "Bedside notary at St. David's Round Rock, Ascension Seton Williamson and Baylor Scott & White Round Rock."],
      ["Families and estates", "Powers of attorney, medical powers of attorney and wills at your kitchen table."],
      ["Home closings", "Deeds and loan signings for buyers, sellers and refinances."],
    ],
  },
  {
    slug: "cedar-park-texas",
    name: "Cedar Park",
    county: "Williamson County",
    intro:
      "We come to Cedar Park homes, offices and care communities, from Lakeline to Brushy Creek.",
    places: ["Lakeline", "Cedar Park Town Center", "Buttercup Creek", "Twin Creeks", "Ranch at Brushy Creek", "Whitestone Blvd"],
    focus: [
      ["New homes and refinances", "Loan signings and deeds for one of the area's busiest housing markets."],
      ["Busy families", "Evening and weekend visits for POAs, travel consent letters and school paperwork."],
      ["Small business", "Contracts, affidavits and employee forms at your office."],
    ],
  },
  {
    slug: "pflugerville-texas",
    name: "Pflugerville",
    county: "Travis County",
    intro:
      "Pflugerville is just northeast of Austin. We come to you for same day and scheduled appointments.",
    places: ["Downtown Pflugerville", "Falcon Pointe", "Blackhawk", "Avalon", "Stone Hill", "SH 130 corridor"],
    focus: [
      ["Home closings", "Deeds and loan signings for new construction and resales."],
      ["Families", "Powers of attorney, travel consent letters and medical directives."],
      ["Vehicle and personal paperwork", "Bills of sale, affidavits and other sworn statements."],
    ],
  },
  {
    slug: "georgetown-texas",
    name: "Georgetown",
    county: "Williamson County",
    intro:
      "From the Square to Sun City, we bring the notary to you in Georgetown.",
    places: ["Georgetown Square", "Sun City", "Wolf Ranch", "Berry Creek", "Southwestern University area", "Williamson County courthouse"],
    focus: [
      ["Retirees and estate planning", "Wills, powers of attorney and medical directives, patiently and at home."],
      ["Senior living visits", "Room visits at assisted living and memory care communities."],
      ["County paperwork", "Documents headed to the Williamson County clerk or courts."],
    ],
  },
  {
    slug: "leander-texas",
    name: "Leander",
    county: "Williamson County",
    intro:
      "Leander is one of the fastest growing cities in Texas. We come out for same day and scheduled visits.",
    places: ["Old Town Leander", "Crystal Falls", "Travisso", "Mason Hills", "Northline", "Leander MetroRail station area"],
    focus: [
      ["New construction", "Closing packages, deeds and builder paperwork."],
      ["Families", "Powers of attorney, travel consent and school forms."],
      ["Contractors", "Lien waivers, affidavits and business documents on site."],
    ],
  },
  {
    slug: "kyle-texas",
    name: "Kyle",
    county: "Hays County",
    intro:
      "We travel south on I-35 to Kyle for in person signings, and offer online notarization when the drive does not make sense for you.",
    places: ["Downtown Kyle", "Plum Creek", "Hometown Kyle", "Kyle Crossing", "Ascension Seton Hays area"],
    focus: [
      ["Hospital visits", "Bedside notary at Ascension Seton Hays."],
      ["Home closings", "Deeds and loan signings for new neighborhoods."],
      ["Families", "Powers of attorney and medical directives at home."],
    ],
  },
  {
    slug: "buda-texas",
    name: "Buda",
    county: "Hays County",
    intro:
      "Buda is about 20 minutes south of downtown Austin. We come to you for same day and scheduled appointments.",
    places: ["Downtown Buda", "Sunfield", "Garlic Creek", "Whispering Hollow", "Cabela's area", "FM 1626"],
    focus: [
      ["Real estate", "Deeds, quitclaims and closing documents."],
      ["Estate planning", "Powers of attorney, wills and medical directives."],
      ["Small business", "Contracts, affidavits and employee forms."],
    ],
  },
  {
    slug: "lakeway-texas",
    name: "Lakeway",
    county: "Travis County",
    intro:
      "We come out to Lakeway and the Lake Travis area for home, office and senior living visits.",
    places: ["Lakeway", "Lake Travis", "Rough Hollow", "Flintrock Falls", "Hurst Creek", "Baylor Scott & White Lakeway area"],
    focus: [
      ["Estate planning at home", "Wills, trusts paperwork, powers of attorney and medical directives."],
      ["Real estate", "Deeds and closing documents for homes and lake property."],
      ["Senior living", "Patient room visits at care communities."],
    ],
  },
  {
    slug: "bee-cave-texas",
    name: "Bee Cave",
    county: "Travis County",
    intro:
      "From the Hill Country Galleria to Spanish Oaks, we bring the notary to you in Bee Cave.",
    places: ["Hill Country Galleria", "Spanish Oaks", "Falconhead", "Lake Pointe", "Hwy 71 corridor"],
    focus: [
      ["Real estate", "Deeds and closing packages."],
      ["Business", "Contracts and corporate forms at your office."],
      ["Families", "Powers of attorney and travel consent letters."],
    ],
  },
  {
    slug: "manor-texas",
    name: "Manor",
    county: "Travis County",
    intro:
      "Manor is just east of Austin on US 290. We come to you for same day and scheduled visits.",
    places: ["Downtown Manor", "ShadowGlen", "Presidential Meadows", "Las Entradas", "US 290 corridor"],
    focus: [
      ["New homes", "Loan signings and deeds for new construction."],
      ["Families", "Powers of attorney, affidavits and travel consent letters."],
      ["Vehicle and personal paperwork", "Bills of sale and sworn statements."],
    ],
  },

  // Added Dec 16, 2026: the rest of the five-county Austin metro.
  { slug: "hutto-texas", name: "Hutto", county: "Williamson County",
    intro: "Hutto sits east of Round Rock where US 79 meets SH 130. We come to homes and offices across town for scheduled and same day visits.",
    places: ["Downtown Hutto", "Star Ranch", "US 79", "SH 130", "Hutto schools area"],
    focus: [["New homes", "Loan signings and deeds for the new neighborhoods going up around Hutto."], ["Families", "Powers of attorney, travel consent letters and school forms."], ["Commuters", "Early morning and evening visits before or after work."]] },
  { slug: "taylor-texas", name: "Taylor", county: "Williamson County",
    intro: "Taylor is east Williamson County on US 79. We travel out by appointment, and online notarization is ready when a drive does not suit you.",
    places: ["Downtown Taylor", "Baylor Scott & White Medical Center – Taylor", "US 79", "Samsung site area"],
    hospital: "Bedside notary at Baylor Scott & White Medical Center – Taylor, by appointment.",
    focus: [["Hospital visits", "Bedside notary at Baylor Scott & White Medical Center – Taylor."], ["Contractors and new employers", "Affidavits, lien waivers and employment forms on site."], ["Families", "Powers of attorney, medical directives and vehicle paperwork."]] },
  { slug: "liberty-hill-texas", name: "Liberty Hill", county: "Williamson County",
    intro: "From Santa Rita Ranch to the old downtown, we bring the notary to Liberty Hill.",
    places: ["Santa Rita Ranch", "Downtown Liberty Hill", "SH 29", "US 183"],
    focus: [["New construction", "Closing packages and deeds for new homes."], ["Land and acreage", "Deeds and affidavits for rural property."], ["Families", "Powers of attorney and travel consent letters."]] },
  { slug: "jarrell-texas", name: "Jarrell", county: "Williamson County",
    intro: "Jarrell is at the north end of Williamson County on I-35. We drive up by appointment, or you can sign online by video.",
    places: ["Sonterra", "I-35", "Downtown Jarrell"],
    focus: [["New homes", "Loan signings and deeds."], ["Families", "Powers of attorney and medical directives at home."], ["Vehicle paperwork", "Bills of sale and affidavits."]] },
  { slug: "brushy-creek-texas", name: "Brushy Creek", county: "Williamson County",
    intro: "Brushy Creek sits between Round Rock and Cedar Park. We come to your door for same day and scheduled visits.",
    places: ["Brushy Creek Regional Trail", "Cat Hollow", "RM 620", "Brushy Creek MUD"],
    focus: [["Families", "Powers of attorney, travel consent letters and school forms."], ["Refinances", "Loan signings at your kitchen table."], ["Work from home", "Contracts and affidavits without leaving the house."]] },
  { slug: "west-lake-hills-texas", name: "West Lake Hills", county: "Travis County",
    intro: "West Lake Hills is just across Lady Bird Lake from downtown. We are minutes away for home and office visits.",
    places: ["Bee Cave Road", "Loop 360", "Westlake High School area", "Rollingwood", "Davenport Ranch"],
    focus: [["Estate planning at home", "Wills, powers of attorney and medical directives."], ["Real estate", "Deeds and closing documents."], ["Business", "Contracts and corporate forms at your office."]] },
  { slug: "del-valle-texas", name: "Del Valle", county: "Travis County",
    intro: "Del Valle is southeast Austin around the airport. We come to homes, offices and the Travis County Correctional Complex.",
    places: ["Austin airport area", "SH 71", "Circuit of the Americas area", "Travis County Correctional Complex"],
    jail: "travis-county-correctional-complex-notary",
    focus: [["Jail visits", "Notary visits at the Travis County Correctional Complex."], ["Families", "Powers of attorney, affidavits and travel consent letters."], ["New homes", "Loan signings and deeds."]] },
  { slug: "wells-branch-texas", name: "Wells Branch", county: "Travis County",
    intro: "Wells Branch is north Austin near I-35 and Parmer Lane. We come to you the same day most days.",
    places: ["Wells Branch Parkway", "Parmer Lane", "I-35 north", "MoPac north"],
    focus: [["Families", "Powers of attorney and travel consent letters."], ["Office visits", "Contracts and employee paperwork at work."], ["Vehicle paperwork", "Bills of sale and affidavits."]] },
  { slug: "steiner-ranch-texas", name: "Steiner Ranch", county: "Travis County",
    intro: "Steiner Ranch is off RM 620 near Lake Travis. We come to your home for signings, estate papers and closings.",
    places: ["RM 620", "Four Points", "Lake Travis", "Steiner Ranch Boulevard"],
    focus: [["Estate planning at home", "Wills, powers of attorney and medical directives."], ["Refinances and sales", "Loan signings and deeds."], ["Busy families", "Evening and weekend visits."]] },
  { slug: "lago-vista-texas", name: "Lago Vista", county: "Travis County",
    intro: "Lago Vista is on the north shore of Lake Travis. We drive out by appointment, and online notarization is available any day.",
    places: ["FM 1431", "Lake Travis shoreline", "Point Venture"],
    focus: [["Lake property", "Deeds and closing documents."], ["Retirees", "Wills, powers of attorney and medical directives at home."], ["Online option", "Sign by video when the drive does not make sense."]] },
  { slug: "jonestown-texas", name: "Jonestown", county: "Travis County",
    intro: "Jonestown sits on Lake Travis along FM 1431. We come out by appointment for home visits.",
    places: ["FM 1431", "Lake Travis", "Jonestown city center"],
    focus: [["Real estate", "Deeds and loan signings."], ["Families", "Powers of attorney and travel consent letters."], ["Online option", "Sign by video from home."]] },
  { slug: "san-marcos-texas", name: "San Marcos", county: "Hays County",
    intro: "San Marcos is the Hays County seat on I-35. We come to homes, campus, the hospital and the Hays County Jail by appointment.",
    places: ["Texas State University", "Downtown square", "Hays County courthouse", "CHRISTUS Santa Rosa Hospital – San Marcos", "I-35 outlets"],
    hospital: "Bedside notary at CHRISTUS Santa Rosa Hospital – San Marcos, by appointment.",
    jail: "hays-county-jail-notary",
    focus: [["Students and parents", "Affidavits, leases and travel consent letters for Texas State families."], ["Hospital and jail visits", "Bedside notary at CHRISTUS Santa Rosa and visits at the Hays County Jail."], ["County paperwork", "Documents headed to the Hays County clerk or courts."]] },
  { slug: "dripping-springs-texas", name: "Dripping Springs", county: "Hays County",
    intro: "Dripping Springs is west on US 290. We come to homes, wedding venues and offices across the area.",
    places: ["Mercer Street", "Belterra", "Caliterra", "Headwaters", "US 290"],
    focus: [["New homes and acreage", "Loan signings, deeds and land paperwork."], ["Estate planning", "Wills, powers of attorney and medical directives at home."], ["Small business", "Contracts and affidavits."]] },
  { slug: "wimberley-texas", name: "Wimberley", county: "Hays County",
    intro: "Wimberley is in the Hill Country off RR 12. We drive out by appointment, and online notarization is ready any day.",
    places: ["Wimberley Square", "Woodcreek", "Blue Hole area", "RR 12"],
    focus: [["Retirees", "Wills, powers of attorney and medical directives, patiently and at home."], ["Real estate", "Deeds and closing documents."], ["Online option", "Sign by video when the drive does not suit you."]] },
  { slug: "bastrop-texas", name: "Bastrop", county: "Bastrop County",
    intro: "Bastrop is the Bastrop County seat on SH 71. We come out by appointment for homes, offices and care communities.",
    places: ["Main Street downtown", "Tahitian Village", "Bastrop State Park area", "SH 71", "Bastrop County courthouse"],
    focus: [["Real estate", "Deeds and loan signings for homes and acreage."], ["Families", "Powers of attorney and medical directives at home."], ["County paperwork", "Documents headed to the Bastrop County clerk."]] },
  { slug: "elgin-texas", name: "Elgin", county: "Bastrop County",
    intro: "Elgin is east on US 290. We travel out by appointment for home and business visits.",
    places: ["Downtown Elgin", "US 290", "SH 95"],
    focus: [["New homes", "Loan signings and deeds."], ["Families", "Powers of attorney and travel consent letters."], ["Small business", "Contracts and affidavits."]] },
  { slug: "smithville-texas", name: "Smithville", county: "Bastrop County",
    intro: "Smithville is southeast of Bastrop on SH 71. We drive out by appointment, or you can sign online by video.",
    places: ["Downtown Smithville", "Ascension Seton Smithville Hospital", "SH 71"],
    hospital: "Bedside notary at Ascension Seton Smithville Hospital, by appointment.",
    focus: [["Hospital visits", "Bedside notary at Ascension Seton Smithville Hospital."], ["Retirees", "Wills, powers of attorney and medical directives."], ["Real estate", "Deeds and closing documents."]] },
  { slug: "cedar-creek-texas", name: "Cedar Creek", county: "Bastrop County",
    intro: "Cedar Creek is on SH 71 between Austin and Bastrop. We come to homes and offices for scheduled and same day visits.",
    places: ["SH 71", "Lost Pines area", "FM 535"],
    focus: [["New homes and acreage", "Loan signings and deeds."], ["Families", "Powers of attorney and medical directives."], ["Contractors", "Lien waivers and affidavits on site."]] },
  { slug: "lockhart-texas", name: "Lockhart", county: "Caldwell County",
    intro: "Lockhart is the Caldwell County seat on US 183. We come out by appointment for homes, offices and care communities.",
    places: ["Courthouse square", "Lockhart State Park area", "US 183", "SH 130"],
    focus: [["County paperwork", "Documents headed to the Caldwell County clerk."], ["Families", "Powers of attorney and medical directives at home."], ["Real estate", "Deeds and loan signings."]] },
  { slug: "luling-texas", name: "Luling", county: "Caldwell County",
    intro: "Luling is at the south end of Caldwell County. We travel out by appointment, and online notarization is ready any day.",
    places: ["Downtown Luling", "Ascension Seton Edgar B. Davis", "US 183", "I-10"],
    hospital: "Bedside notary at Ascension Seton Edgar B. Davis, by appointment.",
    focus: [["Hospital visits", "Bedside notary at Ascension Seton Edgar B. Davis."], ["Families and estates", "Powers of attorney, wills and medical directives."], ["Online option", "Sign by video from home."]] },
];

// Rough driving distance and main road from downtown Austin (Dec 16, 2026). "About" on the page.
const LOCAL = {
  "austin-texas": [0, "home base"], "round-rock-texas": [19, "I-35"], "cedar-park-texas": [19, "US 183"], "pflugerville-texas": [17, "I-35 or SH 130"],
  "georgetown-texas": [28, "I-35"], "leander-texas": [26, "US 183"], "kyle-texas": [22, "I-35"], "buda-texas": [16, "I-35"],
  "lakeway-texas": [20, "RM 620"], "bee-cave-texas": [15, "SH 71"], "manor-texas": [13, "US 290"],
  "hutto-texas": [27, "US 79 or SH 130"], "taylor-texas": [36, "US 79"], "liberty-hill-texas": [34, "US 183 and SH 29"], "jarrell-texas": [40, "I-35"],
  "brushy-creek-texas": [20, "US 183 or RM 620"], "west-lake-hills-texas": [5, "Bee Cave Road"], "del-valle-texas": [10, "SH 71"],
  "wells-branch-texas": [14, "I-35 or MoPac"], "steiner-ranch-texas": [18, "RM 620"], "lago-vista-texas": [33, "FM 1431"], "jonestown-texas": [27, "FM 1431"],
  "san-marcos-texas": [31, "I-35"], "dripping-springs-texas": [24, "US 290"], "wimberley-texas": [40, "RR 12"],
  "bastrop-texas": [32, "SH 71"], "elgin-texas": [27, "US 290"], "smithville-texas": [42, "SH 71"], "cedar-creek-texas": [22, "SH 71"],
  "lockhart-texas": [32, "US 183"], "luling-texas": [50, "US 183"],
};
const JAILS_BY_TOWN = { "austin-texas": "travis-county-jail-notary", "georgetown-texas": "williamson-county-jail-notary" };

export const TOWNS = BASE_TOWNS.map((t) => {
  const [miles, road] = LOCAL[t.slug] || [null, null];
  return { ...t, miles, road, flatRate: miles !== null && miles <= 20, jail: t.jail || JAILS_BY_TOWN[t.slug] };
});

export const townBySlug = (slug) => TOWNS.find((t) => t.slug === slug);

// County pages (Dec 16, 2026). Seats are the county seats, where the county clerk records deeds.
export const COUNTIES = [
  { slug: "travis-county-texas", name: "Travis County", seat: "Austin",
    intro: "Travis County is home base. We come to homes, offices, hospitals, senior living and both county jail facilities, usually the same day." },
  { slug: "williamson-county-texas", name: "Williamson County", seat: "Georgetown",
    intro: "From Round Rock and Cedar Park to Georgetown, Hutto and Taylor, we bring the notary to you across Williamson County." },
  { slug: "hays-county-texas", name: "Hays County", seat: "San Marcos",
    intro: "South along I-35 and west into the Hill Country, we cover Buda, Kyle, San Marcos, Dripping Springs and Wimberley." },
  { slug: "bastrop-county-texas", name: "Bastrop County", seat: "Bastrop",
    intro: "East of Austin along SH 71 and US 290, we come to Bastrop, Elgin, Smithville and Cedar Creek by appointment." },
  { slug: "caldwell-county-texas", name: "Caldwell County", seat: "Lockhart",
    intro: "Southeast on US 183, we travel to Lockhart and Luling by appointment, and online notarization works from anywhere in the county." },
].map((c) => ({ ...c, towns: TOWNS.filter((t) => t.county === c.name) }));

export const countyBySlug = (slug) => COUNTIES.find((c) => c.slug === slug);
export const countyOf = (t) => COUNTIES.find((c) => c.name === t.county);
