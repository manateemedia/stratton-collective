import { SITE, PRICING } from "@/lib/site";
import { GUARANTEE } from "@/lib/guarantee";

// Shared by every template (Dec 23, 2026): the white card over the photo, and the price cards.
// Same file on the Florida and Texas sites. Styles: end of app/globals.css.
const Tick = () => <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// top: the small line above the title. Then title, one sentence, three facts, two buttons.
export function HeroCard({ title, lead, top, book = "Book a notary" }) {
  return (
    <div className="fl-card hc">
      {top && <div className="hc-top">{top}</div>}
      <h1>{title}</h1>
      <p className="hc-lead">{lead}</p>
      <ul className="hc-facts">
        <li><strong>{PRICING[0].price}</strong><span>We come to you</span></li>
        <li><strong>7 days</strong><span>6am to 10pm</span></li>
        <li className="hc-ok"><strong>Done right</strong><span>or we fix it free</span></li>
      </ul>
      <div className="hc-btns">
        <a className="btn btn-call" href={SITE.bookMobile}>{book}</a>
        <a className="btn hc-alt" href={SITE.bookOnline}>Sign online by video</a>
      </div>
    </div>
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
