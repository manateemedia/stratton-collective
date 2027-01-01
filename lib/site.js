// One place for every business detail. Change it here and it updates everywhere.
export const SITE = {
  name: "The ATX Notary",
  legalName: "The ATX Notary",
  url: "https://theatxnotary.com",
  metaPixelId: "1186900703713203", // Meta Pixel, shared by all three sites. "" = off. See components/MetaPixel.jsx
  gaId: "G-XRTE8QSJW1", // Same Google Analytics property as strattoncollective.org. Filter reports by hostname to see this site only.
  phone: "(352) 443-6272",
  phoneHref: "tel:+13524436272",
  smsHref: "sms:+13524436272",
  email: "info@strattoncollective.org",
  city: "Austin",
  region: "TX",
  postalCode: "",
  hoursText: "Open 7 days, 6am to 10pm",
  hoursSchema: "Mo-Su 06:00-22:00",
  reviewCount: 143, // Gainesville FL profile, label as such
  rating: "5.0",
  // Booking links
  bookMobile: "https://calendly.com/nicoletteflnotary/mobilenotary",
  bookOnline: "https://calendly.com/nicoletteflnotary/in-person-mobile-notary-clone",
  // Chat quiz (components/ChatQuiz.jsx): which Calendly question each chat answer fills, per booking link.
  // a1 is the first question on the Calendly form after name and email, a2 the second, and so on.
  // Mobile order confirmed on the live form Dec 11, 2026 (text boxes fill; the two dropdowns need matching option text) (same Calendly event as the Gainesville site). Online is not mapped yet.
  // Witness fee per witness, shown in the chat quiz. Keep in step with the prices written on the pricing, FAQ and service pages.
  witnessPrice: { mobile: "$40", online: "$20" },
  // Faces and names in the chat bubble on this site, in order (photos are public/team/<name>-sm.jpg).
  // Austin shows only the Austin people: Nicolette, Sharon and Christina (added Dec 16, 2026; photo recut onto the same light backdrop).
  chatTeam: ["nicolette", "sharon", "christina"],
  // The chat shows "Online now" from 6am to 1am in this time zone, and "Back online at 6am" otherwise.
  chatTimeZone: "America/Chicago",
  chatSlots: {
    mobile: { doc: "a1", pages: "a2", printed: "a3", address: "a4", witnesses: "a5", phone: "a6", signers: "a7", location: true },
    // Online event after Nicolette's edit (Dec 11, 2026, 10:33pm): documents a1, pages a2, phone a3, witnesses a4 (dropdown).
    // The online form words its witness options differently from the in-person one, so the quiz answers are translated.
    // Wording confirmed by Nicolette Dec 11: no full stop at the end of the "provide them for me" option.
    online: { doc: "a1", pages: "a2", phone: "a3", witnesses: "a4", fixed: { location: "Online by video" },
      maps: { witnesses: { "Yes, please provide witnesses for me": "Yes, and I need witnesses. Please provide them for me", "Yes, but I have my own witnesses that are not related to the signers": "Yes, but I have my own witnesses", "No, my documents do not need witnesses": "No witnesses required" } } },
  },
  // 15 minute enterprise account setup call (Calendly, next day at the earliest). Leave "" until the event exists:
  // pages then say "call or text to pick a time" instead of showing a booking button.
  bookSetup: "",
  // Google review links (swap in the short g.page link from Google Business Profile)
  googleReviews: "https://g.page/r/CffU9dIYNqc8EBM",
  googleWriteReview: "https://g.page/r/CffU9dIYNqc8EBM/review",
  // Our listings on other sites. Add each new one here: it shows in the footer and in the business data Google reads.
  profiles: [
    { name: "Thumbtack", url: "https://www.thumbtack.com/tx/austin/notary-public/atx-notary/service/597375525735309327" },
  ],
  get sameAs() {
    return this.profiles.map((p) => p.url);
  },
  // Texas notary commission, from the Texas Secretary of State public notary data (data.texas.gov, checked Nov 29 2026).
  notaryId: "135556619",
  commissionExpires: "May 5, 2030",
  bondCompany: "Western Surety Company",
  get commissionText() {
    return `Texas Notary Public${this.notaryId ? `, Notary ID ${this.notaryId}` : ""}${this.commissionExpires ? `, commission expires ${this.commissionExpires}` : ""}. Bonded ($10,000 Texas notary bond, ${this.bondCompany}) and insured.`;
  },
};

export const PRICING = [
  { name: "Basic", when: "72 hours notice", price: "From $75", note: "Price depends on location and documents." },
  { name: "Next day", when: "Within 24 hours", price: "From $125", note: "Price depends on location and documents." },
  { name: "Same day", when: "Within 4 to 8 hours", price: "$200 flat", note: "Book by phone or online." },
  { name: "Emergency", when: "Within the hour", price: "$275 flat", note: "Call to confirm." },
];

export const ADDONS = [
  "Witnesses: $40 each in person, $20 each online",
  "Printing: free up to 20 pages",
  "Jail and prison visits: $175 per visit",
  "Scanning, emailing and mailing your finished documents",
];

