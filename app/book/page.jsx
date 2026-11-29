import { Breadcrumbs } from "@/components/ui";
import BookingForm from "@/components/jobs/BookingForm";
import { SERVICES, URGENCIES, DOC_TYPES, JOBS } from "@/lib/jobs/config";
import { TOWNS } from "@/lib/towns";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Book a Mobile Notary Online",
  description: `Book and pay for a ${JOBS.stateName} mobile notary in two minutes. A local commissioned notary comes to your home, hospital, nursing home or office.`,
  alternates: { canonical: "/book" },
};

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  return (
    <>
      <Breadcrumbs items={[{ name: "Mobile Notary", path: "/mobile-notary" }, { name: "Book", path: "/book" }]} />
      <section className="band connect-band">
        <div className="wrap connect-grid">
          <div>
            <p className="kicker">Book online in 2 minutes</p>
            <h1>Book a mobile notary</h1>
            <p className="lead">Pick a time, pay online, and a local commissioned {JOBS.stateName} notary comes to you.</p>
            <ol className="connect-steps">
              <li><strong>Book and pay.</strong> You see the full price before you pay.</li>
              <li><strong>Meet your notary.</strong> We match you with a local notary, and you get their name by email as soon as they accept.</li>
              <li><strong>Sign.</strong> Have a photo ID ready for every signer. Do not sign before the notary arrives.</li>
            </ol>
            <p className="muted small">Need a notary within the hour? Call <a href={SITE.phoneHref}>{SITE.phone}</a> after booking so we can confirm.</p>
          </div>
          <BookingForm
            services={SERVICES}
            urgencies={URGENCIES}
            docTypes={DOC_TYPES}
            towns={TOWNS.map((t) => t.name)}
            witnessCents={JOBS.witnessCents}
            extraSignerCents={JOBS.extraSignerCents}
            phone={SITE.phone}
            phoneHref={SITE.phoneHref}
            cancelled={!!sp?.cancelled}
          />
        </div>
      </section>
    </>
  );
}
