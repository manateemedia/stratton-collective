import { IMG } from "./images";

// Facilities we travel to. Addresses checked Nov 2026 against hospital, sheriff and county sites.
// We are not affiliated with any of these facilities.

const H = (o) => ({ image: IMG.hospitalRoom, ...o });

// Hospitals close enough to our East Riverside base that we promise a notary at the bedside within 1 hour.
export const ONE_HOUR_PROMISE = "At the bedside within 1 hour";
export const ONE_HOUR_FINE_PRINT = "For requests during our hours, 6am to 10pm, 7 days a week. Emergency rate, $275 flat.";

export const HOSPITALS = [
  H({
    slug: "dell-seton-medical-center-notary",
    withinHour: true,
    seoTitle: "Dell Seton Medical Center Notary | Bedside Notary Downtown Austin",
    aliases: ["Dell Seton notary", "notary at Dell Seton", "UT Dell Seton hospital notary", "Brackenridge hospital notary"],
    name: "Dell Seton Medical Center at The University of Texas",
    short: "Dell Seton",
    address: "1500 Red River St, Austin, TX 78701",
    city: "Austin",
    intro: "Bedside notary at Dell Seton Medical Center, downtown Austin's Level I trauma center. We can be at the bedside within 1 hour.",
    notes: [
      "We meet patients in their room, a family lounge or any space the unit allows.",
      "Trauma and ICU stays often bring sudden paperwork: powers of attorney, medical powers of attorney and HIPAA releases.",
      "Downtown parking takes time, so tell us the room and unit when you book and we build that in.",
    ],
  }),
  H({
    slug: "st-davids-medical-center-notary",
    withinHour: true,
    seoTitle: "St. David's Medical Center Notary | Bedside Visits in Central Austin",
    aliases: ["St. David's hospital notary", "notary at St. David's Medical Center", "St. David's Rehabilitation Hospital notary"],
    name: "St. David's Medical Center",
    short: "St. David's Medical Center",
    address: "919 E 32nd St, Austin, TX 78705",
    city: "Austin",
    image: IMG.hospitalBed,
    intro: "Notary visits for patients and families at St. David's Medical Center in central Austin, including St. David's Rehabilitation Hospital. We can be there within 1 hour.",
    notes: [
      "We come to the patient's room and work around rounds, therapy and meals.",
      "Rehab patients often need a power of attorney or medical power of attorney before discharge. We can usually come the same day.",
    ],
  }),
  H({
    slug: "ascension-seton-medical-center-austin-notary",
    withinHour: true,
    seoTitle: "Ascension Seton Medical Center Austin Notary | Bedside Visits",
    aliases: ["Seton Medical Center notary", "Seton hospital notary Austin", "notary at Seton on 38th Street"],
    name: "Ascension Seton Medical Center Austin",
    short: "Ascension Seton Austin",
    address: "1201 W 38th St, Austin, TX 78705",
    city: "Austin",
    image: IMG.hospitalLobby,
    intro: "Bedside notary at Ascension Seton Medical Center Austin on 38th Street. We can be there within 1 hour, 7 days a week.",
    notes: [
      "Many families still call it Seton on 38th. We meet patients in their room or a waiting area.",
      "New parents in the birthing center sometimes need documents notarized too. We keep it quick and quiet.",
    ],
  }),
  H({
    slug: "st-davids-north-austin-medical-center-notary",
    seoTitle: "St. David's North Austin Medical Center Notary | Bedside Visits",
    aliases: ["North Austin Medical Center notary", "St. David's Women's Center of Texas notary", "notary near the Domain hospital"],
    name: "St. David's North Austin Medical Center",
    short: "St. David's North Austin",
    address: "12221 N MoPac Expy, Austin, TX 78758",
    city: "Austin",
    image: IMG.hospitalBed,
    intro: "Notary visits at St. David's North Austin Medical Center on MoPac, including St. David's Women's Center of Texas and St. David's Children's Hospital.",
    notes: [
      "Parents and guardians can sign without leaving their family member's floor.",
      "Tell us the building and room when you book, since the campus has several towers.",
    ],
  }),
  H({
    slug: "st-davids-south-austin-medical-center-notary",
    withinHour: true,
    seoTitle: "St. David's South Austin Medical Center Notary | Bedside Visits",
    aliases: ["South Austin hospital notary", "South Austin Medical Center notary", "notary on Ben White"],
    name: "St. David's South Austin Medical Center",
    short: "St. David's South Austin",
    address: "901 W Ben White Blvd, Austin, TX 78704",
    city: "Austin",
    intro: "Bedside notary at St. David's South Austin Medical Center on Ben White Boulevard. We can be there within 1 hour.",
    notes: [
      "We meet patients in their room or a family area and bring witnesses when a document calls for them.",
      "Out of town relatives can join by video when the document allows it.",
    ],
  }),
  H({
    slug: "dell-childrens-medical-center-notary",
    withinHour: true,
    seoTitle: "Dell Children's Medical Center Notary | Notary for Parents at Mueller",
    aliases: ["Dell Children's hospital notary", "children's hospital notary Austin", "notary at Mueller hospital"],
    name: "Dell Children's Medical Center",
    short: "Dell Children's",
    address: "4900 Mueller Blvd, Austin, TX 78723",
    city: "Austin",
    image: IMG.holdingHands,
    intro: "Notary visits for parents, guardians and families at Dell Children's Medical Center in Mueller. We can be there within 1 hour.",
    notes: [
      "Parents often need guardianship paperwork, travel consent letters, affidavits or insurance forms notarized while their child is admitted.",
      "We come to the family lounge or the room so you don't have to leave your child.",
    ],
  }),
  H({
    slug: "heart-hospital-of-austin-notary",
    withinHour: true,
    seoTitle: "Heart Hospital of Austin Notary | Bedside Visits on North Lamar",
    aliases: ["Heart Hospital notary", "notary at Heart Hospital of Austin", "cardiac hospital notary Austin"],
    name: "Heart Hospital of Austin",
    short: "Heart Hospital of Austin",
    address: "3801 N Lamar Blvd, Austin, TX 78756",
    city: "Austin",
    image: IMG.hospitalBed,
    intro: "Notary visits for patients and families at Heart Hospital of Austin on North Lamar. We can be there within 1 hour.",
    notes: [
      "Heart surgery often brings sudden paperwork: powers of attorney, medical powers of attorney and directives to physicians.",
      "The patient must be alert and able to understand what they are signing. If timing matters, call and we plan around the care team.",
    ],
  }),
  H({
    slug: "ascension-seton-southwest-notary",
    seoTitle: "Ascension Seton Southwest Notary | Bedside Visits in Southwest Austin",
    aliases: ["Seton Southwest notary", "hospital notary FM 1826", "southwest Austin hospital notary"],
    name: "Ascension Seton Southwest Hospital",
    short: "Ascension Seton Southwest",
    address: "7900 FM 1826, Austin, TX 78737",
    city: "Austin",
    image: IMG.signingTable,
    intro: "Notary visits at Ascension Seton Southwest Hospital, serving southwest Austin and the Hill Country.",
    notes: [
      "We schedule visits around care times and bring witnesses if a document needs them.",
    ],
  }),
  H({
    slug: "st-davids-round-rock-medical-center-notary",
    seoTitle: "St. David's Round Rock Medical Center Notary | Bedside Visits",
    aliases: ["Round Rock hospital notary", "St. David's Round Rock notary", "Round Rock Medical Center notary"],
    name: "St. David's Round Rock Medical Center",
    short: "St. David's Round Rock",
    address: "2400 Round Rock Ave, Round Rock, TX 78681",
    city: "Round Rock",
    image: IMG.hospitalLobby,
    intro: "Bedside notary at St. David's Round Rock Medical Center, including the Heart Hospital of Austin at St. David's Round Rock.",
    notes: [
      "Round Rock visits are usually same day. Call or text for the quickest time.",
    ],
  }),
  H({
    slug: "ascension-seton-williamson-notary",
    seoTitle: "Ascension Seton Williamson Notary | Bedside Visits in Round Rock",
    aliases: ["Seton Williamson notary", "Seton Round Rock notary", "Williamson County hospital notary"],
    name: "Ascension Seton Williamson",
    short: "Ascension Seton Williamson",
    address: "201 Seton Pkwy, Round Rock, TX 78665",
    city: "Round Rock",
    intro: "Notary visits for patients and families at Ascension Seton Williamson in Round Rock.",
    notes: [
      "We meet patients in their room and work around the care team.",
    ],
  }),
  H({
    slug: "ascension-seton-hays-notary",
    seoTitle: "Ascension Seton Hays Notary | Bedside Visits in Kyle",
    aliases: ["Seton Hays notary", "Kyle hospital notary", "Hays County hospital notary"],
    name: "Ascension Seton Hays",
    short: "Ascension Seton Hays",
    address: "6001 Kyle Pkwy, Kyle, TX 78640",
    city: "Kyle",
    image: IMG.seniorCouple,
    intro: "Scheduled bedside notary visits at Ascension Seton Hays in Kyle.",
    notes: [
      "Visits to Kyle are scheduled ahead. Call and we will tell you the soonest time.",
    ],
  }),
];

