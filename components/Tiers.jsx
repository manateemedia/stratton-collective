import { SITE, PRICING } from "@/lib/site";
import { GUARANTEE } from "@/lib/guarantee";

// Shared by every template (Dec 23, 2026): the white card over the photo, and the price cards.
// Same file on the Florida and Texas sites. Styles: end of app/globals.css.
const Tick = () => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// Our ink stamp, on the corner of the card.
function CardStamp() {
  const n = SITE.name.toUpperCase();
  const long = n.length > 17;
  return (
    <svg className="hc-stamp" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="hcRing" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
      <circle cx="60" cy="60" r="57" fill="#fff" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fontSize={long ? 9.4 : 10.5} fill="currentColor" fontWeight="700"><textPath href="#hcRing" textLength="270">{`WE COME TO YOU ✦ ${n} ✦ `}</textPath></text>
      <path d="M46 61l10 10 19-21" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The card on the photo: title, one sentence, one button, one link. Nothing else goes in here.
// Town pages pass title ("Mobile notary in X"). Hospital pages pass small + place, and call for a phone link.
export function HeroCard({ title = "", small, place, lead, book = "Book a visit", call }) {
  const [first, rest] = title.split(/ in (.+)/);
  const top = small || (rest ? `${first} in` : first);
  const big = place || rest;
  return (
    <div className="hc">
      <CardStamp />
      <h1 className={big && big.length > 24 ? "hc-long" : ""}>{top && <span>{top}</span>} {big}</h1>
      <p className="hc-lead">{lead}</p>
      <a className="btn btn-call hc-book" href={SITE.bookMobile}>{book}</a>
      <p className="hc-or">{call ? <>or <a href={SITE.phoneHref}>call or text {SITE.phone}</a></> : <>or <a href={SITE.bookOnline}>sign online by video</a></>}</p>
    </div>
  );
}

// The facts, in one even row under the photo. proof = [headline, small line].
export function HeroFacts({ proof }) {
  const facts = [[PRICING[0].price, "We come to you"], ["7 days a week", "6am to 10pm"], proof, ["Done right", "or we fix it free"]];
  return (
    <section className="hf" aria-label="At a glance">
      <ul className="wrap">{facts.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
    </section>
  );
}

const TIERS = {
  Basic: { points: ["Our lowest price", "Pick the day and time"], cta: "Pick a time" },
  "Next day": { points: ["A notary by tomorrow", "Evenings and weekends too"], cta: "Book next day" },
  "Same day": { tag: "Need it today?", points: ["One flat visit price", "Homes, offices and hospitals"], cta: "Book same day" },
  Emergency: { points: ["For signings that can't wait", "Call first so we can confirm"], cta: "Call us now", call: true },
};

function Amount({ price }) {
  const n = (price.match(/\$[\d,]+/) || [price])[0];
  const [before, after] = price.split(n);
  return <p className="tier-price">{before.trim() && <small>{before.trim()}</small>}<b>{n}</b>{after && after.trim() && <small>{after.trim()}</small>}</p>;
}

export function PriceTiers() {
  return (
    <>
      <div className="tiers">
        {PRICING.map((p) => {
          const t = TIERS[p.name] || { points: [], cta: "Book" };
          return (
            <div className={`tier${t.tag ? " tier-on" : ""}`} key={p.name}>
              {t.tag && <p className="tier-tag">{t.tag}</p>}
              <div className="tier-head"><h3>{p.name}</h3><p>{p.when}</p></div>
              <Amount price={p.price} />
              <ul>{t.points.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
              <a className="tier-btn" href={t.call ? SITE.phoneHref : SITE.bookMobile}>{t.cta}</a>
            </div>
          );
        })}
      </div>
      <div className="tier-incl">
        <strong>Every visit includes</strong>
        <span><Tick />Travel to you</span>
        <span><Tick />Printing up to 20 pages</span>
        <span><Tick />{GUARANTEE.name}</span>
        <em>Need witnesses? We bring them for $40 each.</em>
      </div>
    </>
  );
}

// Fills the open side when a town has only one list of places.
export function BedsideChecks() {
  return (
    <div className="fl-visit bc">
      <h3>Before a bedside visit</h3>
      <ul>
        <li><div><strong>They are awake and clear</strong><span>They know what the paper is and want to sign it.</span></div></li>
        <li><div><strong>Their photo ID is close by</strong><span>Check their wallet, or ask the nurse.</span></div></li>
        <li><div><strong>The papers are ready, not signed</strong><span>We have to watch them sign.</span></div></li>
      </ul>
      <a className="btn btn-call" href={SITE.bookMobile}>Book a bedside visit</a>
    </div>
  );
}
