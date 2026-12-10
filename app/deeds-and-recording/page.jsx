import Link from "next/link";
import { Photo, Reviews, Faq, PhoneIcon } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import PriceBuilder from "./PriceBuilder";
import "./dp.css";

// PREVIEW: not linked from the menu, not in the sitemap, hidden from search until pricing and wording are final.
export const metadata = {
  title: "Deed Preparation, Online Notary and E-Recording in Florida",
  description: "Quitclaim deeds, Lady Bird deeds and powers of attorney prepared from your answers, notarized online and recorded with the county clerk. One flat price.",
  robots: { index: false, follow: false },
};

const START = "/contact"; // TODO: point at the intake form for each document once the funnel is built
const PACKAGES = [
  { name: "Lady Bird deed", tag: "Most requested", price: 479, blurb: "Keep full control of your home now. Name who receives it later.", parts: [["Prepared from your answers", 279], ["Notarized online", 75], ["Recorded with the county", 125]] },
  { name: "Quitclaim deed", href: "/deeds-and-recording/quitclaim", price: 479, blurb: "Add or remove a name on a Florida property.", parts: [["Prepared from your answers", 279], ["Notarized online", 75], ["Recorded with the county", 125]] },
  { name: "Power of attorney", price: 304, blurb: "Name someone you trust to act for you.", parts: [["Prepared from your answers", 189], ["Notarized online, two witnesses included", 115]] },
];

const faqs = [
  ["What is e-recording?", "It is filing your document with the county clerk through a secure electronic system instead of mailing it or waiting in line. The clerk records it and sends back a stamped copy, which we email to you."],
  ["Which documents can you prepare and record?", "Quitclaim deeds, Lady Bird deeds and powers of attorney are the most common. We also record notices of commencement, lien releases, satisfactions of mortgage and affidavits. If you do not see yours, ask us."],
  ["Can you tell me which deed I need?", "No. We are not attorneys, so we cannot recommend a document or explain how it affects your rights. You choose the document and give us the details, and we type them in exactly as you wrote them. If you are not sure, speak with a Florida attorney first."],
  ["How does payment work?", "You pay a 50% deposit before we start. The balance is due when your draft is ready, before signing."],
  ["Do I have to be in Florida to sign?", "No. If the property is in Florida, you can sign on a video call from anywhere with a phone or computer and a valid photo ID."],
  ["Do I need to mail you anything?", "Not if you sign online. The document is electronic from start to finish. If you sign on paper, we scan the signed original for the clerk."],
  ["What ID do I need?", "A current driver license, state ID or passport for each person signing."],
  ["Who are the witnesses?", "Florida deeds and powers of attorney need two witnesses. We provide them, so you do not have to find anyone."],
  ["How long does recording take?", "That depends on the county clerk. We submit as soon as your document is signed and send your recorded copy the moment it comes back."],
  ["What do I get when it is done?", "A copy of your recorded document showing the clerk's stamp, with the official book and page or instrument number."],
  ["What if I only need one step?", "That is fine. You can have us prepare, notarize or record on its own at the single step price."],
  ["What if I find a mistake in my draft?", "Tell us in writing what should change and we update it. Nothing is signed or recorded until you have read the draft and approved it."],
];

function Cta({ label = "Start my document", light = false, href = START }) {
  return (
    <div className="cta-row dp-cta">
      <Link className="btn btn-call" href={href}>{label}</Link>
      <a className={`btn ${light ? "btn-paper" : "btn-line"}`} href={SITE.phoneHref}><PhoneIcon /> Call or text {SITE.phone}</a>
    </div>
  );
}

