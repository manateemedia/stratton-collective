import { IMG } from "./images";

// Facilities we travel to. Addresses checked Nov 2026 against hospital, sheriff and county sites.
// We are not affiliated with any of these facilities.

const H = (o) => ({ image: IMG.hospitalRoom, ...o });

// Hospitals close enough to our Homosassa base that we promise a notary at the bedside within 1 hour.
export const ONE_HOUR_PROMISE = "At the bedside within 1 hour";
export const ONE_HOUR_FINE_PRINT = "For requests during our hours, 6am to 10pm, 7 days a week. Emergency rate, $275 flat.";

export const HOSPITALS = [
  H({
    slug: "tgh-crystal-river-hospital-notary",
    withinHour: true,
    seoTitle: "TGH Crystal River Hospital Notary | Bedside Notary in Crystal River",
    aliases: ["Tampa General Hospital Crystal River notary", "Seven Rivers hospital notary", "Bravera Seven Rivers notary", "Crystal River hospital notary"],
    name: "Tampa General Hospital Crystal River",
    short: "TGH Crystal River",
    address: "6201 N Suncoast Blvd, Crystal River, FL 34428",
    city: "Crystal River",
    intro: "Bedside notary at TGH Crystal River on US 19, formerly Seven Rivers Regional and Bravera Health Seven Rivers. It is the closest hospital to Homosassa, and we can be at the bedside within 1 hour.",
    notes: [
      "Tell us the patient's room number and unit when you book. We meet patients in their room or any space the unit allows.",
      "Florida powers of attorney and wills need two witnesses. We bring them, so hospital staff do not have to sign.",
      "The patient must be alert and able to understand what they are signing. If timing matters, call and we will plan around the care team.",
    ],
  }),
  H({
    slug: "hca-florida-citrus-hospital-notary",
    withinHour: true,
    seoTitle: "HCA Florida Citrus Hospital Notary | Bedside Notary in Inverness",
    aliases: ["Citrus Memorial notary", "Citrus Memorial Hospital notary", "HCA Citrus hospital notary", "Inverness hospital notary"],
    name: "HCA Florida Citrus Hospital",
    short: "HCA Florida Citrus Hospital",
    address: "502 W Highland Blvd, Inverness, FL 34452",
    city: "Inverness",
    image: IMG.hospitalBed,
    intro: "Notary visits for patients and families at HCA Florida Citrus Hospital in Inverness, still called Citrus Memorial by most locals. We can be there within 1 hour.",
    notes: [
      "Sudden hospital stays bring sudden paperwork: powers of attorney, healthcare surrogates, living wills and HIPAA releases. We can usually come the same day.",
      "We bring two witnesses for documents that need them.",
    ],
  }),
  H({
    slug: "hca-florida-oak-hill-hospital-notary",
    seoTitle: "HCA Florida Oak Hill Hospital Notary | Bedside Visits in Brooksville",
    aliases: ["Oak Hill Hospital notary", "notary at Oak Hill Hospital", "Brooksville hospital notary", "Spring Hill Oak Hill notary"],
    name: "HCA Florida Oak Hill Hospital",
    short: "HCA Florida Oak Hill",
    address: "11375 Cortez Blvd, Brooksville, FL 34613",
    city: "Brooksville",
    image: IMG.hospitalLobby,
    intro: "Bedside notary at HCA Florida Oak Hill Hospital on Cortez Boulevard, the largest hospital in Hernando County. Same day visits most days.",
    notes: [
      "Oak Hill serves a lot of Citrus County families too. We drive down from Homosassa for same day visits.",
      "Give us the room number and tower when you book.",
    ],
  }),
  H({
    slug: "tgh-brooksville-hospital-notary",
    seoTitle: "TGH Brooksville Hospital Notary | Bedside Notary in Brooksville",
    aliases: ["Tampa General Hospital Brooksville notary", "Brooksville Regional notary", "Bravera Brooksville notary"],
    name: "Tampa General Hospital Brooksville",
    short: "TGH Brooksville",
    address: "17240 Cortez Blvd, Brooksville, FL 34601",
    city: "Brooksville",
    image: IMG.holdingHands,
    intro: "Notary visits for patients and families at TGH Brooksville, formerly Brooksville Regional and Bravera Health Brooksville.",
    notes: ["We schedule Brooksville visits ahead when we can, and same day when we cannot."],
  }),
  H({
    slug: "tgh-spring-hill-hospital-notary",
    seoTitle: "TGH Spring Hill Hospital Notary | Bedside Notary in Spring Hill",
    aliases: ["Tampa General Hospital Spring Hill notary", "Spring Hill Regional notary", "Bravera Spring Hill notary", "Spring Hill hospital notary"],
    name: "Tampa General Hospital Spring Hill",
    short: "TGH Spring Hill",
    address: "10461 Quality Dr, Spring Hill, FL 34609",
    city: "Spring Hill",
    image: IMG.signingTable,
    intro: "Bedside notary at TGH Spring Hill, formerly Spring Hill Regional and Bravera Health Spring Hill, including new parents in the maternity unit.",
    notes: ["Parents and guardians can sign travel consent letters, guardianship and insurance forms without leaving the floor."],
  }),
  H({
    slug: "encompass-health-rehab-spring-hill-notary",
    seoTitle: "Encompass Health Rehab Hospital of Spring Hill Notary | Bedside Visits",
    aliases: ["Encompass Health Spring Hill notary", "rehab hospital notary Brooksville", "HealthSouth Spring Hill notary"],
    name: "Encompass Health Rehabilitation Hospital of Spring Hill",
    short: "Encompass Health Spring Hill",
    address: "12440 Cortez Blvd, Brooksville, FL 34613",
    city: "Brooksville",
    image: IMG.rehabWeights,
    side: IMG.walkerAssist,
    area: "Cortez Blvd (SR 50), near HCA Florida Oak Hill Hospital",
    intro: "Notary visits at Encompass Health Rehabilitation Hospital of Spring Hill on Cortez Boulevard, for patients recovering from strokes, injuries and surgery.",
    notes: [
      "Rehab stays are a common time to update powers of attorney and healthcare documents before going home. We schedule around therapy sessions.",
      "Florida powers of attorney and wills need two witnesses. We bring them, so hospital staff don't have to sign.",
      "A patient who can't sign their name after a stroke can direct someone else to sign for them in front of us, if they understand and can communicate.",
    ],
  }),
  H({
    slug: "springbrook-hospital-notary",
    seoTitle: "Springbrook Hospital Notary | Brooksville",
    aliases: ["Springbrook Hospital notary", "Springbrook Behavioral Hospital notary", "psychiatric hospital notary Brooksville"],
    name: "Springbrook Hospital",
    short: "Springbrook Hospital",
    address: "7007 Grove Rd, Brooksville, FL 34609",
    city: "Brooksville",
    image: IMG.gardenFlowers,
    side: IMG.coupleCouch,
    area: "Grove Rd, between Brooksville and Spring Hill",
    intro: "Notary visits at Springbrook Hospital, the psychiatric hospital on Grove Road, arranged with the care team so the patient is ready and able to sign.",
    notes: [
      "Call the unit first and ask how they handle outside visitors. Tell us the unit name when you book.",
      "We can only notarize when the patient clearly understands what they are signing. If the care team or we have any doubt, we'll reschedule. That protects the patient and the document.",
      "Common documents: powers of attorney, employer and leave forms, benefits paperwork and affidavits.",
    ],
  }),
];

