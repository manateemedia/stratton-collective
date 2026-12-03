import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";

// Apostille services: shared by every site (same file on main, atx-site and homosassa-site).
// SITE.region picks the home state's details. Facts checked Dec 2, 2026 against:
// Florida DOS (dos.fl.gov/sunbiz/other-services/apostille-notarial-certification), Texas SOS (sos.state.tx.us/statdoc),
// U.S. Department of State Office of Authentications (travel.state.gov), HCCH news (hcch.net).
const TX = SITE.region === "TX";

export const HOME = TX
  ? {
      state: "Texas",
      office: "Texas Secretary of State, Authentications Unit",
      fee: "$15 per document ($10 for international adoption documents)",
      feeShort: "$15",
      inPerson: "The Secretary of State's office in Austin takes walk-in and scheduled requests (in-person services moved to 400 W. 15th Street in 2026), plus mail requests.",
      certificate: "Texas issues a universal apostille: it works as an apostille for Apostille Convention countries and as an authentication for other countries.",
      notary: "Documents notarized by a Texas notary, Texas vital records, Texas court records and Texas business records",
    }
  : {
      state: "Florida",
      office: "Florida Department of State, Division of Corporations, Apostille Section (Tallahassee)",
      fee: "$10 per document, or $20 for documents certified by a Florida county Clerk of Court",
      feeShort: "$10 to $20",
      inPerson: "Florida processes apostille requests by mail and courier to its Tallahassee office.",
      certificate: "Florida issues an apostille for Apostille Convention countries and a notarial certificate for other countries.",
      notary: "Documents notarized by a Florida notary, Florida vital records, Florida court records certified by the Clerk, school transcripts and Florida business records",
    };

export const PRICE_RANGE = "$250 to $1,200";
export const PRICES = [
  ["One document, one state, standard service", "From $250", "Most birth, marriage and notarized documents going to an Apostille Convention country."],
  ["Rush service", "From $350", "When you have a deadline. We put your order at the front of our line."],
  ["Federal documents (FBI background checks, federal agency records)", "From $400", "Apostilled by the U.S. Department of State in Washington, D.C."],
  ["Embassy legalization (countries outside the Apostille Convention)", "From $650", "State or federal certificate, then the destination country's embassy or consulate."],
  ["Several documents, several states or multi-step orders", "Up to $1,200+", "Quoted by the document. Families and businesses often save by sending everything together."],
];

// Pricing table on /apostille-services. Prices are starting prices per order of one document.
export const PLANS = [
  {
    name: "Standard apostille", price: "250", unit: "per document", featured: true, badge: "Most orders",
    desc: "One state document going to an Apostille Convention country.",
    features: ["We review the document before anything is sent", "State fee and request forms handled", "Tracked return shipping in the U.S.", "Timeline in writing with your quote"],
  },
  {
    name: "Rush apostille", price: "350", unit: "per document",
    desc: "For a deadline. Your order goes to the front of our line.",
    features: ["Everything in Standard", "Walk-in or courier routes where the state allows", "Updates at every step", "Expedited return shipping"],
  },
  {
    name: "Federal apostille", price: "400", unit: "per document",
    desc: "FBI background checks and other federal records.",
    features: ["Submitted to the U.S. Department of State", "Form DS-4194 prepared for you", "Original checked so it isn't rejected", "Embassy step added if your country needs it"],
  },
  {
    name: "Embassy legalization", price: "650", unit: "per document",
    desc: "For countries outside the Apostille Convention, like the UAE and Qatar.",
    features: ["State, federal and embassy steps handled", "Embassy fees quoted up front", "Appointment and courier handling", "Shipping to you or overseas"],
  },
];

export const STEPS = [
  ["Request a quote", "Tell us the documents, the country they are going to and the state they came from. We reply with a flat price and a timeline, usually the same business day."],
  ["We check and prepare", "We review your documents before anything is sent, get certified copies or notarize when needed, and fill out every request form."],
  ["We submit and track", "We send your documents to the right Secretary of State, the U.S. Department of State and, when needed, the embassy, and follow them through."],
  ["You get them back", "Your apostilled documents come back by tracked shipping to you, or straight to the person or office overseas."],
];

