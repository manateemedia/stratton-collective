import { IMG } from "./images";

// Plain-English guides that answer what Austin clients actually ask.
// Facts checked Nov 2026 against Texas Government Code ch. 406 (notaries, fees, online notarization),
// Estates Code ch. 114 (transfer on death deeds), 251 (wills), 751 (durable POA), Health and Safety Code ch. 166.
// Each section: { h, p: [paragraphs], ul?: [bullets] }

export const GUIDES = [
  {
    slug: "how-much-does-a-mobile-notary-cost-in-austin",
    title: "How Much Does a Mobile Notary Cost in Austin, TX?",
    description: "What mobile notary visits cost in Austin, what Texas law caps, why mobile service costs more than a bank, and how to keep the price down.",
    category: "Pricing",
    image: IMG.inkStamps,
    related: ["/pricing", "/mobile-notary", "/online-notary"],
    sections: [
      { h: "The short answer", p: ["In Austin, a scheduled mobile notary visit with The ATX Notary starts at $75. Next day starts at $125, same day is $200 flat, and an emergency visit within the hour is $275 flat within 20 miles of downtown. Witnesses are $30 each, and printing up to 20 pages is free."] },
      { h: "What Texas law caps", p: ["Texas Government Code 406.024 sets the most a notary may charge for each notarial act, for example $10 for taking an acknowledgment. An online notary may charge up to $25 more for an online notarization under Government Code 406.111.", "Travel, waiting time, printing and after-hours service are separate service fees. A mobile notary should tell you those fees before the appointment."] },
      { h: "Why a mobile notary costs more than a bank", p: ["A bank or shipping store may notarize for free or a small fee, but only during business hours, only at their counter, and many will not notarize wills, powers of attorney or real estate documents. A mobile notary drives to you, waits at hospitals and jails, works evenings and weekends, prints your documents and can bring witnesses."] },
      { h: "What changes the price", ul: ["How soon you need us: scheduled visits cost less than same day or emergency visits", "Distance: central Austin costs less than Kyle, Georgetown or Lakeway", "Witnesses, for documents like wills that need them", "Location: jail visits are $175 because of check-in and wait times", "Number of signers and documents in a large package"] },
      { h: "How to keep the cost down", ul: ["Book 72 hours ahead when you can", "Have every signer's ID ready and the documents filled in but unsigned", "Bring your own witnesses if they are allowed for your document", "Ask about online notarization if you do not need us in person"] },
    ],
    faqs: [
      ["Is there a free notary in Austin?", "Some banks and credit unions notarize free for their customers during business hours. They often decline wills, powers of attorney and real estate documents and do not travel."],
      ["Do you charge per signature?", "The visit price covers a normal appointment. Large loan packages or many signers may cost more, and we tell you before you book."],
    ],
  },
  {
    slug: "what-id-do-i-need-for-a-notary-in-texas",
    title: "What ID Do You Need to Get Something Notarized in Texas?",
    description: "The ID a Texas notary can accept, what to do if you don't have one, how credible witnesses work, and why the notary asks for your address.",
    category: "Before your appointment",
    image: IMG.passport,
    related: ["/faq", "/hospital-notary-austin", "/jail-notary-austin"],
    sections: [
      { h: "IDs a Texas notary can accept", p: ["Texas notaries can identify a signer by an identification card issued by a federal or state government that has your photo and signature. Common examples:"], ul: ["A Texas driver license or Texas ID card", "A driver license or ID from another state", "A U.S. passport or passport card", "A U.S. military ID", "A permanent resident card"] },
      { h: "Bring a current ID", p: ["Bring an ID that has not expired. If yours has, tell us when you book so we can plan another way to identify you."] },
      { h: "What if I don't have any ID?", p: ["Texas also allows identification by a credible witness: someone the notary personally knows who swears they know you. Some notaries can also identify a signer they personally know.", "This comes up for hospital patients and nursing home residents whose wallet is at home. Tell us when you book and we will plan for it."] },
      { h: "Why the notary asks for your address", p: ["Texas notaries must keep a record book of notarizations. Each entry includes details like the signer's name and address and how they were identified. It protects you if anyone ever questions the document."] },
    ],
    faqs: [
      ["Can I use a photo of my ID on my phone?", "No. The notary needs to see the physical ID, or for online notarization, scan it through the identity check."],
      ["Can someone in jail be notarized without their ID?", "The facility decides how IDs in property are handled. We plan identification with staff before the visit."],
    ],
  },
  {
    slug: "how-to-notarize-a-power-of-attorney-in-texas",
    title: "How to Get a Power of Attorney Notarized in Texas",
    description: "What Texas requires to sign a durable power of attorney, whether you need witnesses, and how to do it at home or in the hospital.",
    category: "Powers of attorney",
    image: IMG.holdingHands,
    related: ["/power-of-attorney-notary-austin", "/medical-power-of-attorney-notary-austin", "/hospital-notary-austin"],
    sections: [
      { h: "The rule", p: ["Under Texas Estates Code 751.0021, a durable power of attorney must be in writing, signed by the principal, and acknowledged before a notary or another officer authorized to take acknowledgments. That acknowledgment is what makes banks and title companies accept it."] },
      { h: "Do you need witnesses?", p: ["Not for a statutory durable power of attorney. Some banks, title companies or attorneys ask for witnesses anyway, so check with whoever will rely on the document. A medical power of attorney has different rules: it needs a notary or two qualified witnesses."] },
      { h: "The principal must understand what they are signing", p: ["A notary only notarizes when the principal is alert, knows what the document does and signs willingly. If a loved one is very sick, time the visit for when they are most awake."] },
      { h: "Signing at home or in the hospital", p: ["A mobile notary can come to the home, hospital room or care facility. Have the unsigned document and the principal's ID ready. If you do not have a document yet, an attorney can prepare one, or you can use the statutory form in Estates Code 752.051. A notary cannot choose or fill out the form for you."] },
    ],
    faqs: [
      ["Can a Texas power of attorney be signed online?", "Often yes, with a Texas online notary. Some banks still want wet ink, so ask first."],
      ["Does the agent need to sign?", "Not to make the power of attorney valid. Some agents sign an acceptance later. Follow your attorney's instructions."],
    ],
  },
  {
    slug: "does-a-will-need-to-be-notarized-in-texas",
    title: "Does a Will Need to Be Notarized in Texas?",
    description: "Texas wills need two witnesses, not a notary. But a self-proving affidavit does need a notary, and it can save your family time in probate.",
    category: "Wills and estates",
    image: IMG.lastWill,
    related: ["/will-and-estate-notary-austin", "/power-of-attorney-notary-austin", "/hospital-notary-austin"],
    sections: [
      { h: "The short answer", p: ["A Texas will does not have to be notarized to be valid. Under Estates Code 251.051, it must be in writing, signed by the testator, and signed by two credible witnesses over age 14. Handwritten wills have their own rules."] },
      { h: "Why most wills include a notary anyway", p: ["A self-proving affidavit, described in Estates Code 251.104, is signed by the testator and both witnesses in front of a notary. With it, the court can usually accept the will without calling the witnesses to testify, which makes probate faster and easier for your family."] },
      { h: "Choosing witnesses", p: ["Use adults who are not inheriting under the will. If you cannot find two, a mobile notary can often bring independent witnesses."] },
      { h: "What a notary cannot do", p: ["A notary who is not an attorney cannot write your will, tell you what to put in it or say whether it is valid. A Texas estate planning attorney can."] },
    ],
    faqs: [
      ["Can I sign my will online in Texas?", "Wills have strict witness rules. Call before booking an online session for a will."],
      ["Can my spouse be a witness?", "It is better to use witnesses who do not inherit under the will. Ask your attorney."],
    ],
  },
  {
    slug: "medical-power-of-attorney-vs-durable-power-of-attorney-texas",
    title: "Medical Power of Attorney vs. Durable Power of Attorney in Texas",
    description: "The difference between a Texas medical power of attorney and a durable power of attorney, and how each one has to be signed.",
    category: "Powers of attorney",
    image: IMG.hospitalBed,
    related: ["/medical-power-of-attorney-notary-austin", "/power-of-attorney-notary-austin", "/guides/how-to-notarize-a-power-of-attorney-in-texas"],
    sections: [
      { h: "Two different documents", p: ["A durable power of attorney lets someone handle your money and property, such as banking, bills and real estate. A medical power of attorney lets someone make health care decisions for you if you cannot. Many people sign both, often naming the same person."] },
      { h: "How a durable power of attorney is signed", p: ["It must be acknowledged before a notary. Witnesses are not required for the statutory form."] },
      { h: "How a medical power of attorney is signed", p: ["Under Health and Safety Code chapter 166, a medical power of attorney is signed before a notary or before two qualified witnesses. The witness rules are strict, for example about relatives, heirs and health care providers, which is why many families use a notary."] },
      { h: "The directive to physicians", p: ["Texas calls a living will a directive to physicians and family or surrogates. It states your wishes about life-sustaining treatment and is signed the same way as a medical power of attorney."] },
    ],
    faqs: [
      ["Can hospital staff notarize these?", "Some hospital staff are notaries, but many are not allowed to notarize patients' personal documents. A mobile notary can come to the room."],
      ["Do I need both?", "Many people do. An attorney can tell you what fits your situation."],
    ],
  },
  {
    slug: "how-online-notarization-works-in-texas",
    title: "How Online Notarization Works in Texas",
    description: "How a Texas online notarization works step by step, what you need, how your identity is checked, and which documents can be notarized online.",
    category: "Online notary",
    image: IMG.videoCall,
    related: ["/online-notary", "/what-is-a-notary-how-does-an-online-notary-work", "/pricing"],
    sections: [
      { h: "What it is", p: ["Texas allows online notarization by notaries commissioned by the Texas Secretary of State as online notaries. You appear on a live two-way audio and video call instead of in person."] },
      { h: "What you need", ul: ["A phone, tablet or computer with a camera, microphone and steady internet", "A current government photo ID", "Your document as a PDF, unsigned", "A few minutes to answer identity questions"] },
      { h: "How your identity is checked", p: ["Texas online notarizations use an identity check that analyzes your ID and asks questions based on your personal history. The session is recorded and the online notary must keep the recording for at least five years."] },
      { h: "What can be notarized online", p: ["Most documents, including affidavits, powers of attorney and many business and real estate documents. Some receiving offices still require wet ink, and wills have strict witness rules, so check before you book."] },
      { h: "Cost", p: ["Texas allows an online notary to charge up to $25 for an online notarization on top of the regular notary fee."] },
    ],
    faqs: [
      ["Can I sign from outside Texas?", "Yes. The online notary must be in Texas, but you can be almost anywhere. Check that the office receiving your document accepts electronic notarization."],
      ["How do I get my document back?", "You download the notarized PDF right after the session."],
    ],
  },
  {
    slug: "texas-transfer-on-death-deed",
    title: "Texas Transfer on Death Deeds: How to Sign and Record One",
    description: "What a Texas transfer on death deed does, how it has to be signed and notarized, and why it must be recorded before you die.",
    category: "Real estate",
    image: IMG.houseModel,
    related: ["/deed-notary-austin", "/will-and-estate-notary-austin", "/real-estate-loan-signing-austin"],
    sections: [
      { h: "What it does", p: ["A transfer on death deed, under Texas Estates Code chapter 114, lets you name who will receive your home or land when you die, without probate for that property. You keep full ownership and can sell or change your mind while you are alive."] },
      { h: "How it is signed", p: ["The owner signs the deed and acknowledges it before a notary, the same way as other Texas deeds. No witnesses are required."] },
      { h: "Record it before you die", p: ["The deed only works if it is recorded with the county clerk, such as the Travis, Williamson or Hays County Clerk, before the owner's death. A signed deed sitting in a drawer does nothing."] },
      { h: "Get help with the wording", p: ["The legal description and beneficiary wording matter. A Texas real estate or estate planning attorney can prepare the deed. A notary cannot draft it or give advice about it."] },
    ],
    faqs: [
      ["Can I revoke a transfer on death deed?", "Yes, by recording a revocation or a new deed while you are alive. Ask an attorney how."],
      ["Can you notarize it at my house?", "Yes. We come to your home and notarize it the same day in most cases."],
    ],
  },
  {
    slug: "child-travel-consent-letter-texas",
    title: "Child Travel Consent Letters: When You Need One and How to Notarize It",
    description: "When a child traveling with one parent or another adult may need a notarized consent letter, what to put in it, and how to get it notarized in Austin.",
    category: "Family",
    image: IMG.passport,
    related: ["/travel-consent-letter-notary-austin", "/online-notary", "/affidavit-notary-austin"],
    sections: [
      { h: "When you might need one", p: ["No Texas law requires a travel consent letter. But airlines, cruise lines and border officers, including at the Mexico border, often ask for one when a child travels with only one parent, grandparents, a coach or a school group."] },
      { h: "What to include", ul: ["The child's full name and date of birth", "The name of the adult traveling with the child", "Destination, travel dates and flight or cruise details", "The non-traveling parent's contact information", "A copy of the parent's ID, if the destination asks for it"] },
      { h: "Why notarize it", p: ["A notarized signature shows the parent really signed it. It is much more likely to be accepted than an unsigned or unnotarized letter."] },
      { h: "Parents in different places", p: ["Each parent can sign separately, in person or online. Online notarization works well when a parent lives in another city."] },
    ],
    faqs: [
      ["Does the destination country have its own form?", "Some do. Check the country's consulate website before you travel."],
    ],
  },
];

export const guideBySlug = (slug) => GUIDES.find((g) => g.slug === slug);
export const GUIDE_DATE = "2026-11-29";