export const JAILS = [
  {
    slug: "travis-county-jail-notary",
    name: "Travis County Jail (Central Booking)",
    short: "Travis County Jail",
    address: "500 W 10th St, Austin, TX 78701",
    city: "Austin",
    kind: "county",
    image: IMG.courthouse,
    intro: "Notary visits at the downtown Travis County Jail and Central Booking Facility, run by the Travis County Sheriff's Office.",
    notes: [
      "Have the inmate's full name, date of birth and jail ID or booking number ready.",
      "Professional visit rules change. We confirm them with the facility before every visit.",
    ],
  },
  {
    slug: "travis-county-correctional-complex-notary",
    name: "Travis County Correctional Complex",
    short: "Travis County Correctional Complex",
    address: "3614 Bill Price Rd, Del Valle, TX 78617",
    city: "Del Valle",
    kind: "county",
    image: IMG.paperStack,
    intro: "Notary visits at the Travis County Correctional Complex in Del Valle, near the airport.",
    notes: [
      "This is the larger Travis County facility. Tell us which building the inmate is housed in if you know it.",
      "We plan identification with staff before the visit, since IDs are usually held in property.",
    ],
  },
  {
    slug: "williamson-county-jail-notary",
    name: "Williamson County Jail",
    short: "Williamson County Jail",
    address: "306 W 4th St, Georgetown, TX 78626",
    city: "Georgetown",
    kind: "county",
    image: IMG.courthouse,
    intro: "Scheduled notary visits at the Williamson County Jail in Georgetown.",
    notes: [
      "Jail reception is at the north end of the Sheriff's Office. We confirm visit rules before we drive up.",
    ],
  },
  {
    slug: "hays-county-jail-notary",
    name: "Hays County Jail",
    short: "Hays County Jail",
    address: "1307 Uhland Rd, San Marcos, TX 78666",
    city: "San Marcos",
    kind: "county",
    image: IMG.paperStack,
    intro: "Scheduled notary visits at the Hays County Jail in San Marcos.",
    notes: [
      "Visits to San Marcos are scheduled ahead. We coordinate with the facility so the trip is not wasted.",
    ],
  },
];

