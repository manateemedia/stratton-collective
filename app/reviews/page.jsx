import { Hero, Reviews, CtaBand, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Reviews | The ATX Notary, Austin Mobile Notary",
  description: `Nicolette Stratton has a ${SITE.rating} rating from ${SITE.reviewCount} Google reviews for her Gainesville, Florida notary business. Now serving Austin as The ATX Notary.`,
  alternates: { canonical: "/reviews" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Reviews", path: "/reviews" }]} />
      <Hero kicker="Reviews" title="What clients say about Nicolette" lead={`Before Austin, Nicolette built Stratton Collective in Gainesville, Florida to ${SITE.rating} stars from ${SITE.reviewCount} Google reviews. Here is what a few of those clients wrote.`} image={IMG.handshakeDocs} />
      <Reviews />
      <section className="band">
        <div className="wrap narrow">
          <h2>Did we notarize for you in Austin?</h2>
          <p>We would love to hear how it went. Text or email us and we will send you the link to review The ATX Notary.</p>
          <a className="btn btn-ink" href={SITE.smsHref}>Text us</a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