// Real Google reviews of Nicolette from the Stratton Collective Gainesville FL Google Business Profile (Nov 2026).
// Always label them as Gainesville reviews on this site. Replace with Austin reviews once the Austin profile has them.
// 24 real Google reviews, word for word (read from the live listing Dec 23, 2026). Shown on every page.
export const REVIEWS = [
  { name: "Eric Chianese", text: "As an attorney I use notaries fairly often. … I was able to schedule a time that worked for me with no hassle and the entire experience was efficient and easy. I'll definitely be using them again." },
  { name: "Travis", text: "Very smooth process, less than 5 minutes out of my day. At anytime that suits your needs. Highly recommend!" },
  { name: "Troy Longman", text: "Nicolette provides a great notary service. Im an attorney and use her for all my notary needs. She coordinates with my clients and makes it simple on me. All my clients are extremely happy with how easy Nicolette makes the process and with how personal she is." },
  { name: "Caitlin H", text: "Ms. Tara was great and made the process so smooth! She was friendly, helpful, and gave me a great experience." },
  { name: "Pam Thompson", text: "I had such a wonderful experience working with Nicolette! From start to finish, the process was seamless, professional, and stress-free. Communication was clear and the online notary session was quick, efficient, and handled with the utmost care…" },
  { name: "Aly J", text: "The notary service was fast, convenient, and efficient. I was very clear on the steps to take to complete my important documents. I will contact them again for my notary needs." },
  { name: "Jarred Mussen", text: "Great experience! Nicolette was very efficient and made everything extremely smooth and simple for my real estate closing! :)" },
  { name: "KaelaMonni Winter", text: "The notary went smoothly and quickly. Mr Jason was kind, straight forward and made sure to keep me informed as to what was going on and what to expect next." },
  { name: "Nathan Stice", text: "Nicolette was amazing. She was able to clearly explain my role in the notary process. The process was easy, thorough, and her follow up with my finalized documentation was quick and easy to access. She was patient and spent the time to answer any questions I had." },
  { name: "Wallace DeVries", text: "Very happy with the services provided. I was put at ease and everything went well. I would recommend this service!" },
  { name: "Cliff Jordan", text: "Nicollet was amazing! More than fair price for the service, took her time to make sure the docs were filled out completley and correctly. We had a very complicated situation and she handled like a pro! Look no further for a notary." },
  { name: "Brizanelly Murillo", text: "Very professional, knowledgeable, helpful and sweet! Also super convenient to do it through a video conference and she was right on time! 10/10 recommend!" },
  { name: "S. R.", text: "The notary process was quick and easy. Very little wait time. Nicolette was very kind and professional. She had everything prepared and gave me time to review the documents before signing. Thank you for making this swift and painless for me!" },
  { name: "Slade Deliberto", text: "Everything went smoothly with Ms. Tara's notary process. Thank you for making this difficult process a bit easier to navigate and get resolved." },
  { name: "Katrina Naxera", text: "Nicolette was so wonderful! She was friendly, professional, and easy to talk to. She made me feel very safe. She's amazing at her job and deserves a raise!" },
  { name: "Robert Davis", text: "Exactly the type of business woman and business we need. Quick, pleasant and efficient. Thank you for your efforts and support!" },
  { name: "Ricardo Ponton Cruz", text: "I want to thank Nicolette Stratton for her attention, kindness, and professionalism in her notary services. Excellent service, thank you very much, Nicolette." },
  { name: "Glen Grafwallner", text: "Such a pleasant experience. Easy and quick. Nicolette was very helpful and efficient. Asked me about my upcoming birthday adding a personal touch to the experience." },
  { name: "Agustin Quinones", text: "Nicolette is very welcoming and professional in regards to her services. She's very open in explaining the entire process and the expectations. It was nice meeting her and finalizing my documentation on-time." },
  { name: "Katie Wolter", text: "Nicolette was so kind and positive while she helped me through the legal documents. I hope when I have a similar need, Nicolette is available. She was a pleasure to work with." },
  { name: "Dakota Sky", text: "They were fast kind and patient. Very polite and an over all enjoyable experience in the midst of a lot of chaos. I was like a breath of fresh air. Thank you" },
  { name: "W&B Villa Construction, LLC", text: "Some notary moments require patience and understanding, specially if you are going throught a divorce. Nicolette was extremely professional, patient, friendly and she walks you through the process with ease to make sure you understand everything you are signing and that you are confortable…" },
  { name: "Amy Queen", text: "Nicolette was wonderful to work with. She was polite and very professional. She made everything I needed to do extremely easy for me. Thanks again Nicolette!" },
  { name: "Foster Thark", text: "Fast, patient, and kind. Would definitely recommend for any notary concerns you may have. Great conversationist too!" },
];

export const DOCUMENTS = [
  ["Power of attorney", "Statutory durable, general and limited POAs. Texas requires a notary; witnesses are optional."],
  ["Healthcare documents", "Directives to physicians, out of hospital DNR forms and HIPAA releases."],
  ["Real estate", "Warranty deeds, quitclaim deeds, transfer on death deeds, mortgage and closing documents."],
  ["Loan signings", "Purchases, refinances and HELOCs for title companies and lenders."],
  ["Court and family", "Affidavits, name change paperwork, landlord and tenant forms and other sworn statements."],
  ["Affidavits and contracts", "Sworn statements, simple contracts, lien waivers and business forms."],
  ["Medical power of attorney", "Texas medical POA and directive to physicians, signed before a notary or two witnesses."],
  ["Apostille", "Notarization plus help requesting a Texas apostille from the Secretary of State."],
];