export const JAILS = [
  {
    slug: "citrus-county-detention-facility-notary",
    name: "Citrus County Detention Facility",
    short: "Citrus County Detention Facility",
    address: "2604 W Woodland Ridge Dr, Lecanto, FL 34461",
    city: "Lecanto",
    kind: "county",
    image: IMG.courthouse,
    intro: "Notary visits at the Citrus County Detention Facility in Lecanto, the county jail for Homosassa, Crystal River and Inverness. CoreCivic runs it for the county.",
    notes: [
      "Have the inmate's full name, date of birth and inmate or booking number ready.",
      "Professional visit rules change. We confirm them with the facility before every visit.",
      "IDs are usually held in property at booking, so we plan identification with staff before we drive over.",
    ],
  },
  {
    slug: "hernando-county-detention-center-notary",
    name: "Hernando County Detention Center",
    short: "Hernando County Jail",
    address: "16425 Spring Hill Dr, Brooksville, FL 34604",
    city: "Brooksville",
    kind: "county",
    image: IMG.paperStack,
    intro: "Scheduled notary visits at the Hernando County Detention Center in Brooksville, run by the Hernando County Sheriff's Office.",
    notes: ["We coordinate with the facility ahead of time so the trip is not wasted."],
  },
];

export const EVERYDAY = [
  {
    slug: "notary-at-your-home",
    short: "Your home",
    title: "Home Notary Visits Homosassa FL | Notary Comes to Your House",
    description: "A mobile notary comes to your house, apartment or condo in Homosassa and all of Citrus County. Same day, evenings and weekends. Witnesses and printing available.",
    h1: "A notary at your kitchen table",
    lead: "Stay home. Tell us the time and what you're signing, and one of our notaries comes to your house, apartment, condo or townhome.",
    image: IMG.livingRoom,
    side: IMG.twoWomenSigning,
    good: ["Families signing powers of attorney, wills and healthcare documents together", "Parents with kids at home or no time to drive across town", "Anyone with limited mobility or no car", "Sellers and buyers signing closing documents at home"],
    tips: ["Clear a table and have good lighting", "Have every signer's ID ready", "Don't sign anything before we arrive", "Pets are fine. We love dogs."],
  },
  {
    slug: "notary-at-your-office",
    short: "Your work",
    title: "Office Notary Homosassa FL | Notary Comes to Your Workplace",
    description: "Skip the trip. A mobile notary comes to your office, job site or business in Homosassa, Crystal River or Inverness for employee forms, contracts, lien waivers and closings.",
    h1: "A notary at your office or job site",
    lead: "Don't take time off. We come to your desk, conference room, job site or front counter, and you're back to work in about 15 minutes.",
    image: IMG.officeMeeting,
    side: IMG.businessDoc,
    good: ["Busy professionals on a lunch break", "Businesses with several employees who need forms notarized", "Contractors signing lien waivers and affidavits on site", "Title companies, law offices and property managers"],
    tips: ["Book a quiet room if you can", "Tell us how many people are signing", "Ask about regular visits for your business"],
  },
  {
    slug: "notary-at-coffee-shop",
    short: "A coffee shop",
    title: "Meet a Notary at a Coffee Shop or Library in Homosassa",
    description: "Meet a mobile notary at a Homosassa or Crystal River coffee shop, library, restaurant or other public place. Quick, convenient and on your schedule.",
    h1: "Meet a notary at a coffee shop",
    lead: "Pick a coffee shop, library, restaurant or any public spot that's easy for you. We'll meet you there and be done before your coffee gets cold.",
    image: IMG.cafeTable,
    side: IMG.writingClose,
    good: ["People who'd rather not have a visitor at home", "Meeting halfway between two signers", "Snowbirds who want to meet near their RV park or marina", "A quick signing between errands"],
    tips: ["Choose a spot with a table and seating", "Send us the exact location when you book", "Quiet corners work best for private documents"],
  },
  {
    slug: "notary-in-parking-lot",
    short: "A parking lot",
    title: "Curbside Notary Homosassa | Meet in a Parking Lot",
    description: "Curbside mobile notary in Homosassa and Citrus County. Meet us in a parking lot and sign from your car. Fast for single documents and busy days.",
    h1: "Curbside notary in any parking lot",
    lead: "In a hurry? Meet us in a parking lot and sign right from your car. Perfect for one or two quick documents.",
    image: IMG.parkingLot,
    side: IMG.penOnPaper,
    good: ["One or two quick documents", "Vehicle bills of sale and affidavits", "Signers who can't easily leave the car", "Meeting between work and home"],
    tips: ["Pick a well-lit lot with a landmark", "Text us your car's make and color when you arrive", "Have your ID out and ready"],
  },
];

export const PLACE_HUBS = [
  ...EVERYDAY.map((e) => ({ slug: e.slug, title: e.short, image: e.image })),
  { slug: "hospital-notary-homosassa", title: "Hospitals", image: IMG.hospitalRoom },
  { slug: "jail-notary-homosassa", title: "Jails and prisons", image: IMG.courthouse },
  { slug: "nursing-home-notary-homosassa", title: "Nursing homes and rehab", image: IMG.seniorCouple },
  { slug: "assisted-living-notary-homosassa", title: "Assisted living and memory care", image: IMG.holdingHands },
];

export const placeBySlug = (slug) => HOSPITALS.find((p) => p.slug === slug) || JAILS.find((p) => p.slug === slug);
export const isHospital = (p) => HOSPITALS.includes(p);

export const everydayBySlug = (slug) => EVERYDAY.find((e) => e.slug === slug);
