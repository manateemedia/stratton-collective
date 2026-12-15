import "./contact.css";
import { Breadcrumbs, AreaLinks, Reviews, Icon } from "@/components/ui";
import { GuaranteeLine } from "@/components/Offer";
import { OpenNow, ContactForm } from "@/components/ContactBits";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Contact a Gainesville Notary | Call or Text (352) 443-6272",
  description: "Call or text (352) 443-6272 or email us. Open 7 days, 6am to 10pm. Book a mobile or online notary in Gainesville, FL.",
  alternates: { canonical: "/contact" },
};

// Faces come from SITE.chatTeam (photos in public/team/<name>-sm.jpg), the same people as the chat bubble.
const TEAM = (SITE.chatTeam || []).map((id) => ({ id, name: id[0].toUpperCase() + id.slice(1) }));

const TELL = [
  "What you are signing",
  "How many people are signing",
  "Where you are, or that you want to sign online",
  "How soon you need it",
];

const Chevron = () => <svg className="ct-go" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />

      <section className="ct-hero">
        <div className="wrap ct-hero-grid">
          <div>
            <p className="kicker">Contact</p>
            <h1>Talk to a notary today</h1>
            <p className="lead">The fastest way to reach us is a call or text. Tell us what you need signed and we confirm a time within the hour.</p>
            <OpenNow tz={SITE.chatTimeZone} hours={SITE.hoursText} />

            <div className="ct-ways">
              <a className="ct-way ct-way-call" href={SITE.phoneHref}>
                <span className="ct-ico"><Icon name="phone" size={22} /></span>
                <span className="ct-way-t"><b>Call {SITE.phone}</b><small>Fastest. Emergency visits within the hour.</small></span>
                <Chevron />
              </a>
              <a className="ct-way" href={SITE.smsHref}>
                <span className="ct-ico"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /></svg></span>
                <span className="ct-way-t"><b>Text us</b><small>Same number. Good when you cannot talk.</small></span>
                <Chevron />
              </a>
              <div className="ct-way ct-way-book">
                <span className="ct-ico"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg></span>
                <span className="ct-way-t"><b>Book a time online</b><small>Takes about two minutes.</small></span>
                <span className="ct-book-btns">
                  <a className="btn btn-ink" href={SITE.bookMobile}>We come to you</a>
                  <a className="btn btn-line" href={SITE.bookOnline}>Online by video</a>
                </span>
              </div>
            </div>
            <GuaranteeLine />
          </div>

          <aside className="ct-team" aria-label="The Stratton Collective team">
            <p className="ct-team-h">You will reach one of us</p>
            <ul className="ct-faces">
              {TEAM.map((p) => (
                <li key={p.id}>
                  <img src={`/team/${p.id}-sm.jpg`} alt={`${p.name}, ${SITE.name} notary team`} width={96} height={96} loading="eager" />
                  <span>{p.name}</span>
                </li>
              ))}
            </ul>
            <a className="ct-rating" href={SITE.googleReviews} target="_blank" rel="noopener">
              <span className="ct-rating-n">{SITE.rating}</span>
              <span><span className="stars" aria-hidden="true">★★★★★</span><br />{SITE.reviewCount} Google reviews</span>
            </a>
          </aside>
        </div>
      </section>

      <section className="band ct-band">
        <div className="wrap ct-msg-grid">
          <div>
            <h2>Send us a message</h2>
            <p className="muted">Not in a hurry? Write to us here and we answer by email.</p>
            <ContactForm phone={SITE.phone} phoneHref={SITE.phoneHref} />
          </div>
          <div className="ct-side">
            <div className="ct-box">
              <p className="ct-box-h">What to tell us</p>
              <ul className="ct-check">
                {TELL.map((t) => (
                  <li key={t}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}</li>
                ))}
              </ul>
            </div>
            <div className="ct-box">
              <p className="ct-box-h">How fast we answer</p>
              <dl className="ct-times">
                <div><dt>Call or text</dt><dd>7 days, 6am to 10pm</dd></div>
                <div><dt>Emergency visit</dt><dd>Within the hour, within 20 miles of {SITE.city}</dd></div>
                <div><dt>Email or message</dt><dd>Within 24 hours</dd></div>
              </dl>
              <p className="ct-mail">Prefer email? <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            </div>
          </div>
        </div>
      </section>

      <Reviews count={6} />
      <AreaLinks />
    </>
  );
}
