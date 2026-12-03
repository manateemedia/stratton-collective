// Location pages. Each one has its own local details so Google sees unique pages, not copies.
export const TOWNS = [
  {
    slug: "homosassa-florida",
    name: "Homosassa",
    county: "Citrus County",
    intro:
      "Homosassa is home base. We come to your house, your dock, your RV site, a hospital room or a coffee shop anywhere around the river, usually the same day.",
    places: ["Old Homosassa", "Homosassa Springs", "Sugarmill Woods", "Riverhaven Village", "Halls River", "US 19 corridor", "Ellie Schiller Homosassa Springs Wildlife State Park area", "Chassahowitzka"],
    focus: [
      ["Families and estates", "Powers of attorney, wills, healthcare surrogates and living wills at your kitchen table, with two witnesses brought along."],
      ["Real estate on the water", "Deeds, closing packages and loan signings for river homes, Sugarmill Woods and new construction."],
      ["Boats, cars and RVs", "Bills of sale, title affidavits and Florida VIN verifications (HSMV 82042) wherever it is parked or docked."],
    ],
  },
  {
    slug: "crystal-river-florida",
    name: "Crystal River",
    county: "Citrus County",
    intro:
      "Crystal River is ten minutes up US 19. We meet you at home, at work, at the marina or at TGH Crystal River, often within the hour.",
    places: ["Downtown Crystal River", "Kings Bay", "Three Sisters Springs area", "Fort Island Trail", "Crystal River Mall area", "Pine Ridge", "Citrus Hills"],
    focus: [
      ["Hospital visits", "Bedside notary at TGH Crystal River, usually within 1 hour, with witnesses brought along."],
      ["Waterfront closings", "Deeds and loan signings for homes on Kings Bay and the canals."],
      ["Small business and tourism", "Contracts, affidavits and employee forms for dive shops, tour operators and restaurants."],
    ],
  },
  {
    slug: "inverness-florida",
    name: "Inverness",
    county: "Citrus County",
    intro:
      "Inverness is the county seat, about 30 minutes east. We come to homes, offices, the courthouse area and HCA Florida Citrus Hospital.",
    places: ["Downtown Inverness", "Citrus County Courthouse area", "Lake Henderson", "Whispering Pines", "Inverness Highlands", "Floral City"],
    focus: [
      ["Hospital and senior living", "Bedside notary at HCA Florida Citrus Hospital (Citrus Memorial) and the senior communities around the lakes."],
      ["Court and county paperwork", "Affidavits and sworn statements before your trip to the Citrus County Clerk of Courts."],
      ["Deeds and estates", "Quit claim deeds, wills and powers of attorney, with two witnesses."],
    ],
  },
  {
    slug: "lecanto-florida",
    name: "Lecanto",
    county: "Citrus County",
    intro:
      "Lecanto sits in the middle of the county, close to Homosassa. We handle home visits and visits to the Citrus County Detention Facility.",
    places: ["Lecanto Highway (CR 491)", "College of Central Florida Citrus Campus area", "Black Diamond", "Citrus Hills", "Terra Vista"],
    focus: [
      ["Jail visits", "Scheduled notary visits at the Citrus County Detention Facility on Woodland Ridge Drive."],
      ["Golf and gated communities", "Home visits in Black Diamond, Terra Vista and Citrus Hills for closings and estate documents."],
      ["Students and families", "Online notarization when you cannot get away during the day."],
    ],
  },
  {
    slug: "beverly-hills-florida",
    name: "Beverly Hills",
    county: "Citrus County",
    intro:
      "Beverly Hills is a quiet retirement community north of Lecanto. We come to you so you never have to drive for a notary.",
    places: ["Beverly Hills Boulevard", "Pine Ridge", "Citrus Springs border", "CR 491 corridor"],
    focus: [
      ["Senior paperwork", "Powers of attorney, healthcare surrogates and living wills, signed in your living room."],
      ["Pensions and retirement forms", "Pension, annuity and retirement account forms that need a notary, done the same week."],
      ["Out of state family", "Children and grandchildren up north can sign online by video while you sign in person."],
    ],
  },
  {
    slug: "citrus-springs-florida",
    name: "Citrus Springs",
    county: "Citrus County",
    intro:
      "Citrus Springs is one of the fastest growing parts of the county. We come out for new construction closings and family paperwork.",
    places: ["North Citrus Springs Boulevard", "Citrus Springs Golf area", "Dunnellon border", "US 41 corridor"],
    focus: [
      ["New construction", "Closing documents, deeds and contractor paperwork for new homes."],
      ["Families moving in", "VIN verifications for cars coming from out of state, plus travel consent letters."],
      ["Estate planning", "Wills and powers of attorney with witnesses arranged."],
    ],
  },
  {
    slug: "hernando-florida",
    name: "Hernando",
    county: "Citrus County",
    intro:
      "Hernando is up on Lake Hernando, between Inverness and Citrus Springs. We come to your home, the lake or the TGH emergency center area.",
    places: ["Lake Hernando", "Arbor Lakes", "Citrus Hills", "Norvell Bryant Highway (CR 486)", "Withlacoochee State Trail"],
    focus: [
      ["Senior living", "Bedside and home visits for powers of attorney and healthcare documents."],
      ["Real estate", "Deeds and refinance signings."],
      ["Vehicle paperwork", "Bills of sale and title affidavits."],
    ],
  },
  {
    slug: "weeki-wachee-florida",
    name: "Weeki Wachee",
    county: "Hernando County",
    intro:
      "Weeki Wachee is just south across the county line. We drive down US 19 for home visits, river homes and the hospitals in Spring Hill and Brooksville.",
    places: ["Weeki Wachee River", "Hernando Beach", "Royal Highlands", "Weeki Wachee Springs State Park area", "US 19 and SR 50"],
    focus: [
      ["River and canal homes", "Closings and deeds for waterfront property."],
      ["Hospital visits", "Bedside notary at HCA Florida Oak Hill, TGH Brooksville and TGH Spring Hill."],
      ["Families", "Powers of attorney, wills and travel consent letters."],
    ],
  },
];

export const townBySlug = (slug) => TOWNS.find((t) => t.slug === slug);
