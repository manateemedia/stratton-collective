// One place for every business detail. Change it here and it updates everywhere.
export const SITE = {
  name: "The Homosassa Notary",
  legalName: "The Homosassa Notary by Stratton Collective",
  url: "https://thehomosassanotary.com",
  phone: "(352) 443-6272",
  phoneHref: "tel:+13524436272",
  smsHref: "sms:+13524436272",
  email: "info@strattoncollective.org",
  // Every website lead is also emailed to the Homosassa head notary (Tara). Not shown on the site.
  leadCopyTo: ["tara.flnotary@gmail.com"],
  city: "Homosassa",
  region: "FL",
  county: "Citrus County",
  postalCode: "34446",
  hoursText: "Open 7 days, 6am to 10pm",
  hoursSchema: "Mo-Su 06:00-22:00",
  reviewCount: 122, // shared Stratton Collective reviews; shown on the /book sticker page (Nicolette, Dec 5)
  rating: "5.0",
  // Booking links: Homosassa event types in the company Calendly (Dec 3). Booking emails for these are forwarded to Tara.
  bookMobile: "https://calendly.com/nicoletteflnotary/homosassa-mobile-notary",
  bookOnline: "https://calendly.com/nicoletteflnotary/homosassa-online-notary",
  // Chat quiz (components/ChatQuiz.jsx): which Calendly question each chat answer fills, per booking link.
  // a1 is the first question on the Calendly form after name and email, a2 the second, and so on.
  // Not mapped yet for the Homosassa events (forms not checked), so only name and email are filled in.
  // Witness fee per witness, shown in the chat quiz. Keep in step with the prices written on the pricing, FAQ and service pages.
  witnessPrice: { mobile: "$40", online: "$20" },
  // Faces and names in the chat bubble on this site, in order (photos are public/team/<name>-sm.jpg).
  chatTeam: ["nicolette", "tara", "ross", "chad", "sharon", "desiree"],
  // The chat shows "Online now" from 6am to 1am in this time zone, and "Back online at 6am" otherwise.
  chatTimeZone: "America/New_York",
  // Homosassa has its own two Calendly events. Question order from Nicolette's screenshots of the editor, Dec 11, 2026.
  // In person (first two questions were off screen and are assumed to match Gainesville: documents, pages):
  // printed a3 (dropdown), address a4, witnesses a5 (dropdown), phone a6, people signing a7, plus Calendly's Location box.
  // Online (/homosassa-online-notary): documents a1, pages a2, "documents ready to send?" a3 (dropdown the quiz does not
  // ask, left for them to pick), phone a4, witnesses a5 (dropdown with its own wording, translated below).
  chatSlots: {
    mobile: { doc: "a1", pages: "a2", printed: "a3", address: "a4", witnesses: "a5", phone: "a6", signers: "a7", location: true },
    online: { doc: "a1", pages: "a2", phone: "a4", witnesses: "a5", fixed: { location: "Online by video" },
      maps: { witnesses: { "Yes, please provide witnesses for me": "Yes. Please provide witnesses for me", "Yes, but I have my own witnesses that are not related to the signers": "Yes, but I have my own witnesses", "No, my documents do not need witnesses": "No witnesses required" } } },
  },
  // 15 minute enterprise account setup call (Calendly, next day at the earliest). Leave "" until the event exists:
  // pages then say "call or text to pick a time" instead of showing a booking button.
  bookSetup: "",
  // Google review links (swap in the Homosassa profile's g.page link once it is verified)
  googleReviews: "https://g.page/r/CffU9dIYNqc8EBM",
  googleWriteReview: "https://g.page/r/CffU9dIYNqc8EBM/review",
  sameAs: [],
  // Head notary for Homosassa, from Florida Department of State notary records (checked Dec 2, 2026).
  notaryName: "Tara Lindberg",
  notaryId: "HH 868800",
  commissionExpires: "March 23, 2031",
  owner: "Nicolette Stratton",
  get commissionText() {
    return `Florida Notary Public ${this.notaryName}, Commission ${this.notaryId}, expires ${this.commissionExpires}. Bonded and insured. The Homosassa Notary is part of Stratton Collective.`;
  },
};

export const PRICING = [
  { name: "Basic", when: "72 hours notice", price: "From $75", note: "Price depends on location and documents." },
  { name: "Next day", when: "Within 24 hours", price: "From $125", note: "Price depends on location and documents." },
  { name: "Same day", when: "Within 4 to 8 hours", price: "$200 flat", note: "Within 20 miles of Homosassa." },
  { name: "Emergency", when: "Within the hour", price: "$275 flat", note: "Within 20 miles of Homosassa. Call to confirm." },
];

export const ADDONS = [
  "Witnesses: $40 each in person, $20 each online",
  "Printing: free up to 20 pages",
  "Jail and prison visits: $175 per visit",
  "Scanning, emailing and mailing your finished documents",
];

