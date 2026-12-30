import { IMG } from "./images";

// Each service gets its own page targeting one thing people search for.
// Texas rules checked Nov 2026: Estates Code 751.0021 (durable POA acknowledged before a notary),
// Estates Code 251.051 and 251.104 (wills: two witnesses; self-proving affidavit before a notary),
// Health and Safety Code 166 (medical POA and directive: two witnesses or a notary), Gov Code 406.024 and 406.111 (fees).
export const SERVICES = [
  {
    slug: "power-of-attorney-notary-austin",
    short: "Power of attorney",
    title: "Power of Attorney Notary in Austin, TX | Same Day, We Come to You",
    description:
      "A Texas durable power of attorney must be signed before a notary. We come to your home, hospital room or office in Austin, often the same day.",
    h1: "Power of attorney notary in Austin",
    lead: "A Texas durable power of attorney has to be acknowledged before a notary. We come to you, at home, in the hospital or at work.",
    hero: IMG.holdingHands,
    side: IMG.manSigning,
    sections: [
      ["What Texas requires", "Under Texas Estates Code 751.0021, a durable power of attorney must be signed by the principal and acknowledged before a notary or another officer authorized to take acknowledgments. Texas does not require witnesses for a statutory durable power of attorney, but some banks, title companies and attorneys ask for them anyway. If yours does, tell us and we can bring witnesses."],
      ["We handle the hard part", "The hardest part is usually timing: the principal has to be alert, understand the document and sign in front of us. If they are in the hospital or a care facility, we coordinate with staff so the signing is calm and quick."],
      ["Statutory durable, general, limited and more", "We notarize statutory durable powers of attorney, general and limited powers of attorney, and the related medical power of attorney. We do not draft or choose the document for you. Your attorney or a form you choose does that, and we make sure it is signed correctly."],
    ],
    bring: ["The unsigned power of attorney", "A current government photo ID for the principal", "Witnesses only if your attorney or bank asks for them, or ask us to bring them"],
    faqs: [
      ["Does a Texas power of attorney have to be notarized?", "A durable power of attorney does. Texas Estates Code 751.0021 requires it to be acknowledged before a notary or other officer authorized to take acknowledgments."],
      ["Do I need witnesses for a Texas power of attorney?", "Not for a statutory durable power of attorney. A medical power of attorney is different: it needs either two qualified witnesses or a notary."],
      ["Can a power of attorney be signed online in Texas?", "Often yes, with a Texas online notary. Some banks and title companies still want wet ink, so check with whoever will receive it."],
      ["What if the principal cannot sign?", "Texas allows a signature by mark in some cases, and another person may sign at the principal's direction in certain situations. Call us first and we will talk it through."],
    ],
  },
  {
    slug: "apostille-austin",
    short: "Apostille",
    title: "Apostille Austin TX | Texas Apostille Help from a Local Notary",
    description:
      "Need a document accepted in another country? We notarize it correctly and help you request a Texas apostille from the Secretary of State in Austin.",
    h1: "Apostille help in Austin, Texas",
    lead: "Sending a document overseas? We notarize it the right way and help you request the Texas apostille, so it is not rejected abroad.",
    hero: IMG.passportStamps,
    side: IMG.sealedSignatures,
    sections: [
      ["What an apostille is", "An apostille is a certificate that lets a U.S. document be accepted in countries that belong to the Hague Apostille Convention. It confirms the signature and seal on the document are real. It does not verify what the document says."],
      ["How it works in Texas", "For Texas notarized documents, the apostille is issued by the Texas Secretary of State, whose office is in Austin. The notarization has to be done correctly first or the request can be rejected. We notarize with the right wording and help you prepare the request."],
      ["Common documents", "Powers of attorney for property abroad, affidavits, school transcripts and diplomas, adoption paperwork, business documents and copies of documents certified by the custodian."],
    ],
    bring: ["The document, unsigned if it needs your signature", "A current government photo ID", "The country where the document will be used"],
    faqs: [
      ["Who issues apostilles in Texas?", "The Texas Secretary of State."],
      ["Can you apostille a birth certificate?", "Birth certificates are certified by the vital records office, not notarized, before the apostille request. We can explain the steps and help you send it."],
      ["How long does it take?", "It depends on the Secretary of State's current processing time and whether you request it in person or by mail. Ask us for the latest estimate."],
    ],
  },
  {
    slug: "real-estate-loan-signing-austin",
    short: "Loan signings and real estate",
    title: "Loan Signing Agent Austin TX | Mobile Closings, Refinances, HELOCs",
    description:
      "Mobile loan signing agent in Austin for title companies, lenders, buyers and sellers. Purchases, refinances, HELOCs and seller packages, 7 days a week.",
    h1: "Loan signing agent in Austin",
    lead: "Purchases, refinances, HELOCs and seller packages, signed at the borrower's home or office with fast scan backs.",
    hero: IMG.houseKeys,
    side: IMG.mortgageDocs,
    sections: [
      ["For title companies and lenders", "We print dual tray, walk borrowers through each page without giving legal advice, check every signature, initial and date before we leave, and scan back the same day. Evening and weekend closings are no problem."],
      ["For buyers and sellers", "Can't make it to the title office? We bring the closing to your kitchen table, office or hospital room, anywhere in Texas."],
      ["Texas home equity loans", "Texas home equity loans, including HELOCs, have special rules and many lenders require the closing to happen at a title company, attorney's office or lender's office. Check with your lender before booking a home equity signing at home."],
    ],
    bring: ["A current government photo ID for every borrower", "Any documents the lender asked you to have ready", "Your checkbook if funds are due at closing"],
    faqs: [
      ["Do you print the loan documents?", "Yes. Email them to us and we print on letter and legal paper."],
      ["Can you do a closing at the hospital?", "Yes, for most transactions. The signer must be alert and able to understand the documents."],
      ["Can a Texas home equity loan be signed at my house?", "Usually not. Texas home equity closings generally have to happen at the lender's office, a title company or an attorney's office. Your lender will tell you where."],
    ],
  },
  {
    slug: "deed-notary-austin",
    short: "Deeds",
    title: "Deed Notary Austin TX | Warranty, Quitclaim and Transfer on Death Deeds",
    description:
      "Notary for Texas deeds in Austin: warranty deeds, special warranty deeds, quitclaim deeds and transfer on death deeds. Mobile or online, same day.",
    h1: "Deed notary in Austin",
    lead: "Texas deeds must be acknowledged before a notary before the county clerk will record them. We come to you, or meet online.",
    hero: IMG.houseModel,
    side: IMG.houseBlueprint,
    sections: [
      ["What Texas requires", "A Texas deed is signed by the grantor and acknowledged before a notary so it can be recorded with the county clerk, such as the Travis, Williamson or Hays County Clerk. Texas does not require witnesses on a deed."],
      ["Transfer on death deeds", "A Texas transfer on death deed lets you name who receives your property when you die without probate. It must be signed, acknowledged before a notary and recorded before your death. We notarize; an attorney or the form you choose decides what it says."],
      ["Common reasons for a deed", "Adding or removing a spouse, moving property into a trust or LLC, transfers between family members, and clearing up title after a divorce."],
    ],
    bring: ["The unsigned deed with the legal description filled in", "A current government photo ID for every grantor", "The county where the property is located"],
    faqs: [
      ["Does a Texas deed need witnesses?", "No. It needs the grantor's signature and a notary acknowledgment."],
      ["Do you file the deed with the county?", "We notarize it. You or your title company record it with the county clerk."],
      ["Can you write the deed for me?", "No. A notary who is not an attorney cannot draft deeds or give legal advice. Talk to a Texas real estate attorney or title company."],
    ],
  },
  {
    slug: "will-and-estate-notary-austin",
    short: "Wills and estate documents",
    title: "Will and Self-Proving Affidavit Notary Austin TX | Witnesses Available",
    description:
      "Texas wills need two witnesses, and a self-proving affidavit needs a notary. We bring the notary and can bring witnesses to your home or hospital room in Austin.",
    h1: "Wills and estate documents in Austin",
    lead: "A Texas will needs two witnesses. Add a self-proving affidavit with a notary and your family can skip extra steps in probate. We can bring all three.",
    hero: IMG.lastWill,
    side: IMG.fountainPen,
    sections: [
      ["What Texas requires", "Under Texas Estates Code 251.051, a will must be signed by the testator and by two witnesses over 14. A self-proving affidavit under Estates Code 251.104 is signed by the testator and witnesses before a notary, so the witnesses usually do not have to testify later."],
      ["Witnesses on request", "Witnesses should not be people who inherit under the will. We bring independent witnesses for $40 each so you don't have to find them."],
      ["Trusts and estate paperwork", "We also notarize trust signature pages, certifications of trust, small estate affidavits, heirship affidavits and other estate documents."],
    ],
    bring: ["The unsigned will and self-proving affidavit", "A current government photo ID for the testator and each witness", "Two witnesses, or ask us to bring them"],
    faqs: [
      ["Does a Texas will have to be notarized?", "The will itself does not, but a self-proving affidavit does, and most attorneys include one."],
      ["Can a will be signed online in Texas?", "Wills have strict witness rules. Call us before booking an online session for a will."],
      ["Can you help write my will?", "No. A notary who is not an attorney cannot draft a will or give legal advice. A Texas estate planning attorney can."],
    ],
  },
  {
    slug: "medical-power-of-attorney-notary-austin",
    short: "Medical directives",
    title: "Medical Power of Attorney Notary Austin TX | Directive to Physicians",
    description:
      "Texas medical power of attorney and directive to physicians: signed before a notary or two witnesses. We come to the home, hospital or care facility in Austin.",
    h1: "Medical power of attorney and directives in Austin",
    lead: "Texas lets you sign a medical power of attorney and directive to physicians before two qualified witnesses or a notary. We make it simple, even at the bedside.",
    hero: IMG.hospitalBed,
    side: IMG.reviewingDocs,
    sections: [
      ["What Texas requires", "Under Texas Health and Safety Code chapter 166, a medical power of attorney and a directive to physicians (living will) can be signed before two qualified witnesses or before a notary. Using a notary avoids the rules about who can serve as a witness, which is why hospitals and families often prefer it."],
      ["At the hospital or care home", "Hospital staff often cannot witness or notarize personal documents. We come to the room, check in with the care team and keep the visit short."],
      ["Other healthcare documents", "HIPAA authorizations, out of hospital do-not-resuscitate orders when a notary is used, declarations for mental health treatment and appointment of agent to control disposition of remains."],
    ],
    bring: ["The unsigned documents", "A current government photo ID for the signer", "Room number and unit if we are meeting at a hospital"],
    faqs: [
      ["Does a Texas medical power of attorney need a notary?", "It needs either a notary or two qualified witnesses. Many people choose a notary because the witness rules are strict."],
      ["Can the patient sign if they are very sick?", "Yes, if they are alert and understand what they are signing. If not, we will come back."],
      ["Is a directive to physicians the same as a living will?", "Yes. In Texas the living will is called a directive to physicians and family or surrogates."],
    ],
  },
  {
    slug: "vehicle-documents-notary-austin",
    short: "Vehicle paperwork",
    title: "Car Title Notary Austin TX | Bills of Sale and Affidavits",
    description:
      "Notary public for car title paperwork in Austin: bills of sale, affidavits and vehicle powers of attorney. We meet you curbside, at home or at work.",
    h1: "Car title and vehicle paperwork notary in Austin",
    lead: "Selling a car, gifting a vehicle or replacing a lost title? We notarize the paperwork that needs it, curbside if you like.",
    hero: IMG.parkingLot,
    side: IMG.penOnPaper,
    sections: [
      ["What we notarize", "Bills of sale, affidavits of fact, gift affidavits, powers of attorney for vehicle transactions and other forms that have a notary block."],
      ["Check with the tax office", "Texas title transfers go through the county tax assessor-collector. Requirements change, so check which forms need a notary before you book. Many Texas title forms do not need one at all."],
      ["Curbside and fast", "Meet us in a parking lot or your driveway and sign from your car. Most vehicle signings take less than 15 minutes."],
    ],
    bring: ["The unsigned documents", "A current government photo ID for each signer", "The vehicle's VIN and title if you have them"],
    faqs: [
      ["Do Texas title transfers need a notary?", "Often not. Some forms do, like certain affidavits and powers of attorney. Check with your county tax office."],
      ["Do you do VIN inspections?", "No. In Texas, VIN and safety inspections are handled by inspection stations and law enforcement, not notaries."],
    ],
  },
  {
    slug: "travel-consent-letter-notary-austin",
    short: "Travel consent letters",
    title: "Child Travel Consent Letter Notary Austin TX | Same Day",
    description:
      "Notarized child travel consent letters in Austin for trips abroad or with one parent, grandparents or school groups. Mobile or online, same day.",
    h1: "Child travel consent letter notary in Austin",
    lead: "Traveling with a child without both parents? Airlines, cruise lines and border officers may ask for a notarized consent letter. We can do it today.",
    hero: IMG.passport,
    side: IMG.writingClose,
    sections: [
      ["Why a notarized letter helps", "No Texas law requires a travel consent letter, but airlines, cruise lines and foreign border officials often ask for one when a child travels with one parent or another adult. Notarizing the parents' signatures makes the letter much more convincing."],
      ["Parents in different places", "Each parent can sign separately, in person or online. We can notarize one parent today and the other later, or both on the same video call."],
      ["What the letter usually includes", "The child's name and birth date, the traveling adult, the destination and dates, and contact details for the parents. Check what your airline or the destination country requires."],
    ],
    bring: ["The unsigned letter", "A current government photo ID for each signing parent", "Travel dates and destination"],
    faqs: [
      ["Do both parents have to sign?", "Usually the parent who is not traveling signs. Some families have both sign. Follow what your airline or destination asks for."],
      ["Can you notarize it online?", "Yes. Many parents sign travel consent letters online from work."],
    ],
  },
  {
    slug: "affidavit-notary-austin",
    short: "Affidavits and contracts",
    title: "Affidavit Notary Austin TX | Jurats, Sworn Statements, Contracts",
    description:
      "Notary for affidavits, sworn statements, contracts, lien waivers and business documents in Austin. Mobile or online, 7 days a week.",
    h1: "Affidavits and contracts in Austin",
    lead: "Sworn statements, contracts, lien releases and business forms, notarized at your door, your desk or online.",
    hero: IMG.businessDoc,
    side: IMG.handshakeDocs,
    sections: [
      ["Affidavits and jurats", "For an affidavit, you swear or affirm that the statement is true and sign in front of us. We give the oath and complete the jurat. Texas notaries keep a record book of each notarization."],
      ["Contracts and business documents", "Purchase agreements, promissory notes, lien releases, corporate resolutions, employment verifications and more."],
      ["Small business and contractors", "We visit job sites and offices for contractors, property managers and companies with several signers."],
    ],
    bring: ["The unsigned document", "A current government photo ID for each signer"],
    faqs: [
      ["What is the difference between an acknowledgment and a jurat?", "With an acknowledgment, you confirm you signed willingly. With a jurat, you swear or affirm the contents are true. The document or the receiving office tells you which one is needed. A notary cannot choose for you."],
      ["Why do you ask for my address?", "Texas notaries must keep a record book with details of each notarization, including the signer's address and how they were identified."],
    ],
  },
];

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
