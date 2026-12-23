import { Hero, Breadcrumbs, AreaLinks } from "@/components/ui";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Contact a Homosassa Notary | Call or Text (352) 443-6272",
  description: "Call or text (352) 443-6272 or email us. Open 7 days, 6am to 10pm. Book a mobile or online notary in Homosassa, FL.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <Hero kicker="Contact" title="Talk to a notary today" lead="The fastest way to reach us is a call or text. Emails get a reply within 24 hours." image={IMG.penOnPaper} />
      <section className="band">
        <h2 className="sr-only">Ways to reach us</h2>
        <div className="wrap cards">
          <div className="card-plain">
            <h3>Call or text</h3>
            <p><a href={SITE.phoneHref}>{SITE.phone}</a></p>
            <div className="cta-row">
              <a className="btn btn-ink" href={SITE.phoneHref}>Call</a>
              <a className="btn btn-line" href={SITE.smsHref}>Text</a>
            </div>
          </div>
          <div className="card-plain">
            <h3>Email</h3>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p className="small muted">Tell us the document, how many people are signing and where you are.</p>
          </div>
          <div className="card-plain">
            <h3>Book online</h3>
            <p>{SITE.hoursText}. Based in Homosassa, FL, serving Citrus County and the Nature Coast in person and anywhere online.</p>
            <div className="cta-row">
              <a className="btn btn-ink" href={SITE.bookMobile}>Mobile</a>
              <a className="btn btn-line" href={SITE.bookOnline}>Online</a>
            </div>
          </div>
        </div>
      </section>
      <AreaLinks />
    </>
  );
}
