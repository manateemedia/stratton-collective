import Link from "next/link";
import { Hero, Split, Steps, Faq, Breadcrumbs, JsonLd, Photo } from "@/components/ui";
import AccountForm from "@/components/AccountForm";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { INDUSTRIES, PRICING, STATE, GENERIC, TRIAL, industry, pdfFor, planName } from "@/lib/enterprise";

// The free trial band. Says why it is free: so they can see how well it works.
export function FreeTrial({ org = "business", people = "people", href }) {
  return (
    <section className="trial" id="free-trial">
      <div className="wrap">
        <p className="kicker">Try us first</p>
        <h2>{TRIAL.headline}.</h2>
        <p>{TRIAL.why(org)} Send us three real signings. Watch how we take care of your {people}, how fast the documents come back and how little your team has to do. Then decide.</p>
        <p className="small">{TRIAL.fine}</p>
        {href && <Link className="btn btn-paper" href={href}>Start with 3 free signings</Link>}
      </div>
    </section>
  );
}

// What happens after the form: a setup call they book themselves, next day at the earliest.
export function SetupCallCta({ org, applyHref, label }) {
  return (
    <>
      <p>Create your {org} account in about 3 minutes, then {SITE.bookSetup ? "book" : "call or text us to book"} your 15 minute setup call for as soon as tomorrow. Need to start today? Call or text and we will fit you in.</p>
      <div className="cta-row">
        <Link className="btn btn-ink" href={applyHref}>{label || `Create your ${org} account`}</Link>
        {SITE.bookSetup
          ? <a className="btn btn-line" href={SITE.bookSetup}>Book your setup call</a>
          : <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>}
      </div>
    </>
  );
}

// Shared pieces for the enterprise pages (one config per industry in lib/enterprise.js).

export function industryMetadata(slug) {
  const i = industry(slug);
  return { title: i.metaTitle, description: i.metaDesc, alternates: { canonical: `https://strattoncollective.org/${i.slug}` } };
}

const tc = (t) => t.replace(/\b\w/g, (c) => c.toUpperCase());

export function applyMetadata(slug) {
  const i = industry(slug);
  return {
    title: `Create a ${tc(i.org)} Account | Online Notary for ${tc(i.nav)}`,
    description: `Create your ${i.label}'s account for online and mobile notarizations. Tell us about your ${i.org}, the documents you send and your expected volume. Your first 3 signings are free, and your setup call can be as soon as tomorrow.`,
    alternates: { canonical: `/${i.slug}/apply` },
    robots: { index: false, follow: true },
  };
}

