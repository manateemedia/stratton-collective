import { Hero, Reviews, CtaBand, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Reviews | The Homosassa Notary, Homosassa Mobile Notary",
  description: `Read what clients say about ${SITE.name}, mobile and online notary in ${SITE.city}, ${SITE.region}.`,
  alternates: { canonical: "/reviews" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Reviews", path: "/reviews" }]} />
      <Hero kicker="Reviews" title={`What clients say about ${SITE.name}`} lead="Clients say our notaries are quick, kind and easy to work with. Here is what a few of them wrote." image={IMG.handshakeDocs} />
      <Reviews />
      <section className="band">
        <div className="wrap narrow">
          <h2>Did we notarize for you in Homosassa?</h2>
          <p>We would love to hear how it went. Text or email us and we will send you the link to review The Homosassa Notary.</p>
          <a className="btn btn-ink" href={SITE.smsHref}>Text us</a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
