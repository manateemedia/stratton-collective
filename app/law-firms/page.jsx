import Link from "next/link";
import { Hero, Split, Steps, Faq, Breadcrumbs, JsonLd } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

// Landing page for law firms and attorneys. Same file on both sites; SITE.region picks FL or TX wording.
const TX = SITE.region === "TX";
const STATE = TX ? "Florida" : "Florida";
const KEEP_YEARS = TX ? "five" : "ten";
const SETUP_HREF = `mailto:${SITE.email}?subject=${encodeURIComponent("Set up our firm for online notarizations")}&body=${encodeURIComponent("Firm name:\nContact name:\nPhone:\nAbout how many client signings a month:\n")}`;

export const metadata = {
  title: "Online Notary for Law Firms and Attorneys | We Handle Your Clients",
  description: `Upload documents and client contact info. We reach out to your clients, they join online any time 6am to 10pm with no appointment, and completed documents come back to your portal and inbox. ${STATE} commissioned notaries.`,
  alternates: { canonical: "/law-firms" },
};

const faqs = [
  ["Do our clients need an appointment?", "No. Once we send your client their link, they can join an online session any time from 6am to 10pm, 7 days a week. A notary is available the whole time."],
  ["Who talks to our clients?", "We do. We reach out by text and email, explain what to have ready, answer their questions, and send reminders until the documents are signed. Your staff does not have to chase anyone."],
  ["How do we get the finished documents?", "We upload the completed, notarized documents back to your firm's portal, and we email copies to you. Everything for each client is in one place."],
  ["Can clients sign from another state or country?", `Usually yes. The notary is commissioned in ${STATE}, and your client can join from almost anywhere. Check that the court or office receiving the document accepts electronic notarization.`],
  ["What documents can be notarized online?", "Most of what firms send: powers of attorney, affidavits, settlement and release documents, real estate documents, estate planning documents and more. Some documents have extra rules, so tell us what you are sending and we will confirm."],
  ["Can you provide witnesses?", "Yes. Online witnesses are available when a document needs them."],
  ["Is it secure?", `Sessions run on a secure online notarization platform with identity verification. Each session is recorded and the recording is kept for at least ${KEEP_YEARS} years, as ${STATE} law requires.`],
  ["What does it cost?", "Firms get a flat per-session rate or a monthly plan with one invoice a month."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Law firms", path: "/law-firms" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Online notarization for law firms", serviceType: "Remote online notarization", provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Country", name: "United States" }, audience: { "@type": "BusinessAudience", name: "Law firms and attorneys" } }} />
      <Hero
        kicker="For law firms and attorneys"
        title="Send us the documents. We take care of your clients."
        lead="Upload documents and your client's contact information. We reach out, handle every question and reminder, and your client joins online any time from 6am to 10pm with no appointment. Completed documents come back to your portal and your inbox."
        image={IMG.officeMeeting}
        showBook={false}
      >
        <div className="cta-row" style={{ marginTop: 8 }}>
          <Link className="btn btn-ink" href="/law-firms/apply">Create your firm account</Link>
          <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
        </div>
      </Hero>

      <section className="band">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps items={[
            ["You upload", "Add the documents and your client's name, phone and email to your firm's portal. That's all your team does."],
            ["We reach out", "We contact your client by text and email, tell them what to have ready, and answer their questions. We handle every follow up and reminder."],
            ["Your client joins online", "Any time from 6am to 10pm, 7 days a week. No appointment needed. A notary is ready when they are."],
            ["You get everything back", "Completed, notarized documents are uploaded back to your portal and emailed to you, all in one place."],
          ]} />
        </div>
      </section>

      <Split image={IMG.laptopCall} title="Easy for your clients" tone="tone-mist">
        <ul>
          <li>No appointments to schedule or reschedule</li>
          <li>Join from a phone or computer, from home or work</li>
          <li>Open 6am to 10pm, 7 days a week, including weekends</li>
          <li>A real person who answers their questions, not a help desk</li>
          <li>Most sessions take under 15 minutes</li>
        </ul>
      </Split>

      <Split image={IMG.businessDoc} title="Easy for your firm" flip>
        <ul>
          <li>No more chasing clients for signatures</li>
          <li>Every completed document in one place, plus email copies</li>
          <li>Status updates, so you know when each client has signed</li>
          <li>{STATE} commissioned notaries, bonded and insured</li>
          <li>Simple pricing with one invoice a month</li>
        </ul>
        <Link className="btn btn-line" href="/business-rates">See firm rates</Link>
      </Split>

      <Faq items={faqs} title="Questions firms ask" />

      <section className="band tone-mist">
        <div className="wrap narrow">
          <h2>Ready to send your first client?</h2>
          <p>Create your firm account in about 3 minutes. We review every account and contact you within 72 hours.</p>
          <div className="cta-row">
            <Link className="btn btn-ink" href="/law-firms/apply">Create your firm account</Link>
            <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
          </div>
          <p className="disclaimer">A notary who is not an attorney cannot give legal advice or prepare legal documents. Your firm prepares the documents; we notarize them.</p>
        </div>
      </section>
    </>
  );
}
