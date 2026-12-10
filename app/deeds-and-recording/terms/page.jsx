import { SITE } from "@/lib/site";

// DRAFT terms written Dec 9, 2026. Must be reviewed by a Florida attorney, and the bracketed items decided, before launch.
export const metadata = { title: "Terms and Service Agreement: Document Preparation and Recording", robots: { index: false, follow: false } };

const S = [
  ["1. Who we are and what we do", ["Stratton Collective (\"we\") provides document typing, notarization and recording services. We are not a law firm. Our staff are not attorneys and are not acting as your attorney.", "We type the information you give us in writing into the form you have chosen, exactly as you provide it. We do not give legal advice, choose a document for you, tell you what to write, or explain how a document affects your rights."]],
  ["2. Your responsibilities", ["You chose the type of document yourself. You are responsible for every answer you give us, including names, addresses and the legal description of the property.", "You must read your draft carefully before you approve it. Once you approve a draft, you accept it as correct.", "If you are unsure which document you need or what it should say, speak with a licensed Florida attorney before you order."]],
  ["3. Price and payment", ["You will see your total before you pay. A deposit of 50% is due before we start. The balance is due when you approve your draft and before the final document is released, notarized or recorded.", "County recording fees and any documentary stamp tax are set by the county and the State of Florida and are [INCLUDED IN / ADDED TO] your total.", "[REFUND POLICY: for example, the deposit is refundable until we send your first draft and not after.]"]],
  ["4. Drafts and changes", ["We aim to send your draft within 24 hours and no later than 48 hours after your deposit is received.", "Drafts are watermarked and are not valid for signing or recording. If something in your draft is wrong, tell us in writing exactly what it should say and we will update it. [NUMBER] rounds of changes are included."]],
  ["5. Notarization", ["If you choose our notary, the signer must appear before the notary in person or by live video, show valid government photo ID, and sign willingly. A notary may refuse to notarize if these requirements are not met.", "If you choose your own notary, you are responsible for making sure the document is signed, witnessed and notarized correctly."]],
  ["6. Recording", ["We submit your signed document to the clerk of court for the county you named. The clerk decides whether to accept a document and how long recording takes. We cannot guarantee acceptance or timing.", "If the clerk rejects a document because of information you provided, correcting and resubmitting it may cost extra."]],
  ["7. No guarantee of legal result", ["We do not promise that a document will achieve any particular legal, tax or financial result. We are not responsible for the legal effect of a document you chose and approved."]],
  ["8. Your information", ["We use the information and photos you send only to prepare, notarize and record your document and to contact you about your order. Recorded documents become public records."]],
  ["9. Electronic records", ["You agree to receive drafts, notices and receipts by email and text, and to sign this agreement electronically by ticking the box on our order form."]],
  ["10. Florida law", ["This agreement is governed by the laws of the State of Florida."]],
];

export default function Page() {
  return (
    <section className="band">
      <div className="wrap prose">
        <h1>Terms and Service Agreement</h1>
        <p className="muted">Document preparation, notarization and recording. Draft for review, not yet in effect.</p>
        {S.map(([h, ps]) => (<div key={h}><h2>{h}</h2>{ps.map((t) => <p key={t}>{t}</p>)}</div>))}
        <p>Questions about these terms: {SITE.email} or {SITE.phone}.</p>
      </div>
    </section>
  );
}
