import Link from "next/link";
import { Photo, Seal, Steps, Faq, Breadcrumbs, JsonLd, PhoneIcon } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

// Florida uncontested divorce form preparation by a nonlawyer.
// Must stay within Rule 10-2.2, Rules Regulating The Florida Bar:
// Supreme Court approved forms only, factual questions only, explain how to file,
// no legal advice, no choosing remedies, no drafting custom documents, no "paralegal" title.
// Form 12.900(a) Disclosure From Nonlawyer is signed before any help is given.

const PATH = "/florida-divorce-document-preparation";
const PRICE = 479;
const EMAIL_HREF = `mailto:${SITE.email}?subject=${encodeURIComponent("Florida divorce document preparation")}`;

export const metadata = {
  title: "Florida Uncontested Divorce Document Preparation | $479 Flat",
  description:
    "Florida uncontested divorce forms typed for you for $479 flat. Florida Supreme Court approved family law forms, prepared online by a nonlawyer form preparer. Not a law firm.",
  alternates: { canonical: PATH },
};

const included = [
  "Typing your Florida Supreme Court approved family law forms for an uncontested divorce, using the facts you give us",
  "Forms for both spouses, with or without minor children",
  "Checking your answers for spelling, typos and blanks you missed",
  "One round of corrections if you change your information",
  "Plain instructions on how to file the forms yourself through the Florida Courts E-Filing Portal",
  "Finished forms as PDFs, plus printed copies on request",
];

const notIncluded = [
  "The court filing fee, paid to the Clerk of Court (it varies by county and is usually just over $400)",
  "Notary fees, if your forms need to be notarized",
  "The parent education course, if you have minor children",
  "Legal advice, or anyone appearing in court for you",
];

const can = [
  "Give you the Florida Supreme Court approved family law forms",
  "Ask you factual questions so the blanks get filled in correctly",
  "Type your answers onto the forms",
  "Fix obvious spelling and typing mistakes",
  "Explain how to file the forms with the court",
];

const cannot = [
  "Tell you which forms, options or remedies are right for you",
  "Tell you what your rights are or what you should ask for",
  "Write custom agreements or change the court's form wording",
  "Tell you how to testify or what to say to a judge",
  "Represent you or appear in court for you",
];