export const EVERYDAY = [
  {
    slug: "notary-at-your-home",
    short: "Your home",
    title: "Home Notary Visits Austin TX | Notary Comes to Your House",
    description: "A mobile notary comes to your house, apartment or condo in Austin and the surrounding area. Same day, evenings and weekends. Witnesses and printing available.",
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
    title: "Office Notary Austin TX | Notary Comes to Your Workplace",
    description: "Skip the trip. A mobile notary comes to your office, job site or business in Austin for employee forms, contracts, lien waivers and closings.",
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
    title: "Meet a Notary at a Coffee Shop or Library in Austin",
    description: "Meet a mobile notary at an Austin coffee shop, library, restaurant or other public place. Quick, convenient and on your schedule.",
    h1: "Meet a notary at a coffee shop",
    lead: "Pick a coffee shop, library, restaurant or any public spot that's easy for you. We'll meet you there and be done before your coffee gets cold.",
    image: IMG.cafeTable,
    side: IMG.writingClose,
    good: ["People who'd rather not have a visitor at home", "Meeting halfway between two signers", "Students and staff near UT campus", "A quick signing between errands"],
    tips: ["Choose a spot with a table and seating", "Send us the exact location when you book", "Quiet corners work best for private documents"],
  },
  {
    slug: "notary-in-parking-lot",
    short: "A parking lot",
    title: "Curbside Notary Austin | Meet in a Parking Lot",
    description: "Curbside mobile notary in Austin. Meet us in a parking lot and sign from your car. Fast for single documents and busy days.",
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
  { slug: "hospital-notary-austin", title: "Hospitals", image: IMG.hospitalRoom },
  { slug: "jail-notary-austin", title: "Jails and prisons", image: IMG.courthouse },
  { slug: "nursing-home-notary-austin", title: "Nursing homes and assisted living", image: IMG.seniorCouple },
];

// Austin favorites on the home page tiles. Each one opens the chat quiz. Entries without an image show as a
// plain ink tile: we have no photo we are allowed to use of those businesses yet (Nicolette to take her own).
// We are not affiliated with any business named here; do not use their logos or their own photos.
export const AUSTIN_SPOTS = [
  { title: "Barton Springs", image: IMG.bartonSprings },
  { title: "Zilker Park", image: IMG.zilkerPark },
  { title: "South Congress", image: IMG.southCongress },
  { title: "Lady Bird Lake", image: IMG.ladyBirdLake },
  { title: "The Capitol", image: IMG.texasCapitol },
  { title: "UT campus", image: IMG.utTower },
  { title: "P. Terry's", note: "Burgers, shakes and a signature." },
  { title: "Terry Black's", note: "Sign while the brisket rests." },
  { title: "The H-E-B parking lot", note: "Obviously. We'll come to your window." },
];

export const placeBySlug = (slug) => HOSPITALS.find((p) => p.slug === slug) || JAILS.find((p) => p.slug === slug);
export const isHospital = (p) => HOSPITALS.includes(p);

export const everydayBySlug = (slug) => EVERYDAY.find((e) => e.slug === slug);