function Story({ image, kicker, title, children, flip, label, href }) {
  return (
    <section className="dp-story">
      <div className={`wrap dp-story-in${flip ? " flip" : ""}`}>
        <div className="dp-story-photo"><Photo image={image} ratio={0.8} /></div>
        <div className="dp-story-copy">
          <p className="kicker">{kicker}</p>
          <h2>{title}</h2>
          {children}
          <Cta label={label} href={href} />
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div className="dp">
      <section className="dp-hero">
        <div className="dp-hero-bg"><Photo image={IMG.houseBlueprint} ratio={0.5} priority sizes="100vw" /></div>
        <div className="wrap dp-hero-in">
          <div>
            <h1>Your deed prepared, notarized and recorded. All from your couch.</h1>
            <p className="lead">Answer a few questions. We type your document, notarize it on a video call and file it with the county clerk. You see your exact price before you pay. No courthouse line.</p>
            <Cta light />
            <ul className="dp-trust">
              <li><span className="stars" aria-hidden>★★★★★</span> <strong>{SITE.rating}</strong> from {SITE.reviewCount} Google reviews</li>
              <li>Florida commissioned notaries</li>
              <li>Open 7 days, 8am to 8pm</li>
            </ul>
          </div>
          <div className="dp-pick">
            <p className="dp-pick-h">What do you need?</p>
            {PACKAGES.map((p) => (
              <Link key={p.name} href={p.href || "#pricing"} className="dp-pick-row">
                <span><strong>{p.name}</strong><small>{p.blurb}</small></span>
                <span className="dp-pick-price">from ${p.price}</span>
              </Link>
            ))}
            <Link href="/contact" className="dp-pick-more">Something else? Ask us</Link>
          </div>
        </div>
      </section>

      <section className="dp-creds" aria-label="Credentials">
        <div className="wrap dp-creds-in">
          <div className="dp-cred-logo"><img src="/faldp-logo.jpg" alt="Florida Association of Legal Document Preparers logo" width={72} height={72} loading="lazy" /><span><strong>FALDP certified document preparers</strong><span>Certified by the Florida Association of Legal Document Preparers, a statewide trade association.</span></span></div>
          <div><strong>Florida commissioned notaries</strong><span>Every signing is handled by a notary commissioned by the State of Florida.</span></div>
          <div><strong>{SITE.rating} stars on Google</strong><span>From {SITE.reviewCount} client reviews.</span></div>
        </div>
      </section>

      <section className="dp-steps">
        <div className="wrap">
          <h2>Three steps. One company. Nothing to drive to.</h2>
          <div className="dp-step-grid">
            {[
              [IMG.fountainPen, "We prepare it", "You answer a short set of questions online. We type your answers into the Florida form and send a draft to check."],
              [IMG.videoCall, "We notarize it", "Sign on a video call from your phone or laptop. Prefer in person? We come to you anywhere in Alachua County."],
              [IMG.courthouse, "We record it", "We file with the county clerk electronically and email you the stamped, recorded copy."],
            ].map(([im, t, d], i) => (
              <div className="dp-step" key={t}>
                <Photo image={im} ratio={0.62} sizes="(max-width: 900px) 100vw, 33vw" />
                <span className="dp-step-n" aria-hidden>{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dp-pricing" id="pricing">
        <div className="wrap">
          <p className="kicker">Clear pricing</p>
          <h2>Pick your document. We handle every step.</h2>
          <p className="dp-sub">Answer a few quick questions and we show your exact price. Simple documents cost the least.</p>
          <div className="dp-cards">
            {PACKAGES.map((p) => (
              <div className={`dp-card${p.tag ? " is-pick" : ""}`} key={p.name}>
                {p.tag && <span className="dp-tag">{p.tag}</span>}
                <h3>{p.name}</h3>
                <p className="dp-blurb">{p.blurb}</p>
                <p className="dp-price"><small>from</small> ${p.price}</p>
                <p className="dp-save">Everything included, start to finish.</p>
                <ul>
                  {p.parts.map(([t, n]) => <li key={t}><span>{t}</span><span>${n}</span></li>)}
                </ul>
                <Link className="btn btn-call" href={p.href || START}>{p.href ? "Start my quitclaim deed" : "Get my exact price"}</Link>
              </div>
            ))}
          </div>
          <p className="dp-fine">County recording fees are shown before you pay. In person signing in Alachua County is available. Need a notice of commencement, lien release or another document? <Link href="/contact">Ask us for a price</Link>.</p>
        </div>
      </section>

      <section className="dp-build" id="build">
        <div className="wrap">
          <h2>Build your price</h2>
          <p className="dp-sub-dark">Pick what you need and see your total. No surprises later.</p>
          <PriceBuilder />
        </div>
      </section>

      <Story image={IMG.seniorCouple} kicker="Lady Bird deed" title="Stay in charge of your home, and decide who it goes to" label="Start my Lady Bird deed">
        <p>A Lady Bird deed, also called an enhanced life estate deed, lets you keep full control of your Florida home while you are living and names the people who receive it afterward.</p>
        <ul className="dp-ticks"><li>You tell us the property and the names</li><li>You read and approve the draft</li><li>We notarize and record it for you</li></ul>
      </Story>
      <Story flip image={IMG.houseModel} kicker="Quitclaim deed" title="Add or remove a name on your property" label="Start my quitclaim deed" href="/deeds-and-recording/quitclaim">
        <p>People use a quitclaim deed after a marriage or divorce, to add a family member, or to move a home into a trust. We prepare it from your details and handle the signing and the filing.</p>
      </Story>
      <Story image={IMG.holdingHands} kicker="Power of attorney" title="Give someone you trust the power to help" label="Start my power of attorney">
        <p>We prepare the document from your answers and notarize it with the two witnesses Florida requires. Online, at home, or at a hospital or care community bedside.</p>
      </Story>

      <Reviews count={6} />

      <section className="dp-ready">
        <div className="wrap dp-story-in flip">
          <div className="dp-story-photo"><Photo image={IMG.reviewingDocs} ratio={0.8} /></div>
          <div className="dp-story-copy">
            <h2>Nothing is signed until you say it is right</h2>
            <ul className="dp-ticks">
              <li>You see the full price before you pay</li>
              <li>You read and approve your draft first</li>
              <li>We check ID and record every signing in our journal</li>
            </ul>
            <h3>Have these ready</h3>
            <p>The property address or a copy of your current deed, the full legal names of everyone involved, and a photo ID for each signer.</p>
            <Cta />
          </div>
        </div>
      </section>

      <Faq items={faqs} title="Common questions" />

      <section className="dp-final">
        <div className="wrap">
          <h2>Start now and be done this week</h2>
          <p>About ten minutes online, or call and we will walk you through it.</p>
          <Cta light />
          <p className="dp-legal">{SITE.name} is not a law firm. We are nonlawyers who prepare documents from the information you provide. We do not give legal advice or choose documents for you.</p>
        </div>
      </section>
    </div>
  );
}
