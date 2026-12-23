import Link from "next/link";
import { SITE } from "@/lib/site";

// Plain-language explainer for people who have never used a mobile notary (Nicolette, Dec 23, 2026).
// Sits right under the home hero and near the top of /mobile-notary. The hero links to it with #how-it-works.
const STEPS = [
  ["Book a time", "Book online, call or text. Tell us what you're signing and where to meet you. You see the price before you confirm."],
  ["Get two things ready", "Your photo ID and your papers. No printer? Send them to us and we'll print up to 20 pages free. Please don't sign yet."],
  ["We come to you", "Your home, work, a coffee shop or a hospital room. We bring the stamp and a pen, plus witnesses if you ask for them."],
  ["Sign, and you're done", "We check your ID, you sign, and we stamp it. The finished papers are yours to keep. Most visits take 30 minutes to an hour, depending on how many documents you have."],
];

export function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <div className="wrap how-in">
        <div className="how-intro">
          <h2>New to this? Here's how a visit works.</h2>
          <p>Some papers don't count until a notary checks your ID and watches you sign. A mobile notary is one who drives to you, so you don't have to go looking for one.</p>
          <div className="how-team">
            <span className="how-faces">{SITE.chatTeam.slice(0, 5).map((n) => <img key={n} src={`/team/${n}-sm.jpg`} alt="" width={52} height={52} loading="lazy" />)}</span>
            <span>One of our notaries will be at your door.</span>
          </div>
        </div>
        <div>
          <ol className="how-steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="how-n" aria-hidden>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
            ))}
          </ol>
          <div className="cta-row how-cta">
            <a className="btn btn-call" href={SITE.bookMobile}>Book a mobile notary</a>
            <Link className="btn btn-line" href="/online-notary">Rather sign online?</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