const faqs = [
  ["Are you lawyers?", "No. Stratton Collective is not a law firm and no one here is a lawyer licensed in Florida. We are nonlawyer form preparers. We may not give legal advice or accept fees for legal advice."],
  ["Is it legal for a nonlawyer to prepare divorce forms in Florida?", "Yes, within limits. Under Rule 10-2.2 of the Rules Regulating The Florida Bar, a nonlawyer may help a self-represented person fill in Florida Supreme Court approved family law forms by asking factual questions and explaining how to file. The nonlawyer cannot give legal advice or advise on remedies or courses of action."],
  ["What does uncontested mean?", "In general, it means both spouses agree on everything: property, debts, and, if there are children, the parenting plan, time sharing and child support. If you and your spouse disagree on anything, or you are not sure what you are entitled to, please talk to a Florida attorney before using a form service."],
  ["Who picks the forms?", "You do. The Florida Courts self-help website lists the forms used for each kind of case. We can give you the approved forms and fill in the blanks with your facts, but we cannot tell you which ones fit your situation. A Florida attorney can."],
  ["What is the $479 for?", "It covers our time typing and checking your Florida Supreme Court approved forms and explaining how to file them. It does not include the court filing fee, notary fees or legal advice."],
  ["Do I still have to file?", "Yes. You are representing yourself, so you file the forms with the Clerk of Court, usually online through the Florida Courts E-Filing Portal. We explain how filing works."],
  ["Will I have to go to court?", "It depends on your county and your judge. Some uncontested cases need a short final hearing, often by video. The Clerk's office or the court's self-help center can tell you what your county requires."],
  ["Can you notarize the forms too?", "Ask us when you start. Notary fees are separate from document preparation, and we will tell you how notarization can be arranged for your forms."],
  ["What will I sign before we start?", "Florida Family Law Form 12.900(a), Disclosure From Nonlawyer. It says in writing that we are not lawyers and what we can and cannot do. We both sign it, you keep a copy, and we keep a copy. Every form we help with also lists our name, business, address, phone and email, as the rule requires."],
  ["What if I need a lawyer?", "The Florida Bar Lawyer Referral Service can connect you with a Florida attorney. Many attorneys also offer limited help, like reviewing your forms or answering questions for a flat fee."],
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Florida uncontested divorce document preparation (nonlawyer form preparation)",
  serviceType: "Legal form preparation by a nonlawyer",
  description: "Typing Florida Supreme Court approved family law forms for self-represented spouses in an uncontested Florida divorce. Not legal advice. Not a law firm.",
  provider: { "@id": `${SITE.url}/#business` },
  areaServed: { "@type": "State", name: "Florida" },
  url: `${SITE.url}${PATH}`,
  offers: { "@type": "Offer", price: String(PRICE), priceCurrency: "USD", description: "Flat fee for form preparation. Court filing fee and notary fees not included." },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Florida divorce document preparation", path: PATH }]} />
      <JsonLd data={serviceSchema} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">Florida uncontested divorce</p>
            <h1>Florida divorce document preparation, ${PRICE} flat</h1>
            <p className="lead">You and your spouse agree on everything. We type your Florida Supreme Court approved divorce forms from the facts you give us, check them for typos and explain how to file. Done online, anywhere in Florida.</p>
            <div className="cta-row">
              <a className="btn btn-ink" href={SITE.smsHref}>Text us to get started</a>
              <a className="btn btn-line" href={EMAIL_HREF}>Email us</a>
            </div>
            <a className="call-link" href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>
            <p className="disclaimer"><strong>We are not lawyers.</strong> Stratton Collective is not a law firm and cannot give legal advice. This is a document preparation service only.</p>
          </div>
          <div className="hero-media">
            <Photo image={IMG.reviewingDocs} ratio={1.25} priority sizes="(max-width: 900px) 100vw, 46vw" />
            <Seal size={150} className="hero-seal" />
          </div>
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap price-wrap">
          <div>
            <h2>One flat price</h2>
            <p className="big-price">${PRICE} <span>document preparation</span></p>
            <p className="muted">No hourly billing and no surprise add-ons from us. Court and notary fees are separate and paid to them, not to us.</p>
          </div>
          <div className="fee-sheet">
            <p className="fee-title">What is included</p>
            <ul>{included.map((i) => <li key={i}>{i}</li>)}</ul>
            <p className="fee-title">Not included</p>
            <ul>{notIncluded.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps items={[
            ["Sign the disclosure", "Before we help, we both sign Florida Form 12.900(a), Disclosure From Nonlawyer. It explains that we are not lawyers and what we can and cannot do."],
            ["Give us your facts", "You fill out a written questionnaire. If something is blank or unclear, we ask factual questions, like names, dates and addresses."],
            ["We type your forms", "We type your answers onto the Florida Supreme Court approved forms you need, exactly as you give them, and check for typos."],
            ["Review and sign", "You and your spouse read every page, make any changes and sign. Some forms must be signed in front of a notary."],
            ["You file", "You file the forms with the Clerk of Court, usually through the Florida Courts E-Filing Portal. We explain how filing works."],
          ]} />
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap">
          <h2>What we can and cannot do</h2>
          <p className="muted section-lead">Florida law limits what nonlawyers may do when helping with legal forms (Rule 10-2.2, Rules Regulating The Florida Bar). We follow it on every case.</p>
          <div className="cards">
            <div className="card-plain">
              <h3>We can</h3>
              <ul>{can.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <div className="card-plain">
              <h3>We cannot</h3>
              <ul>{cannot.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap prose">
          <h2>Is a form service a good fit?</h2>
          <p>Florida courts publish general information about uncontested divorce on the <a href="https://www.flcourts.gov/Resources-Services/Office-of-Family-Courts/Self-Help-Information" rel="noopener">Florida Courts self-help pages</a>. In general, people who use form services:</p>
          <ul>
            <li>Agree with their spouse on every issue</li>
            <li>Know what forms they need, or have read the court's self-help information</li>
            <li>Are comfortable representing themselves in court</li>
          </ul>
          <p><strong>Talk to a Florida attorney first</strong> if you and your spouse disagree on anything, if there is domestic violence, a business, a retirement account or real estate to divide, or if you are not sure what your rights are. The <a href="https://www.floridabar.org/public/lrs/" rel="noopener">Florida Bar Lawyer Referral Service</a> can help you find one.</p>
          <p>Need divorce papers notarized that are already filled out? See our <Link href="/divorce-documents-notary">divorce document notary</Link> page.</p>
        </div>
      </section>

      <Faq items={faqs} />

      <section className="band tone-mist">
        <div className="wrap narrow">
          <h2>Ready to start?</h2>
          <p>Text or email us and we will send the disclosure and the questionnaire.</p>
          <div className="cta-row">
            <a className="btn btn-ink" href={SITE.smsHref}>Text {SITE.phone}</a>
            <a className="btn btn-line" href={EMAIL_HREF}>Email {SITE.email}</a>
          </div>
          <p className="disclaimer">Stratton Collective is not a law firm, and no one here is a lawyer licensed to practice law in Florida. We may not give legal advice or accept fees for legal advice. We are not paralegals: Florida reserves that title for people working under a lawyer's supervision. We help self-represented people complete Florida Supreme Court approved forms only, as allowed by Rule 10-2.2 of the Rules Regulating The Florida Bar. Using this service does not create an attorney-client relationship, and nothing on this page is legal advice. Results, timelines and court requirements vary by county.</p>
        </div>
      </section>
    </>
  );
}
