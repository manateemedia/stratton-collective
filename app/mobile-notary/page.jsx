import Link from "next/link";
import { Photo, Faq, CtaBand, Breadcrumbs, JsonLd } from "@/components/ui";
import { HeroCard, HeroFacts, PriceTiers } from "@/components/Tiers";
import { CityReviews, MainDocs, NearbyCare, careNearTown } from "@/components/Florida";
import { HowItWorks } from "@/components/HowItWorks";
import { Guarantee, GUARANTEE } from "@/components/Offer";
import { TOWNS } from "@/lib/towns";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

// Same layout as the Gainesville page (Nicolette, Dec 23, 2026). Goes after "mobile notary gainesville fl"; the Gainesville Google ad lands here.
export const metadata = {
  title: { absolute: `Mobile Notary Gainesville FL | From $75 | ${SITE.rating} Stars` },
  description: `Mobile notary in Gainesville, FL who comes to your home, office, hospital or jail. From $75, same day available, emergency within the hour. ${SITE.rating} stars from ${SITE.reviewCount} Google reviews. Call (352) 443-6272.`,
  alternates: { canonical: "/mobile-notary" },
};

const faqs = [
  GUARANTEE.faq,
  ["Where will you meet me?", "Anywhere that works for you: your home, office, a coffee shop, a hospital room, an assisted living community or a jail. We serve all of Alachua County and travel farther by appointment."],
  ["Do you bring witnesses?", "Yes. Many Florida documents, like powers of attorney, wills and deeds, need two witnesses. We bring them for $40 each."],
  ["Can you print my documents?", "Yes. Email them before the appointment and we print up to 20 pages free."],
  ["What ID is accepted?", "A current driver license, state ID, passport or military ID. Florida accepts some other forms too. Ask us if you are not sure."],
  ["Do you charge for travel?", "Travel is built into the appointment price, which depends on how soon you need us and how far we drive. You see it before you book."],
];

export default function Page() {
  return (
    <div className="fl-page">
      <Breadcrumbs items={[{ name: "Mobile Notary", path: "/mobile-notary" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", serviceType: "Mobile notary", name: "Mobile notary in Gainesville, FL", provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "City", name: "Gainesville, FL" } }} />
      <section className="fl-hero">
        <Photo image={IMG.twoWomenSigning} ratio={0.6} sizes="100vw" priority className="fl-hero-img" />
        <div className="fl-hero-shade" />
        <div className="wrap fl-hero-inner">
          <HeroCard title="Mobile notary in Gainesville, FL" lead="We come to your home, office or hospital room, from $75. Evenings and weekends too." call />
        </div>
      </section>
      <HeroFacts proof={[`${SITE.rating} on Google`, <a href="#reviews" key="r">{SITE.reviewCount} reviews</a>]} />
      <section className="band" id="pricing">
        <div className="wrap">
          <h2>How soon do you need us?</h2>
          <PriceTiers />
        </div>
      </section>
      <CityReviews name="Gainesville" />
      <HowItWorks />
      <Guarantee tone="tone-mist" />
      <MainDocs c={{ slug: "mobile-notary" }} />
      <NearbyCare c={careNearTown("Gainesville")} />
      <Faq items={faqs} title="Mobile notary questions" />
      <section className="band tone-mist">
        <div className="wrap">
          <h2>Where we go</h2>
          <p className="section-lead">Gainesville, the towns around it, and the rest of Florida.</p>
          <div className="chips">
            {TOWNS.map((t) => <Link className="chip" key={t.slug} href={`/${t.slug}`}>{t.name}</Link>)}
            <Link className="chip chip-strong" href="/florida-mobile-notary">All of Florida</Link>
          </div>
        </div>
      </section>
      <CtaBand title="Need a mobile notary in Gainesville?" />
    </div>
  );
}
