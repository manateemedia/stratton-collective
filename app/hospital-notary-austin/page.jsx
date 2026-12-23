import { Hero, Split, Pricing, Reviews, Faq, CtaBand, Breadcrumbs, FacilityList, PlaceTiles } from "@/components/ui";
import { HOSPITALS, ONE_HOUR_FINE_PRINT } from "@/lib/places";
import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";

export const metadata = {
  title: "Hospital Notary Austin TX | Bedside Notary at Dell Seton, St. David's, Seton",
  description: "Bedside notary within 1 hour at Dell Seton, St. David's, Ascension Seton, Dell Children's and Heart Hospital of Austin. Same day at Round Rock and Kyle hospitals.",
  alternates: { canonical: "/hospital-notary-austin" },
};

const faqs = [
  ["How fast can a notary come to the hospital?", "Within 1 hour at Dell Seton, St. David's Medical Center, St. David's South Austin, Ascension Seton Austin, Dell Children's and Heart Hospital of Austin, for requests between 6am and 10pm. Same day at most other hospitals. Kyle and outlying hospitals are scheduled ahead."],
  ["What if the patient cannot sign their name?", "Texas allows a signature by mark in some cases, and for some documents another person may sign at the patient's direction. Call us and we will explain what works for your document."],
  ["Can you notarize if the patient is sedated or confused?", "No. A notary must be satisfied the signer understands what they are signing. If they are not alert, we will come back when they are."],
  ["Do you bring witnesses?", "Yes, when a document needs them, such as a will. Medical powers of attorney can be signed before a notary instead of two witnesses. Witnesses are $40 each."],
  ["What if the patient's ID is in hospital property or lost?", "Ask the nurse to retrieve it from property. If it is lost, Texas allows identification by a credible witness in some cases. Tell us when you book."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: "Hospitals", path: "/hospital-notary-austin" }]} />
      <Hero kicker="Hospital notary" title="Bedside notary at Austin hospitals" lead="When someone you love cannot leave their bed, we come to them. Within 1 hour at central Austin hospitals, with witnesses when you need them." image={IMG.hospitalBed} />
      <section className="band tone-mist">
        <div className="wrap">
          <h2>At the bedside within 1 hour</h2>
          <p className="section-lead">These central Austin hospitals are minutes from us. Call or text and we can be in the patient's room within 1 hour.</p>
          <FacilityList items={HOSPITALS.filter((h) => h.withinHour)} />
          <p className="small muted">{ONE_HOUR_FINE_PRINT}</p>
          <a className="btn btn-call" href={SITE.phoneHref}>Call or text {SITE.phone}</a>
        </div>
      </section>
      <Reviews count={3} />
      <section className="band">
        <div className="wrap">
          <h2>All hospitals we visit in Austin and Central Texas</h2>
          <p className="muted section-lead">Pick a hospital for parking and check-in tips and what families usually need signed there.</p>
          <FacilityList items={HOSPITALS} />
          <p className="disclaimer">We are an independent mobile notary and are not affiliated with these hospitals.</p>
        </div>
      </section>
      <Split image={IMG.holdingHands} title="Documents families sign in the hospital" tone="tone-mist">
        <ul>
          <li>Durable power of attorney</li>
          <li>Medical power of attorney and directive to physicians</li>
          <li>HIPAA authorization</li>
          <li>Will and self-proving affidavit</li>
          <li>Vehicle, property and bank paperwork</li>
          <li>Guardianship and caregiver forms</li>
        </ul>
      </Split>
      <Pricing title="Hospital notary pricing" />
      <Faq items={faqs} />
      <PlaceTiles title="Other places we go" />
      <CtaBand title="Need a notary at the hospital now?" sub="Call or text for the fastest answer. We will tell you exactly when we can be there." />
    </>
  );
}