export function EnterprisePricing({ slug, tone = "", hub = false }) {
  const i = hub ? GENERIC : industry(slug);
  return (
    <section className={`band ${tone}`} id="pricing">
      <div className="wrap">
        <h2>{hub ? "One simple price list" : `Simple ${i.org} pricing`}</h2>
        <p><b>{TRIAL.headline}.</b> Pricing starts with your fourth.</p>
        <p className="muted narrow-p">Same pricing for every business account. Each online session covers {PRICING.covers}, with ID check, recording and digital seal included.</p>
        <div className="ent-price">
          <div className="ent-rate">
            <p className="ent-kicker">High volume discount</p>
            <p className="ent-rate-name">{i.rateName}</p>
            <p className="ent-rate-num">{PRICING.rate}<span>per online session (regularly {PRICING.session})</span></p>
            <ul>
              <li>For {i.orgs} booking {PRICING.rateMin}</li>
              <li>One flat rate for every repeat session</li>
              <li>One monthly invoice for the {i.org}</li>
              <li>Booking 7 days a week, 6am to 10pm</li>
            </ul>
          </div>
          <div className="ent-plans">
            {PRICING.plans.map((p) => (
              <div key={p.key} className={`ent-plan${p.featured ? " is-featured" : ""}`}>
                <p className="ent-kicker">{planName(i, p.key)}{p.featured ? " · most popular" : ""}</p>
                <p className="ent-plan-price">{p.price}<span>/month</span></p>
                <p><b>{p.sessions} sessions</b> · {p.pace}</p>
                <p className="small">{p.each} per session · extra sessions {p.extra}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="small muted">Add-ons: {PRICING.addons.map(([n, v]) => `${n.toLowerCase()} ${v}`).join(", ")}. Mobile visits at our standard mobile rates. Unused plan sessions roll over one month.</p>
        <div className="cta-row">
          <a className="btn btn-line" href={pdfFor(i)} download>{hub ? "Download the pricing menu (PDF)" : `Download the ${i.nav.toLowerCase()} pricing menu (PDF)`}</a>
          {hub
            ? <a className="btn btn-ink" href="#industries">Find your industry and create an account</a>
            : <Link className="btn btn-ink" href={`/${i.slug}/apply`}>Create your {i.org} account</Link>}
        </div>
      </div>
    </section>
  );
}

export function IndustryPage({ slug }) {
  const i = industry(slug);
  return (
    <>
      <Breadcrumbs items={[{ name: "Enterprise", path: "/enterprise" }, { name: i.nav, path: `/${i.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `Notary services for ${i.nav.toLowerCase()}`, serviceType: "Remote online notarization and mobile notary", provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "Country", name: "United States" }, audience: { "@type": "BusinessAudience", name: i.nav } }} />
      <Hero kicker={i.kicker} title={i.title} lead={i.lead} image={IMG[i.image]} showBook={false}>
        <div className="cta-row" style={{ marginTop: 8 }}>
          <Link className="btn btn-ink" href={`/${i.slug}/apply`}>Start with 3 free signings</Link>
          <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
        </div>
      </Hero>

      <FreeTrial org={i.org} people={i.people} href={`/${i.slug}/apply`} />

      <section className="band">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps items={i.steps} />
        </div>
      </section>

      <Split image={IMG.laptopCall} title={`Easy for your ${i.people}`} tone="tone-mist">
        <ul>{i.forPeople.map((x) => <li key={x}>{x}</li>)}</ul>
      </Split>

      <Split image={IMG.businessDoc} title={`Easy for your ${i.org}`} flip>
        <ul>{i.forOrg.map((x) => <li key={x}>{x}</li>)}</ul>
      </Split>

      <section className="band tone-mist">
        <div className="wrap">
          <h2>Documents we notarize for {i.nav.toLowerCase()}</h2>
          <ul className="ent-docs">{i.docsShown.map((d) => <li key={d}>{d}</li>)}</ul>
          <p className="small muted">Something else? Tell us what you send and we will confirm.</p>
        </div>
      </section>

      <EnterprisePricing slug={slug} />

      <Faq items={[...i.faqs, ["Why are the first 3 signings free?", `${TRIAL.why(i.org)} You send three real signings, see how we handle your ${i.people} and how fast everything comes back, and then decide. ${TRIAL.fine}`], ["How do we get started?", `Create your ${i.org} account in about 3 minutes, then book a 15 minute setup call for as soon as tomorrow. If you need to start the same day, call or text ${SITE.phone} and we will fit you in.`]]} title={`Questions ${i.nav.toLowerCase()} ask`} />

      <section className="band tone-mist">
        <div className="wrap narrow">
          <h2>Ready to send your first {i.people === "signers" ? "signer" : i.people.slice(0, -1)}?</h2>
          <p><b>{TRIAL.headline}.</b> {TRIAL.why(i.org)}</p>
          <SetupCallCta org={i.org} applyHref={`/${i.slug}/apply`} />
          <p className="disclaimer">A notary who is not an attorney cannot give legal advice or prepare legal documents. You prepare the documents; we notarize them. {STATE} commissioned notary, bonded and insured.</p>
        </div>
      </section>
    </>
  );
}

export function ApplyPage({ slug }) {
  const i = industry(slug);
  return (
    <>
      <Breadcrumbs items={[{ name: i.nav, path: `/${i.slug}` }, { name: `Create a ${i.org} account`, path: `/${i.slug}/apply` }]} />
      <section className="band">
        <div className="wrap fa-wrap">
          <div className="fa-intro">
            <p className="kicker">For {i.nav.toLowerCase()}</p>
            <h1>Create your {i.org} account</h1>
            <p className="lead">Tell us about your {i.org} and the documents you send. It takes about 3 minutes. Next you pick a time for a 15 minute setup call, as soon as tomorrow, and your first 3 signings are free.</p>
          </div>
          <AccountForm slug={slug} bookSetup={SITE.bookSetup} phone={SITE.phone} phoneHref={SITE.phoneHref} email={SITE.email} siteName={SITE.name} />
        </div>
      </section>
    </>
  );
}

export function EnterpriseHub() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Enterprise", path: "/enterprise" }]} />
      <Hero
        kicker="Enterprise accounts"
        title="Your documents notarized. Your people taken care of."
        lead="Upload documents and your signers' contact info. We reach out, handle every question and reminder, and they sign online any time from 6am to 10pm with no appointment, or we come to them. Completed documents come back to your portal and your inbox."
        image={IMG.officeMeeting}
        showBook={false}
      >
        <div className="cta-row" style={{ marginTop: 8 }}>
          <a className="btn btn-ink" href="#industries">Find your industry</a>
          <a className="btn btn-line" href={SITE.phoneHref}>Call {SITE.phone}</a>
        </div>
      </Hero>
      <FreeTrial href="#industries" />
      <section className="band" id="industries">
        <div className="wrap">
          <h2>Who we work with</h2>
          <p className="muted section-lead">Any business that needs documents signed and notarized. Pick yours to see how it works and what it costs.</p>
          <div className="ent-cards">
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/${i.slug}`} className="ent-card">
                <span className="ent-card-photo"><Photo image={IMG[i.image]} ratio={0.56} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" /></span>
                <span className="ent-card-name">{i.nav}</span>
                <span className="ent-card-blurb">{i.blurb}</span>
                <span className="ent-card-go">See how it works →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="band tone-mist">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps items={[
            ["You upload", "Add the documents and each signer's name, phone and email to your portal."],
            ["We reach out", "We text and email each signer, tell them what to have ready, answer questions and send reminders."],
            ["They sign", "Online any time from 6am to 10pm, 7 days a week, no appointment. Or we come to them."],
            ["You get everything back", "Completed documents go back to your portal and are emailed to you."],
          ]} />
        </div>
      </section>
      <Split image={IMG.laptopCall} title="Your people sign from anywhere" tone="">
        <p>Clients, borrowers, owners, patients and employees join a secure video call from a phone or laptop any time from 6am to 10pm, 7 days a week. No appointment, no trip across town.</p>
      </Split>
      <Split image={IMG.twoWomenSigning} title="Or we come to them" flip tone="tone-mist">
        <p>Need paper originals, witnesses or a bedside signing? A mobile notary meets your signer at home, at the office, on a job site or in a hospital room.</p>
      </Split>
      <EnterprisePricing hub />
    </>
  );
}
