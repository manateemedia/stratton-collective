import { Steps, Split, Faq } from "@/components/ui";
import PartnerApply from "@/components/PartnerApply";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import "./partner.css";

// One-firm offer page for cold email to online law firms. Not in the sitemap and noindex:
// it is time limited. Edit the three constants below, then take the page down once a firm is chosen.
const ENDS = "next week"; // e.g. "December 11" once confirmed
const HEADSHOT = null; // e.g. "/nicolette-headshot.jpg" (put the file in /public)
const SPOT_OPEN = true; // set false once a firm signs

export const metadata = {
  title: "One Law Firm Partnership | Online Notary Operations | Stratton Collective",
  description: "I spent three years running online notarizations for an online divorce law firm, and their sales grew 52%. I'm taking on one more law firm.",
  alternates: { canonical: "/law-firm-partner" },
  robots: { index: false, follow: false },
};

const faqs = [
  ["Why only one firm?", "I set up and run the system myself. Doing it well takes real time with your team and your clients, so I take one firm at a time."],
  ["What kind of firm is the best fit?", "Firms that work mostly online and send a steady stream of documents that need notarizing: family law, estate planning, immigration, real estate and similar practices. Firms serving clients in many states are a great fit."],
  ["Do you give legal advice to our clients?", "No. I handle the signing and notarization side only. Your attorneys stay in charge of the legal work."],
  ["What happens after I apply?", `I read every application myself and reach out to the firms that fit for a short call. ${SPOT_OPEN ? "Once I choose a firm, this offer closes." : ""}`],
];

export default function Page() {
  return (
    <>
      <section className="hero pp-hero">
        <div className="wrap pp-hero-grid">
          <div>
            <p className="kicker">For law firms that work online</p>
            <h1>I helped an online divorce firm grow sales 52%. Now I'm choosing one more law firm.</h1>
            <p className="lead">
              For three years I ran online notarizations for an online divorce law firm. I rebuilt how their clients got documents signed and notarized, and their sales went up 52%.
              That contract ends {ENDS}. I'm taking on one law firm to do it again.
            </p>
            <div className="cta-row" style={{ marginTop: 8 }}>
              {SPOT_OPEN
                ? <a className="btn btn-ink" href="#apply">Apply for the spot</a>
                : <span className="pp-closed">This spot has been filled</span>}
              <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
            </div>
          </div>
          <figure className="pp-portrait">
            {HEADSHOT
              ? <img src={HEADSHOT} alt="Nicolette Stratton" width={600} height={750} />
              : <div className="pp-portrait-ph" aria-hidden>Headshot</div>}
            <figcaption><b>Nicolette Stratton</b><span>Founder, {SITE.name}</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="pp-stats">
        <div className="wrap pp-stats-row">
          <div><b>3 years</b><span>running one firm's online notary operations</span></div>
          <div><b>52%</b><span>growth in the firm's sales</span></div>
          <div><b>1 firm</b><span>is all I'm taking on next</span></div>
        </div>
      </section>

      <Split image={IMG.laptopCall} title="Why notarizing faster sells more" tone="tone-mist">
        <p>In an online practice, a case stalls the moment a client has to find a notary. Papers sit unsigned, staff chase clients, and some clients give up.</p>
        <p>When signing is easy, more clients finish, cases move faster, and your team spends its time on new business instead of reminders. That is where the growth came from.</p>
      </Split>

      <section className="band">
        <div className="wrap">
          <h2>What I'll set up for your firm</h2>
          <Steps items={[
            ["Look at your process", "I map how documents get from your team to your clients and back today, and find where cases stall."],
            ["Build the signing flow", "Clients get a clear link and instructions, and sign online with a notary 8am to 8pm, 7 days, no appointment."],
            ["Run it with you", "I handle client outreach, questions and reminders, so your staff stops chasing signatures."],
            ["Track the results", "You see every client's status and get completed documents back in one place, plus regular numbers on what's moving."],
          ]} />
        </div>
      </section>

      <Faq items={faqs} title="Questions" />

      {SPOT_OPEN && (
        <section className="band tone-mist" id="apply">
          <div className="wrap">
            <PartnerApply phone={SITE.phone} />
          </div>
        </section>
      )}
    </>
  );
}