export const DOC_TYPES = [
  "Birth certificate", "Marriage certificate", "Divorce decree", "Death certificate", "Diploma", "School transcript",
  "FBI background check", "State or local background check", "Power of attorney", "Affidavit or sworn statement",
  "Business documents (articles, good standing, resolutions)", "Court documents", "Adoption documents", "Medical or vaccination records",
  "Translation", "Other",
];

export const STATES = [
  "Florida", "Texas", "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia",
  "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts",
  "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico",
  "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
  "Federal (FBI, U.S. agency or federal court)", "More than one state", "Not sure",
];

export const HUB_FAQS = [
  ["What is an apostille?", "An apostille is a certificate added by a government office that proves a signature, seal or stamp on a U.S. public document is real, so the document is accepted in another country that belongs to the 1961 Apostille Convention."],
  ["How much does an apostille cost?", `Our apostille service runs ${PRICE_RANGE}, depending on the number of documents, the state, the country and how fast you need it. Your quote is a flat price you see before we start.`],
  ["Which office issues my apostille?", "The state where the document was issued or notarized. A Florida birth certificate goes to Florida, a New York diploma goes to New York. Federal documents, like FBI background checks, go to the U.S. Department of State."],
  ["Do you handle documents from other states?", "Yes. We handle apostilles for documents from all 50 states and Washington, D.C., plus federal documents and embassy legalization."],
  ["What if my country isn't in the Apostille Convention?", "Then the document needs embassy or consular legalization instead. We handle the whole chain: state certificate, U.S. Department of State authentication and the embassy."],
  ["How long does it take?", "It depends on the state and the country. Many state apostilles take one to three weeks door to door, federal documents can take much longer, and rush options are often available. Your quote includes a timeline."],
  ["Can you notarize my document first?", `Yes. Many documents, like powers of attorney, affidavits and copies of diplomas, must be notarized before they can be apostilled. We notarize in person or online and handle the apostille in one order.`],
];

