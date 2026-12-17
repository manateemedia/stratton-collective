import Link from "next/link";
import { Hero, Faq, CtaBand, Breadcrumbs } from "@/components/ui";
import { FreeTrial } from "@/components/Enterprise";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

// Business and law firm pricing. Change the numbers here and the page updates.
const SESSION = { price: "$50", covers: "1 signer, up to 2 stamps" };
const ONLINE_ADDONS = [
  ["Each additional stamp", "$10"],
  ["Each additional signer", "$10"],
  ["Online witness", "$20 each"],
];
const FIRM_RATE = { price: "$35", minimum: "10 or more sessions a week" };
const PLANS = [
  { name: "Essential", price: "$750", sessions: 20, pace: "About 5 a week", each: "$37.50", extra: "$40" },
  { name: "Firm", price: "$1,450", sessions: 45, pace: "About 10 a week", each: "$32.22", extra: "$35", featured: true },
  { name: "High Volume", price: "$2,700", sessions: 90, pace: "About 20 a week", each: "$30", extra: "$32" },
];
const PLAN_INCLUDES = [
  `Each session covers ${SESSION.covers}`,
  "ID check, recording and digital seal",
  "Priority booking, 7 days a week, 6am to 10pm",
  "One monthly invoice for the firm",
  "Unused sessions roll over one month",
];

export const metadata = {
  title: "Notary Rates for Law Firms and Businesses",
  description: `Online notary rates for law firms and businesses: ${FIRM_RATE.price} per session at ${FIRM_RATE.minimum}, or monthly plans from ${PLANS[0].price}. One monthly invoice. ${SITE.name}, ${SITE.city}.`,
  alternates: { canonical: "/business-rates" },
};

const accent = { color: "var(--seal)" };

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Pricing", path: "/pricing" }, { name: "Law firm and business rates", path: "/business-rates" }]} />
      <Hero
        kicker="Law firms and businesses"
        title="Rates for repeat online notary sessions"
        lead={`Send us your clients and we handle the online signing. A flat firm rate or a monthly plan, with one invoice each month.`}
        image={IMG.laptopCall}
        primary="online"
        showBook={false}
      >
        <p style={{ marginTop: 8 }}><a className="btn btn-ink" href="/the-homosassa-notary-pricing-menu.pdf" download>Download the pricing menu (PDF)</a> <Link className="btn btn-line" href="/law-firms">How it works for firms</Link></p>
      </Hero>
      <FreeTrial org="firm or business" people="clients" href="/enterprise#industries" />

      <section className="band">
        <div className="wrap price-wrap">
          <div>
            <h2>Standard online session</h2>
            <p className="muted">Your client signs from anywhere by secure video. ID check, recording and digital seal are included.</p>
          </div>
          <div className="fee-sheet">
            <p className="fee-title">Online notary</p>
            <table>
              <tbody>
                <tr>
                  <th scope="row">Online session<span>{SESSION.covers}</span></th>
                  <td>Starting at {SESSION.price}</td>
                </tr>
                {ONLINE_ADDONS.map(([name, price]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band tone-ink">
        <div className="wrap price-wrap">
          <div>
            <p className="kicker" style={{ color: "#f3c6bd" }}>High volume discount</p>
            <h2>Flat firm rate</h2>
            <p>For law firms and businesses booking {FIRM_RATE.minimum}.</p>
          </div>
          <div className="fee-sheet" style={{ color: "var(--text)" }}>
            <p className="fee-title">Law firm and business rate</p>
            <p style={{ margin: "14px 0 6px" }}>
              <span className="big-num" style={accent}>{FIRM_RATE.price}</span>{" "}
              <span className="muted">per online session (regularly {SESSION.price})</span>
            </p>
            <ul>
              <li>One flat rate for every repeat session</li>
              <li>Same {SESSION.covers} session; add-ons as listed above</li>
              <li>One monthly invoice for the firm</li>
              <li>Booking 7 days a week, 6am to 10pm</li>
            </ul>
            <a className="btn btn-ink" href={`mailto:${SITE.email}?subject=Firm%20account`}>Set up a firm account</a>
          </div>
        </div>
      </section>

      <section className="band tone-mist">
        <div className="wrap">
          <h2>Monthly plans</h2>
          <p className="section-lead">One set price each month, a bank of online sessions, and a lower cost per session than booking one at a time.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginTop: 28 }}>
            {PLANS.map((p) => (
              <div
                key={p.name}
                className="fee-sheet"
                style={p.featured ? { borderColor: "var(--seal)", borderWidth: 2, borderStyle: "solid" } : undefined}
              >
                <p className="fee-title">{p.name}{p.featured && <span style={{ ...accent, fontSize: ".85rem", fontFamily: "var(--sans)", fontWeight: 700 }}> · Most popular</span>}</p>
                <p style={{ margin: "14px 0 0" }}><span className="big-num" style={p.featured ? accent : undefined}>{p.price}</span></p>
                <p className="muted" style={{ marginTop: 4 }}>per month</p>
                <table>
                  <tbody>
                    <tr><th scope="row">Sessions<span>{p.pace}</span></th><td>{p.sessions}</td></tr>
                    <tr><th scope="row">Per session</th><td>{p.each}</td></tr>
                    <tr><th scope="row">Extra sessions</th><td>{p.extra}</td></tr>
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          <div className="price-wrap" style={{ marginTop: 40 }}>
            <div>
              <h3>Every plan includes</h3>
              <ul>
                {PLAN_INCLUDES.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
            <div>
              <h3>How billing works</h3>
              <p>Billed on the 1st of each month. Month to month: cancel or change plans with 30 days notice. Add-ons ($10 per extra stamp, $10 per extra signer, $20 per online witness) are added to the monthly invoice.</p>
              <p>Not ready for a plan? Firms booking {FIRM_RATE.minimum} pay a flat {FIRM_RATE.price} per session instead.</p>
            </div>
          </div>
        </div>
      </section>

      <Faq items={[
        ["Who are these rates for?", "Law firms, title companies, lenders and any business that sends us clients for online notarization on a regular basis."],
        ["How do we get started?", `Call or text ${SITE.phone} or email ${SITE.email}. We set up the firm account, and your team or your clients book sessions as needed.`],
        ["Do you need in-person signings too?", "Yes, we also come to the office, home, hospital or care facility. Mobile rates are on the pricing page."],
        ["Can you give legal advice?", "No. A notary is not an attorney and cannot give legal advice or prepare legal documents."],
      ]} />
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap narrow">
          <p className="muted">See all rates on the <Link href="/pricing">pricing page</Link>, or <a href="/the-homosassa-notary-pricing-menu.pdf" download>download the pricing menu and monthly plans (PDF)</a>.</p>
        </div>
      </section>
      <CtaBand title="Set up your firm account" sub={`Call or text ${SITE.phone}, or email ${SITE.email}. We will get your account set up quickly.`} />
    </>
  );
}
