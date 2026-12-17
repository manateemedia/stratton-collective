import Link from "next/link";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { SITE } from "@/lib/site";
import "./locations.css";

export const metadata = {
  title: { absolute: "Locations | Stratton Collective Mobile and Online Notary" },
  description: "Stratton Collective offices in Gainesville and Homosassa, Florida, and Austin, Texas. Mobile notaries in every Florida county and online notarization anywhere.",
  alternates: { canonical: "/locations" },
};

// One company, local offices (Nicolette, Dec 16, 2026). Add a card here when a new city opens.
const LOCATIONS = [
  {
    name: "Stratton Collective",
    city: "Gainesville, Florida",
    tag: "Founding office",
    covers: "Gainesville, Alachua County and North Central Florida, plus mobile visits in every Florida county",
    site: "https://strattoncollective.org",
    siteLabel: "strattoncollective.org",
    phone: SITE.phone,
    phoneHref: SITE.phoneHref,
    more: [["Florida service area", "/florida-mobile-notary"], ["Gainesville towns", "/service-areas"]],
    tone: "ink",
  },
  {
    name: "The Homosassa Notary",
    city: "Homosassa, Florida",
    tag: "Nature Coast office",
    covers: "Homosassa, Crystal River, Inverness and all of Citrus and Hernando counties",
    site: "https://thehomosassanotary.com",
    siteLabel: "thehomosassanotary.com",
    phone: SITE.phone,
    phoneHref: SITE.phoneHref,
    more: [["Citrus County page", "/citrus-county-florida"], ["Hernando County page", "/hernando-county-florida"]],
    tone: "spring",
  },
  {
    name: "The ATX Notary",
    city: "Austin, Texas",
    tag: "Texas office",
    covers: "Austin, Round Rock, Cedar Park, Georgetown, Pflugerville, Kyle, Buda and the rest of Travis, Williamson and Hays counties",
    site: "https://theatxnotary.com",
    siteLabel: "theatxnotary.com",
    phone: SITE.phone,
    phoneHref: SITE.phoneHref,
    more: [],
    tone: "sunset",
  },
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Locations", path: "/locations" }]} />
      <section className="lc-hero">
        <div className="wrap">
          <p className="kicker">Locations</p>
          <h1>One company, local notaries</h1>
          <p className="lead">Stratton Collective was founded in Gainesville. Today we have offices in Gainesville and Homosassa, Florida, and Austin, Texas, with mobile notaries in every Florida county and online notarization by video anywhere.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap lc-grid">
          {LOCATIONS.map((l) => (
            <article className={`lc-card lc-${l.tone}`} key={l.name}>
              <div className="lc-top">
                <p className="lc-tag">{l.tag}</p>
                <h2>{l.name}</h2>
                <p className="lc-city">{l.city}</p>
              </div>
              <div className="lc-body">
                <p><strong>Covers:</strong> {l.covers}.</p>
                <p><strong>Hours:</strong> 7 days, 6am to 10pm. Online notary anywhere.</p>
                <p><strong>Call or text:</strong> <a href={l.phoneHref}>{l.phone}</a></p>
                <div className="lc-links">
                  <a className="btn btn-ink" href={l.site}>Visit {l.siteLabel}</a>
                  {l.more.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="band tone-mist">
        <div className="wrap">
          <h2>The same standard at every location</h2>
          <p className="muted section-lead">Same prices, same hours, same Done Right Guarantee and the same checklist at every signing, whichever office you book with. Meet the people behind it on our <Link href="/team">team page</Link>.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
