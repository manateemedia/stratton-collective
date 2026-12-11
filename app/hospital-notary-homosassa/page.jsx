import { Hero, Split, Pricing, Reviews, Faq, CtaBand, Breadcrumbs, FacilityList, PlaceTiles } from "@/components/ui";
import { HOSPITALS, ONE_HOUR_FINE_PRINT } from "@/lib/places";
import { SITE } from "@/lib/site";
import { IMG } from "@/lib/images";

export const metadata = {
  title: "Hospital Notary Homosassa FL | Bedside Notary at TGH Crystal River and Citrus Hospital",
  description: "Bedside notary within 1 hour at TGH Crystal River and HCA Florida Citrus Hospital. Same day at HCA Florida Oak Hill, TGH Brooksville and TGH Spring Hill. Witnesses brought along.",
  alternates: { canonical: "/hospital-notary-homosassa" },
};

const faqs = [
  ["How fast can a notary come to the hospital?", "Within 1 hour at TGH Crystal River and HCA Florida Citrus Hospital, for requests between 6am and 10pm. Same day at HCA Florida Oak Hill, TGH Brooksville and TGH Spring Hill most days."],
  ["What if the patient cannot sign their name?", "Florida allows a signature by mark in some cases, and for some documents another person may sign at the patient's direction. Call us and we will explain what works for your document."],
  ["Can you notarize if the patient is sedated or confused?", "No. A notary must be satisfied the signer understands what they are signing. If they are not alert, we will come back when they are."],
  ["Do you bring witnesses?", "Yes. Florida wills, powers of attorney and healthcare surrogate forms need two witnesses, and hospital staff usually are not allowed to sign. We bring our own for $30 each."],
  ["What if the patient's ID is in hospital property or lost?", "Ask the nurse to retrieve it from property. If it is lost, Florida allows identification by a credible witness in some cases. Tell us when you book."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: "Hospitals", path: "/hospital-notary-homosassa" }]} />
      <Hero kicker="Hospital notary" title="Bedside notary at Homosassa hospitals" lead="When someone you love cannot leave their bed, we come to them. Within 1 hour at TGH Crystal River and HCA Florida Citrus Hospital, with witnesses when you need them." image={IMG.hospitalBed} />
      <section className="band tone-mist">
        <div className="wrap">
          <h2>At the bedside within 1 hour</h2>
          <p className="section-lead">These hospitals are a short drive from our Homosassa base. Call or text and we can be in the patient's room within 1 hour.</p>
          <FacilityList items={HOSPITALS.filter((h) => h.withinHour)} />
          <p className="small muted">{ONE_HOUR_FINE_PRINT}</p>
          <a className="btn btn-call" href={SITE.phoneHref}>Call or text {SITE.phone}</a>
        </div>
      </section>
      <Reviews count={3} />
      <section className="band">
        <div className="wrap">
          <h2>All hospitals we visit</h2>
          <p className="muted section-lead">Pick a hospital for parking and check-in tips and what families usually need signed there.</p>
          <FacilityList items={HOSPITALS} />
          <p className="disclaimer">We are an independent mobile notary and are not affiliated with these hospitals.</p>
        </div>
      </section>
      <Split image={IMG.holdingHands} title="Documents families sign in the hospital" tone="tone-mist">
        <ul>
          <li>Durable power of attorney</li>
          <li>Healthcare surrogate designation and living will</li>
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
