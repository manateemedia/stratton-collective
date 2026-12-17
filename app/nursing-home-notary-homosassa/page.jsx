import { Hero, Split, Pricing, Reviews, Faq, CtaBand, Breadcrumbs, FacilityList, PlaceTiles } from "@/components/ui";
import Link from "next/link";
import { IMG } from "@/lib/images";
import { careByKinds } from "@/lib/carehomes";

export const metadata = {
  title: "Nursing Home and Rehab Notary Homosassa FL",
  description: "Mobile notary at nursing homes, rehab centers and hospice across Citrus and Hernando counties: Cypress Cove, Life Care Center, Diamond Ridge, Arbor Trail, Aviata, Northbrook and more. Witnesses brought for you.",
  alternates: { canonical: "/nursing-home-notary-homosassa" },
};

const faqs = [
  ["Can you notarize for a resident with dementia?", "Only if the resident understands what they are signing at the time we meet. If we have doubts we will not notarize, which protects the family from challenges later. Morning visits often work best."],
  ["Do you coordinate with facility staff?", "Yes. We check in at the front desk, follow visitor rules and work around meals, therapy and medication times."],
  ["Can family members sign from out of town?", "Yes. They can join by video with online notarization while we are with the resident in person, or sign separately."],
  ["Do you bring witnesses?", "Yes, if your document needs them. Facility staff are often not allowed to witness, so we bring our own for $40 each. Florida powers of attorney, wills and healthcare surrogate forms all need two witnesses."],
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Places we go", path: "/places" }, { name: "Nursing homes and rehab", path: "/nursing-home-notary-homosassa" }]} />
      <Hero kicker="Nursing home notary" title="Notary at nursing homes and rehab centers in Homosassa" lead="We come to the resident's room, patiently and on their schedule. Witnesses included on request." image={IMG.seniorCouple} />
      <Reviews count={3} />
      <section className="band">
        <div className="wrap">
          <h2>Nursing homes, rehab centers and hospice we visit</h2>
          <p className="muted section-lead">Pick a facility for directions, check-in tips and what families usually sign there. Don't see yours? We go to every nursing home, rehab center and hospice in Citrus and Hernando counties.</p>
          {[["Skilled nursing and rehab", careByKinds("nursing")], ["Hospice", careByKinds("hospice")]].map(([group, items]) => (
            <div key={group} style={{ marginTop: 32 }}>
              <h3>{group}</h3>
              <FacilityList items={items} />
            </div>
          ))}
          <p>Assisted living or memory care? See <Link href="/assisted-living-notary-homosassa">assisted living notary</Link>.</p>
          <p className="disclaimer">We are an independent mobile notary and are not affiliated with these facilities.</p>
        </div>
      </section>
      <Split image={IMG.holdingHands} title="What residents and families sign" tone="tone-mist">
        <ul>
          <li>Powers of attorney and healthcare surrogate forms</li>
          <li>Living wills and other advance directives</li>
          <li>Wills, trusts and self-proving affidavits</li>
          <li>Admission, Medicaid and financial forms that require a notary</li>
          <li>Vehicle titles and property deeds when a home is sold</li>
        </ul>
      </Split>
      <Pricing />
      <Faq items={faqs} />
      <PlaceTiles title="Other places we go" />
      <CtaBand />
    </>
  );
}