// Articles under /apostille-services/[slug]
const GUIDES_BASE = [
  {
    slug: "what-is-an-apostille",
    title: "What Is an Apostille? A Plain-English Guide",
    description: "What an apostille is, who issues it, which countries accept it and how it differs from notarization and embassy legalization.",
    image: IMG.passportStamps,
    sections: [
      { h: "The short answer", p: ["An apostille is a certificate that proves the signature, seal or stamp on a public document is genuine. It lets a U.S. document be accepted in another country without being re-verified by that country's embassy.", "It comes from the 1961 Hague Apostille Convention. The Convention had 130 Contracting Parties as of mid-2026, after Algeria joined, and Viet Nam joined in September 2026."] },
      { h: "Who issues it", ul: ["State documents (birth and marriage certificates, court records, documents notarized in that state): the Secretary of State, or the equivalent office, where the document was issued or notarized", "Federal documents (FBI background checks, documents signed by federal officials): the U.S. Department of State, Office of Authentications", "A notary does not issue apostilles. A notary often notarizes the document first so the state can apostille it"] },
      { h: "What an apostille does not do", p: ["An apostille does not translate your document, prove that what it says is true, or make it legally valid abroad. It only confirms that the official who signed it is real. The receiving country may still ask for a certified translation."] },
      { h: "Apostille or legalization?", p: ["If the destination country belongs to the Apostille Convention, you need an apostille. If it doesn't, the document goes through embassy or consular legalization instead, which has more steps. We tell you which one you need when you request a quote."] },
    ],
    faqs: [
      ["Does an apostille expire?", "The apostille itself does not expire, but many countries want documents, especially background checks and vital records, issued within the last 3 to 6 months."],
      ["Can I get an apostille on a photocopy?", "Not on a plain photocopy. You need an original certified copy, or a copy that a notary has properly certified where state law allows it."],
    ],
  },
  {
    slug: "apostille-vs-notarization",
    title: "Apostille vs. Notarization: What's the Difference?",
    description: "A notary verifies the signer. An apostille verifies the official. Here's when you need one, the other or both.",
    image: IMG.stampOnDoc,
    sections: [
      { h: "Notarization", p: ["A notary checks the signer's ID, watches them sign and adds a notarial certificate. Notarization is for the person signing."] },
      { h: "Apostille", p: ["An apostille is issued by a government office and confirms that the notary, clerk or registrar who signed the document was a real official. It is for the document's trip overseas."] },
      { h: "When you need both", ul: ["Powers of attorney, affidavits and consent letters to be used abroad: notarize first, then apostille", "Copies of diplomas and transcripts, in many states: notarized copy or school certification, then apostille", "Translations: the translator signs a notarized statement, then that is apostilled"] },
      { h: "When you only need the apostille", p: ["Vital records, court records and many government documents already carry an official's signature and seal, so they go straight to the state for an apostille, as long as you have an original certified copy."] },
    ],
    faqs: [
      ["Can any notary notarize a document for an apostille?", `The notary must be commissioned in the state that will issue the apostille. A document notarized in ${HOME.state} gets its apostille from ${HOME.state}.`],
      ["Can an online notarization be apostilled?", "Usually yes. The apostille comes from the state that commissioned the online notary. Check that the receiving country accepts electronically notarized documents."],
    ],
  },
  {
    slug: "apostille-vs-embassy-legalization",
    title: "Apostille vs. Embassy Legalization: Which Does Your Country Need?",
    description: "How to tell if your destination country accepts an apostille or needs embassy legalization, and what each process involves.",
    image: IMG.passport,
    sections: [
      { h: "It depends on the destination country", p: ["Countries that belong to the 1961 Apostille Convention accept an apostille. Countries that don't need embassy or consular legalization, a longer chain of certificates."] },
      { h: "Recent members", p: ["The list keeps growing. China (2023), Canada (January 2024), Bangladesh (2025), Algeria (July 2026) and Viet Nam (September 2026) now accept apostilles, so documents going there no longer need embassy legalization."] },
      { h: "Countries that still need legalization", p: ["Examples include the United Arab Emirates, Qatar, Kuwait and Thailand. Rules change, so we confirm the current requirement for your country when we quote."] },
      { h: "How legalization works", ul: ["Step 1: the state (or the U.S. Department of State, for federal documents) certifies the document", "Step 2: the U.S. Department of State authenticates the state certificate", "Step 3: the destination country's embassy or consulate legalizes it, often with its own fee and appointment rules"] },
    ],
    faqs: [
      ["Is legalization more expensive?", "Usually, because there are more steps and embassy fees. Our embassy legalization service starts at $650."],
      ["How long does legalization take?", "Often several weeks, depending on the embassy. Tell us your deadline and we will tell you what's realistic."],
    ],
  },
  {
    slug: TX ? "texas-apostille-guide" : "florida-apostille-guide",
    title: `How to Get an Apostille in ${HOME.state}`,
    description: `Which ${HOME.state} documents can be apostilled, the state fee, how to submit and how to avoid rejections.`,
    image: IMG.sealedSignatures,
    sections: [
      { h: "Who issues it", p: [`${HOME.state} apostilles come from the ${HOME.office}. ${HOME.certificate}`] },
      { h: "Documents the state will apostille", p: [`${HOME.notary}. Federal documents, like FBI background checks, go to the U.S. Department of State instead, and documents from other states go to that state.`] },
      { h: "State fee", p: [`The state fee is ${HOME.fee}. That fee is separate from the cost of getting certified copies, from notarization and from shipping.`] },
      { h: "How to submit", ul: ["Get an original certified copy or have the document properly notarized", "Fill out the state's apostille request form and name the destination country", "Include the fee and a prepaid return envelope or airbill", HOME.inPerson] },
      { h: "Common reasons for rejection", ul: ["Plain photocopies instead of certified copies", "A notarial certificate missing the venue, date or notary's seal", "A document notarized in a different state", "No destination country listed on the request"] },
    ],
    faqs: [
      [`How long does a ${HOME.state} apostille take?`, "It changes with the state's workload. Allow one to two weeks for state processing plus shipping, or ask us about rush options."],
      ["Can you handle the whole thing for me?", "Yes. We get or check your certified copies, notarize when needed, submit to the state and ship the apostilled documents back to you or overseas."],
    ],
  },
  {
    slug: "fbi-background-check-apostille",
    title: "FBI Background Check Apostille: How It Works",
    description: "Why FBI Identity History Summaries need a federal apostille from the U.S. Department of State, the fee, timing and mistakes to avoid.",
    image: IMG.courthouse,
    sections: [
      { h: "Federal document, federal apostille", p: ["An FBI Identity History Summary is a federal record, so a state Secretary of State cannot apostille it. It goes to the U.S. Department of State, Office of Authentications, which charges $20 per document."] },
      { h: "Steps", ul: ["Get fingerprinted and request your Identity History Summary from the FBI or an FBI-approved channeler", "Keep the original as issued; do not have it notarized or altered", "Submit it to the U.S. Department of State with Form DS-4194, naming the destination country", "If the country is outside the Apostille Convention, take it to that country's embassy next"] },
      { h: "Timing", p: ["Mail processing at the Office of Authentications can take weeks, so start early. Many countries want the background check to be recent, often within 3 to 6 months of when you apply."] },
      { h: "State background checks are different", p: [`A ${HOME.state} background check comes from a state agency, so it is apostilled by ${HOME.state}, not the U.S. Department of State.`] },
    ],
    faqs: [
      ["Should I get my FBI report notarized?", "No. The federal apostille is attached to the FBI record itself. Notarizing it can cause a rejection."],
      ["What does your service cost?", "Federal apostilles start at $400 with us, including preparation and submission. Your quote lists the full price."],
    ],
  },
  {
    slug: "birth-certificate-apostille",
    title: "How to Apostille a Birth Certificate",
    description: "Getting the right certified copy, where to send it and how to apostille a birth certificate for citizenship, residency, marriage abroad or school.",
    image: IMG.lastWill,
    sections: [
      { h: "Start with a new certified copy", p: ["The apostille goes on an original certified copy issued by the state or county vital records office. Hospital certificates and photocopies won't work, and many countries want a copy issued recently."] },
      { h: "Send it to the right state", p: ["The apostille comes from the state where the person was born, not where you live now. A birth certificate from Ohio goes to Ohio even if you live in Florida or Texas. We handle every state."] },
      { h: "Long form vs. short form", p: ["Some countries, especially for citizenship by descent, want the long form (full record) birth certificate with parents' details. Check before ordering so you don't pay twice."] },
      { h: "Translation", p: ["If the country needs a translation, it is usually done after the apostille, so the apostille is translated too. Ask the receiving office which order they want."] },
    ],
    faqs: [
      ["Can I apostille my child's birth certificate?", "Yes. A parent can order the certified copy and request the apostille."],
      ["How much does it cost with you?", "Most single birth certificates going to an Apostille Convention country start at $250, including the state fee and tracked return shipping in your quote."],
    ],
  },
  {
    slug: "marriage-and-divorce-apostille",
    title: "Apostille for Marriage Certificates and Divorce Decrees",
    description: "How to apostille a U.S. marriage certificate or divorce decree for use abroad, including which office certifies it first.",
    image: IMG.handshakeDocs,
    sections: [
      { h: "Marriage certificates", p: ["Marriage records are usually issued by the county where the license was filed, or by the state vital records office. You need a certified copy from one of them, and then the state apostille."] },
      { h: "Divorce decrees", p: [`Divorce decrees are court records. Order a certified copy from the clerk of the court that granted the divorce, then send it to that state for an apostille.${TX ? "" : " In Florida, documents certified by a county Clerk of Court cost $20 per apostille at the state."}`] },
      { h: "Why people need them", ul: ["Registering a marriage abroad", "Changing a name on a foreign passport or ID", "Remarrying in another country", "Residency, spousal visas and citizenship applications"] },
    ],
    faqs: [
      ["Do I need both the marriage certificate and divorce decree?", "If you are remarrying abroad, many countries ask for proof that earlier marriages ended. We can apostille both in one order."],
      ["Can the county and state steps be done together?", "Yes. We order the certified copies and handle the apostille so you only deal with one company."],
    ],
  },
  {
    slug: "diploma-and-transcript-apostille",
    title: "How to Apostille a Diploma or Transcript",
    description: "Apostilles for diplomas and transcripts for jobs, teaching and graduate school abroad, including private schools and universities.",
    image: IMG.fountainPen,
    sections: [
      { h: "Public vs. private schools", p: ["Some public school and university records can be apostilled directly when signed by the registrar. Private school records usually need the registrar to sign a statement in front of a notary first, or a notarized copy where state law allows it."] },
      { h: "Ask the school first", p: ["Many registrars have a standard process for apostille requests, including sealed copies signed in front of a notary. That saves time and avoids rejections."] },
      { h: "Teaching and work visas", p: ["Teaching jobs abroad often ask for an apostilled diploma plus an apostilled FBI background check. We can handle both, even when they come from different offices."] },
    ],
    faqs: [
      ["Can you apostille my diploma from another state?", "Yes. The apostille comes from the state where the school is, and we handle all 50 states."],
      ["Can I apostille a copy instead of my original diploma?", "Often yes, using a certified copy from the school or a notarized copy, depending on the state. We'll tell you which works in your case."],
    ],
  },
  {
    slug: "power-of-attorney-apostille",
    title: "Apostille for a Power of Attorney Used Abroad",
    description: "How to sign, notarize and apostille a power of attorney so a family member or attorney can act for you in another country.",
    image: IMG.holdingHands,
    sections: [
      { h: "Sign, notarize, apostille", p: [`A power of attorney for use abroad is signed in front of a notary, then apostilled by the state where the notary is commissioned. We can notarize in person or online and handle the ${HOME.state} apostille in one order.`] },
      { h: "Use the right form", p: ["Many countries want the power of attorney written in their language, or in both languages side by side, and some want specific wording. Get the form from the attorney or office overseas before you sign."] },
      { h: "Common uses", ul: ["Selling or buying property abroad", "Handling an inheritance or bank account in another country", "Registering a business or vehicle overseas", "Letting a relative handle paperwork while you are in the U.S."] },
    ],
    faqs: [
      ["Can I sign it online?", "Usually yes, with an online notary, and the commissioning state issues the apostille. Confirm the receiving country accepts electronically notarized documents."],
      ["Do witnesses matter?", `Some countries, and some ${HOME.state} documents, need witnesses. We can provide witnesses for $30 each in person or $15 online.`],
    ],
  },
  {
    slug: "business-document-apostille",
    title: "Apostilles for Business Documents",
    description: "Apostilles for articles of incorporation, certificates of good standing, corporate resolutions, IRS Form 6166 and commercial documents.",
    image: IMG.businessDoc,
    sections: [
      { h: "Common business documents", ul: ["Articles of incorporation or organization", "Certificates of good standing or status", "Corporate resolutions and officer certificates (usually notarized first)", "Commercial invoices, contracts and distribution agreements", "IRS Form 6166 (U.S. residency certification), which is federal and goes to the U.S. Department of State"] },
      { h: "Order certified copies first", p: ["State business records need a certified copy from the Secretary of State's corporations division before they can be apostilled. We can order them and the apostille together."] },
      { h: "Embassy legalization for business", p: ["Opening a branch, bank account or distributorship in a country outside the Apostille Convention usually needs embassy legalization, sometimes with chamber of commerce certification. We handle the full chain."] },
    ],
    faqs: [
      ["Can you handle documents for several countries at once?", "Yes. One order can cover several documents and destinations, quoted by the document."],
      ["Do you work with law firms and companies?", "Yes. Businesses can set up an account with monthly invoicing for repeat orders."],
    ],
  },
  {
    slug: "apostille-cost-and-timeline",
    title: "How Much Does an Apostille Cost and How Long Does It Take?",
    description: `Government fees, service costs and realistic timelines for state, federal and embassy apostilles, with our pricing of ${PRICE_RANGE}.`,
    image: IMG.paperStack,
    sections: [
      { h: "Government fees", ul: [`${HOME.state}: ${HOME.fee}`, `${TX ? "Florida: $10 per document, or $20 for county Clerk-certified documents" : "Texas: $15 per document"}`, "U.S. Department of State (federal documents and legalization chains): $20 per document", "Embassy legalization: set by each embassy"] },
      { h: "What a service adds", p: ["A service checks your documents before submission, gets certified copies, notarizes, prepares the forms, submits, tracks and ships. Our apostille service runs $250 to $1,200, depending on the documents, the state, the country and the speed."] },
      { h: "Timelines", ul: ["State apostille: often one to three weeks door to door", "Federal apostille: often several weeks or more by mail", "Embassy legalization: add the embassy's processing time", "Rush options are available for many states"] },
    ],
    faqs: [
      ["Why do quotes vary so much?", "The state, the country, the number of documents and the deadline all change the work involved. Your quote is a flat price before we start."],
      ["Do you offer rush service?", "Yes, from $350 for one document. Tell us your deadline when you request a quote."],
    ],
  },
  {
    slug: "apostille-for-citizenship-by-descent",
    title: "Apostilles for Citizenship by Descent (Italy, Ireland, Poland and More)",
    description: "How to gather and apostille birth, marriage, death and naturalization records for a citizenship by descent application.",
    image: IMG.seniorCouple,
    sections: [
      { h: "A stack of records from many states", p: ["Citizenship by descent usually needs birth, marriage and death records for each generation, often from several states. Each record needs an apostille from the state that issued it, so the stack goes to several offices."] },
      { h: "Check the latest rules", p: ["Countries change their rules. Italy, for example, tightened citizenship by descent in 2025. Confirm your eligibility and the document list with the consulate or your attorney before ordering."] },
      { h: "Naturalization records", p: ["Records from U.S. Citizenship and Immigration Services or federal courts are federal, so they go to the U.S. Department of State or the federal court, not a state office."] },
      { h: "How we help", ul: ["One quote for every record and every state", "We order certified long form copies where needed", "We track each document so the whole set comes back together", "Translations can be arranged after the apostilles"] },
    ],
    faqs: [
      ["Can you handle records from several states?", "Yes. We handle all 50 states plus federal records, in one order."],
      ["Do the records need to be recent?", "Some consulates want recently issued copies. Ask yours before ordering."],
    ],
  },
  {
    slug: "apostille-for-mexico",
    title: "Apostille for Documents Going to Mexico",
    description: "How to apostille U.S. birth certificates, marriage records, powers of attorney and school records for use in Mexico.",
    image: IMG.signingTable,
    sections: [
      { h: "Mexico accepts apostilles", p: ["Mexico belongs to the Apostille Convention, so U.S. documents need an apostille, not embassy legalization."] },
      { h: "Common documents", ul: ["Birth certificates for dual nationality and registering U.S.-born children", "Marriage certificates and divorce decrees for registering a marriage or remarrying", "Powers of attorney for property and bank matters", "Diplomas and transcripts for school and work"] },
      { h: "Translations", p: ["Mexican offices usually want a Spanish translation by an authorized translator (perito traductor), often done in Mexico after the apostille. Ask the receiving office before you order a translation in the U.S."] },
    ],
    faqs: [
      ["Can a power of attorney for Mexico be in Spanish?", "Yes, and that is often preferred. We notarize the signature and the state apostilles it."],
      ["How much does it cost?", "Most single documents start at $250. Your quote is a flat price."],
    ],
  },
];


