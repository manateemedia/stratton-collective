import Link from "next/link";
import { SITE, PRICING } from "@/lib/site";

// The consumer offer (Dec 11, 2026): the named guarantee and the "what you get" stack.
// Identical on all three sites. Wording lives here so every page says the same thing.
const STATE = SITE.region === "TX" ? "Texas" : "Florida";

export const GUARANTEE = {
  name: "Done Right Guarantee",
  short: "Done right, or we fix it free.",
  faq: [
    "What if something is wrong with my notarization?",
    "We fix it free. That is our Done Right Guarantee: if your document is turned away because of the notarization, we come back or reopen your online session and make it right at no charge, with no new travel fee and no new session fee. The guarantee covers the notarization itself. We are not attorneys, so we cannot write or change the wording of your document.",
  ],
};

const SAME_DAY = PRICING.find((p) => p.name === "Same day");

function Check() {
  return <svg className="offer-check" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Guarantee({ tone = "" }) {
  return (
    <section className={`band offer-g ${tone}`} id="guarantee">
      <div className="wrap offer-g-in">
        <div className="offer-g-badge" aria-hidden="true">
          <svg width="92" height="92" viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" fill="currentColor" /><path d="M8 12.2l2.8 2.8L16.2 9.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div>
          <p className="kicker">The {GUARANTEE.name}</p>
          <h2>If anything is wrong with your notarization, we fix it free.</h2>
          <p className="offer-g-lead">If a bank, court, title company or agency turns your document away because of the notarization, tell us. We make it right at no charge.</p>
          <ul className="offer-list">
            <li><Check /><span><b>In person:</b> we drive back to you. No new travel fee.</span></li>
            <li><Check /><span><b>Online:</b> we reopen your session. No new session fee.</span></li>
            <li><Check /><span><b>No arguing over whose mistake it was.</b> You call or text, we fix it.</span></li>
          </ul>
          <p className="small muted">The guarantee covers the notarization itself: the certificate, stamp, signatures, witnesses and ID check. We are not attorneys, so we cannot write or change the wording of your document or tell you which form to use.</p>
        </div>
      </div>
    </section>
  );
}

const STACK = [
  {
    kind: "In person",
    title: "We come to you",
    price: PRICING[0].price,
    priceNote: SAME_DAY ? `same day ${SAME_DAY.price}` : "price shows before you confirm",
    href: SITE.bookMobile,
    cta: "Book a mobile notary",
    items: [
      "A commissioned notary at your door, 7 days a week, 6am to 10pm",
      "Printing up to 20 pages, free",
      "ID check and a proper record of your signing",
      "Scanning and emailing your finished documents",
      "Two witnesses on request ($40 each)",
      "A real person by call or text, before and after",
      `The ${GUARANTEE.name}: fixed free if anything is wrong`,
    ],
  },
  {
    kind: "Online",
    title: "Sign from your phone",
    price: "Starting at $50",
    priceNote: "1 signer, up to 2 stamps",
    href: SITE.bookOnline,
    cta: "Book an online notary",
    items: [
      `Live video with a ${STATE} commissioned online notary`,
      "About 15 minutes, from anywhere",
      "Identity check, recording and digital seal included",
      "Your notarized PDF ready right after the call",
      "Step by step help getting connected",
      "A real person by call or text, before and after",
      `The ${GUARANTEE.name}: fixed free if anything is wrong`,
    ],
  },
];

// only: "In person" or "Online" to show a single card.
export function ValueStack({ tone = "", only, title = "Everything you get with every notarization" }) {
  const cards = only ? STACK.filter((c) => c.kind === only) : STACK;
  return (
    <section className={`band ${tone}`} id="included">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="muted section-lead">One price covers all of it. No surprise fees, and you see the total before you confirm.</p>
        <div className={`offer-stack${cards.length === 1 ? " is-one" : ""}`}>
          {cards.map((c) => (
            <div className="offer-card" key={c.kind}>
              <div className="offer-card-head">
                <div>
                  <p className="kicker">{c.kind}</p>
                  <h3>{c.title}</h3>
                </div>
                <p className="offer-price">{c.price}<span>{c.priceNote}</span></p>
              </div>
              <ul className="offer-list">
                {c.items.map((x) => <li key={x}><Check /><span>{x}</span></li>)}
              </ul>
              <a className="btn btn-call" href={c.href}>{c.cta}</a>
            </div>
          ))}
        </div>
        <p className="small muted offer-foot">Extra online stamps or signers are $10 each and online witnesses are $20 each. See the full <Link href="/pricing">price list</Link>.</p>
      </div>
    </section>
  );
}

// One line for under hero buttons.
export function GuaranteeLine() {
  return <p className="offer-line"><Check /> {GUARANTEE.short}</p>;
}