// Real Google reviews of Nicolette from the Stratton Collective Gainesville FL Google Business Profile (Nov 2026).
// Shown as reviews of Stratton Collective. Replace with Homosassa reviews once that profile has them.
export const REVIEWS = [
  { name: "Eric Chianese", when: "a day ago", text: "As an attorney I use notaries fairly often. … I was able to schedule a time that worked for me with no hassle and the entire experience was efficient and easy. I'll definitely be using them again." },
  { name: "Pam Thompson", when: "a year ago", text: "I had such a wonderful experience working with Nicolette! From start to finish, the process was seamless, professional, and stress-free. Communication was clear and the online notary session was quick, efficient, and handled…" },
  { name: "Troy Longman", when: "a year ago", text: "Nicolette provides a great notary service. Im an attorney and use her for all my notary needs. She coordinates with my clients and makes it simple on me. All my clients are extremely happy with how easy Nicolette makes the…" },
  { name: "W&B Villa Construction, LLC", when: "a year ago", text: "Some notary moments require patience and understanding, specially if you are going throught a divorce. Nicolette was extremely professional, patient, friendly and she walks you through the process with ease to make sure you…" },
  { name: "Nathan Stice", when: "a year ago", text: "Nicolette was amazing. She was able to clearly explain my role in the notary process. The process was easy, thorough, and her follow up with my finalized documentation was quick and easy to access. She was patient and spent…" },
  { name: "Sharon Brellis", when: "a year ago", text: "Nicolette is just the most professional, organized, kindest, definitely affordable and accommodating notary republic I’ve EVER worked with ….and I’ve had to use Notary Services so many, many times in my life! She quickly…" },
  { name: "Jarred Mussen", when: "a year ago", text: "Great experience! Nicolette was very efficient and made everything extremely smooth and simple for my real estate closing! :)" },
  { name: "S. R.", when: "a year ago", text: "The notary process was quick and easy. Very little wait time. Nicolette was very kind and professional. She had everything prepared and gave me time to review the documents before signing. Thank you for making this swift and…" },
  { name: "Katrina Naxera", when: "a year ago", text: "Nicolette was so wonderful! She was friendly, professional, and easy to talk to. She made me feel very safe. She's amazing at her job and deserves a raise!" },
  { name: "Sonia Shisgal", when: "2 years ago", text: "My husband and I recently got through a divorce and to have our documents notarized we've worked along with Nicollete. She was truly a gem, she took care of us both while others were giving us a hard time. She was patient and…" },
  { name: "Brizanelly Murillo", when: "a year ago", text: "Very professional, knowledgeable, helpful and sweet! Also super convenient to do it through a video conference and she was right on time! 10/10 recommend!" },
  { name: "Cliff Jordan", when: "a year ago", text: "Nicollet was amazing! More than fair price for the service, took her time to make sure the docs were filled out completley and correctly.…" },
  { name: "Agustin Quinones", when: "a year ago", text: "Nicolette is very welcoming and professional in regards to her services. She's very open in explaining the entire process and the expectations. It was nice meeting her and finalizing my documentation on-time." },
  { name: "Glen Grafwallner", when: "a year ago", text: "Such a pleasant experience. Easy and quick. Nicolette was very helpful and efficient. Asked me about my upcoming birthday adding a personal touch to the experience." },
  { name: "Dakota Sky", when: "2 years ago", text: "They were fast kind and patient. Very polite and an over all enjoyable experience in the midst of a lot of chaos. I was like a breath of fresh air. Thank you" },
  { name: "Amy Queen", when: "a year ago", text: "Nicolette was wonderful to work with. She was polite and very professional. She made everything I needed to do extremely easy for me. Thanks again Nicolette!" },
  { name: "Chris", when: "a year ago", text: "Very pleasant experience with Nicolette, going through this particular situation. She did make the process easy to get through. Would enjoy using her again......under different circumstances, of course, LOL. Would recommend!" },
  { name: "Carolin De La Rosa", when: "2 years ago", text: "Nicole was easy going and professional during our session, she clarified any questions asked . Therefore making me feel comfortable during the process. I Would highly recommend to others." },
  { name: "Evandro Patricio", when: "2 years ago", text: "My experience with Nicolette was inceredibly easy and pleasant. She made the process very easy, was knoweledgeble and courteous. I highly recomend her services!" },
  { name: "Debbie Garcia", when: "a year ago", text: "My appointment with Nicolette was super smooth and easy! I would definetly recommend this professional to anyone in search of a great service." },
  { name: "Catherine DeFrancesco", when: "a year ago", text: "Nicolette was professional and friendly. She made the process smooth and easy. Thank you. I would definitely recommend her." },
];

export const DOCUMENTS = [
  ["Power of attorney", "General, durable and limited POAs, signed with two witnesses as Florida requires. We bring the witnesses."],
  ["Healthcare documents", "Advance directives, living wills, healthcare surrogate forms and HIPAA releases."],
  ["Real estate", "Quit claim deeds, warranty deeds, mortgage and closing documents."],
  ["Loan signings", "Purchases, refinances and HELOCs for title companies and lenders."],
  ["Boats, cars and RVs", "Bills of sale, title affidavits and Florida VIN verification (HSMV 82042)."],
  ["Affidavits and contracts", "Sworn statements, simple contracts, lien waivers and business forms."],
  ["Court and family", "Small claims, name changes, parenting plans, landlord and tenant forms."],
  ["Apostille", "Notarization plus help getting your Florida apostille for use abroad."],
];
