import { Hero, Reviews, CtaBand, Breadcrumbs } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Reviews | The ATX Notary, Austin Mobile Notary",
  description: "Read what clients say about Nicolette Stratton, the mobile and online notary behind The ATX Notary in Austin, TX.",
  alternates: { canonical: "/reviews" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Reviews", path: "/reviews" }]} />
      <Hero kicker="Reviews" title="What clients say about Nicolette" lead="Clients say Nicolette is quick, kind and easy to work with. Here is what a few of them wrote." image={IMG.handshakeDocs} />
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
