import { Hero, Split, Reviews, CtaBand, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About The Homosassa Notary | Tara Lindberg, Homosassa Mobile Notary",
  description: `The Homosassa Notary is a mobile and online notary in Homosassa, Florida, part of Stratton Collective. Head notary ${SITE.notaryName}, Florida commission ${SITE.notaryId}, bonded and insured.`,
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <Hero kicker="About us" title="Your Homosassa notary, right down the road" lead={`${SITE.notaryName} is the head notary for The Homosassa Notary. She lives in Homosassa and brings patient, careful service to families, hospital patients, snowbirds and real estate professionals across Citrus County.`} image={IMG.writingClose} />
      <Split image={IMG.brassSeal} title="Credentials">
        <ul>
          <li>Commissioned Florida notary public: {SITE.notaryName}, Commission {SITE.notaryId}, expires {SITE.commissionExpires}</li>
          <li>Bonded and insured</li>
          <li>Witnesses brought along for Florida wills, powers of attorney and deeds</li>
          <li>Online notarization by video through Stratton Collective&apos;s Florida online notaries</li>
          <li>A journal entry for every notarization</li>
        </ul>
        <p className="small muted">You can confirm any Florida notary&apos;s commission on the Florida Department of State notary search.</p>
      </Split>
      <Split image={IMG.officeMeeting} title="Local to the Nature Coast" flip tone="tone-mist">
        <p>Tara lives in Homosassa. She knows the river roads, the hospitals in Crystal River and Inverness, and how long it really takes to get up US 19 or across SR 44. That is why we can usually be there the same day, and at TGH Crystal River or HCA Florida Citrus Hospital within the hour.</p>
      </Split>
      <Split image={IMG.handshakeDocs} title="Part of Stratton Collective">
        <p>The Homosassa Notary is part of Stratton Collective, the Florida mobile and online notary company founded by {SITE.owner}. Stratton Collective handles booking, payments and scheduling, so you get one easy way to book and a local notary at your door.</p>
        <p>The reviews on this site are from Stratton Collective clients. Homosassa reviews are on their way.</p>
      </Split>
      <Reviews count={3} />
      <CtaBand />
    </>
  );
}