// Visual extras for each guide: an "at a glance" strip, a step diagram, a comparison table,
// a checklist, a tip and a warning. Merged into APOSTILLE_GUIDES by slug.
const STATE_KEY = TX ? "texas-apostille-guide" : "florida-apostille-guide";
const EXTRAS = {
  "what-is-an-apostille": {
    glance: [["Issued by", "Secretary of State or U.S. Dept. of State"], ["Accepted in", "130 countries"], ["Proves", "The official's signature is real"], ["Does not", "Translate or verify the contents"]],
    steps: [["Document", "Certified copy or notarized original"], ["State or federal office", "Checks the official's signature"], ["Apostille attached", "One page, stapled or bound to it"], ["Used abroad", "No embassy visit needed"]],
    table: { head: ["", "Notarization", "Apostille", "Embassy legalization"], rows: [["Who does it", "Notary public", "Secretary of State or U.S. Dept. of State", "State, U.S. Dept. of State, then embassy"], ["What it proves", "Who signed", "The official is real", "The official is real, for non-member countries"], ["Typical cost with us", "Included in quote", "From $250", "From $650"]] },
    tip: "Ask the office overseas exactly which documents they want and how recent they must be before you order anything. It's the single best way to avoid paying twice.",
  },
  "apostille-vs-notarization": {
    glance: [["Notary checks", "The signer's ID"], ["Apostille checks", "The notary or official"], ["Order", "Notarize first, then apostille"], ["Same state?", "Yes, the notary's state issues it"]],
    steps: [["Sign in front of a notary", "In person or online"], ["Notary completes the certificate", "Venue, date, seal and signature"], ["State apostilles the notary's signature", "Secretary of State"], ["Send it abroad", "With a translation if needed"]],
    checklist: ["Photo ID that matches the name on the document", "Document filled in but not signed", "Witnesses if the country asks for them", "The destination country, so the apostille request names it"],
    warn: "A document notarized in one state can't be apostilled by another state. If you notarize in Florida, Florida issues the apostille.",
  },
  "apostille-vs-embassy-legalization": {
    glance: [["Convention members", "130 countries"], ["Newest", "Algeria and Viet Nam (2026)"], ["Still legalization", "UAE, Qatar, Kuwait, Thailand"], ["Legalization adds", "U.S. Dept. of State and embassy steps"]],
    table: { head: ["", "Apostille", "Embassy legalization"], rows: [["Countries", "Apostille Convention members", "Everyone else"], ["Steps", "1 (state or federal office)", "3 (state, U.S. Dept. of State, embassy)"], ["Typical time", "1 to 3 weeks", "Several weeks or more"], ["Our price", "From $250", "From $650"]] },
    steps: [["State certificate", "Secretary of State"], ["Federal authentication", "U.S. Department of State"], ["Embassy legalization", "Destination country's embassy or consulate"], ["Back to you", "Tracked shipping"]],
    tip: "Countries join the Convention every year. Canada, China, Bangladesh, Algeria and Viet Nam all switched recently, so older advice online may send you through embassy steps you no longer need.",
  },
  [STATE_KEY]: {
    glance: [["Office", TX ? "Texas Secretary of State" : "Florida Department of State"], ["State fee", HOME.feeShort + " per document"], ["Submit", TX ? "Walk-in, appointment or mail" : "Mail or courier"], ["Our service", "From $250"]],
    steps: [["Certified copy or notarization", "Must be a " + HOME.state + " document"], ["Request form", "Name the destination country"], ["Fee and return envelope", HOME.feeShort + " per document"], [HOME.state + " apostille", "Attached and mailed back"]],
    checklist: ["Original certified copy, or a document notarized by a " + HOME.state + " notary", "Completed state request form", "Destination country written on the form", "Fee: " + HOME.fee, "Prepaid return envelope or airbill"],
    warn: "Federal documents (FBI background checks, IRS Form 6166, federal court records) can't be apostilled by " + HOME.state + ". They go to the U.S. Department of State.",
  },
  "fbi-background-check-apostille": {
    glance: [["Issued by", "U.S. Department of State"], ["Government fee", "$20 per document"], ["Form", "DS-4194"], ["Our service", "From $400"]],
    steps: [["Fingerprints", "Live scan or ink card"], ["FBI Identity History Summary", "From the FBI or an approved channeler"], ["U.S. Department of State", "Federal apostille attached"], ["Embassy (if needed)", "For non-Convention countries"]],
    checklist: ["Original FBI Identity History Summary, unaltered", "Issued recently enough for the country (often 3 to 6 months)", "Destination country", "Your deadline, so we can plan around federal processing times"],
    warn: "Don't notarize, staple or write on your FBI report. Changes to the original can get it rejected by the U.S. Department of State.",
  },
  "birth-certificate-apostille": {
    glance: [["Need", "New certified copy"], ["Apostilled by", "State where the person was born"], ["Long form?", "Often for citizenship"], ["Our service", "From $250"]],
    steps: [["Order a certified copy", "State or county vital records"], ["Check it's the right form", "Long form if the country asks"], ["Apostille", "Birth state's Secretary of State"], ["Translate if required", "Usually after the apostille"]],
    checklist: ["Full name at birth, date and place of birth", "Parents' full names", "Which country and office will receive it", "Whether they want the long form", "How recent the copy must be"],
    tip: "Order two certified copies at once. Many families need a second apostilled copy later for a spouse visa, school or a second country.",
  },
  "marriage-and-divorce-apostille": {
    glance: [["Marriage record from", "County or state vital records"], ["Divorce decree from", "Clerk of the court"], ["Apostilled by", "Issuing state"], ["Our service", "From $250 each"]],
    table: { head: ["Document", "Get the certified copy from", "Then"], rows: [["Marriage certificate", "County clerk or state vital records", "State apostille"], ["Divorce decree", "Clerk of the court that granted it", "State apostille"], ["Name change order", "Clerk of the court", "State apostille"]] },
    checklist: ["Names of both spouses and the date and county of the marriage", "Court and case number for a divorce, if you have it", "Destination country and purpose", "Whether a translation is needed"],
    tip: "Remarrying abroad? Many countries ask for every earlier divorce decree. Gather them all in one order so they come back together.",
  },
  "diploma-and-transcript-apostille": {
    glance: [["Public schools", "Often apostilled directly"], ["Private schools", "Registrar signs before a notary"], ["Apostilled by", "School's state"], ["Our service", "From $250"]],
    steps: [["Contact the registrar", "Ask for an apostille-ready copy"], ["Notarized registrar statement", "When the state requires it"], ["State apostille", "School's state"], ["Ship abroad", "Often with an FBI check for teaching jobs"]],
    checklist: ["School name and state", "Graduation year and degree", "Whether you need the diploma, transcript or both", "Destination country and employer or school"],
    warn: "Never mail your only original diploma unless the country requires it. A certified copy is usually accepted and much safer.",
  },
  "power-of-attorney-apostille": {
    glance: [["Steps", "Sign, notarize, apostille"], ["Online signing", "Usually accepted"], ["Witnesses", "Sometimes required"], ["Our service", "From $250"]],
    steps: [["Get the right form", "From the attorney or office abroad"], ["Sign before a notary", "In person or online"], [HOME.state + " apostille", "On the notary's signature"], ["Send to your agent", "Tracked international shipping"]],
    checklist: ["The final form in the right language", "Your photo ID", "Your agent's full legal name and ID number if the form asks", "Witnesses, if the country needs them"],
    tip: "Bilingual, side-by-side powers of attorney are often accepted fastest overseas, because the receiving office can read it without a separate translation.",
  },
  "business-document-apostille": {
    glance: [["State records", "Certified copy first"], ["IRS Form 6166", "U.S. Department of State"], ["Resolutions", "Usually notarized first"], ["Our service", "From $250 per document"]],
    table: { head: ["Document", "Certified or notarized by", "Apostille from"], rows: [["Articles of incorporation or organization", "Secretary of State (certified copy)", "Same state"], ["Certificate of good standing", "Secretary of State", "Same state"], ["Corporate resolution", "Notary", "Notary's state"], ["IRS Form 6166", "IRS", "U.S. Department of State"]] },
    tip: "Opening a subsidiary or bank account abroad often needs the same set of documents for several countries. Order them together and we quote by the document.",
  },
  "apostille-cost-and-timeline": {
    glance: [["Florida fee", "$10 to $20"], ["Texas fee", "$15"], ["U.S. Dept. of State", "$20"], ["Our service", "$250 to $1,200"]],
    table: { head: ["Order type", "Typical time door to door", "Our price"], rows: [["One state document, standard", "1 to 3 weeks", "From $250"], ["Rush state document", "Days to about a week, depending on the state", "From $350"], ["Federal document", "Several weeks or more", "From $400"], ["Embassy legalization", "Several weeks plus embassy time", "From $650"], ["Several documents or states", "Quoted", "Up to $1,200+"]] },
    tip: "Tell us your real deadline, not a padded one. We plan the route (rush, walk-in states, courier) around it and tell you up front if it isn't realistic.",
  },
  "apostille-for-citizenship-by-descent": {
    glance: [["Records", "Birth, marriage, death, naturalization"], ["States", "Often several"], ["Federal records", "U.S. Dept. of State or federal court"], ["Our service", "Quoted per record"]],
    steps: [["Build the family tree", "Which records for which generation"], ["Order certified copies", "Long form where needed"], ["Apostille each record", "Its issuing state or federal office"], ["Translate and file", "With the consulate"]],
    checklist: ["Names, dates and places for each ancestor in the line", "The consulate's current document list", "Which records need long form copies", "Spelling differences between records (consulates notice)"],
    warn: "Name spellings that differ between records can stall an application. Flag them early; some consulates want a correction or an affidavit before the apostille.",
  },
  "apostille-for-mexico": {
    glance: [["Mexico accepts", "Apostilles"], ["Embassy step", "Not needed"], ["Translation", "Usually by a Mexican perito"], ["Our service", "From $250"]],
    steps: [["Certified copy or notarized document", "From the issuing state"], ["State apostille", "Issuing state"], ["Ship to Mexico", "Or bring it with you"], ["Spanish translation", "By an authorized translator"]],
    checklist: ["Destination city and office in Mexico", "Whether they want the translation done in Mexico", "Names exactly as they appear on IDs", "Your travel date"],
    tip: "Writing a power of attorney for Mexico? Draft it in Spanish, or Spanish and English side by side. We notarize the signature and the state apostilles it.",
  },
};

export const APOSTILLE_GUIDES = GUIDES_BASE.map((g) => ({ ...g, ...(EXTRAS[g.slug] || {}) }));

export const apostilleGuideBySlug = (slug) => APOSTILLE_GUIDES.find((g) => g.slug === slug);
