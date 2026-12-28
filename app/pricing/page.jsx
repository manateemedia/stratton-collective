import Link from "next/link";
import { Pricing, Faq, CtaBand, Breadcrumbs, PhoneIcon } from "@/components/ui";
import { Guarantee, ValueStack, GUARANTEE } from "@/components/Offer";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Mobile Notary Prices Gainesville | From $75, Same Day $200",
  description: "Clear mobile notary pricing in Gainesville: from $75 scheduled, $125 next day, $200 same day, $275 within the hour. Witnesses $40. Free printing up to 20 pages.",
  alternates: { canonical: "/pricing", languages: { en: "/pricing", es: "/es/precios" } },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Pricing", path: "/pricing" }]} />
      <section className="price-head">
        <div className="wrap">
          <p className="kicker">Pricing</p>
          <h1>Simple, upfront notary pricing</h1>
          <p className="lead">You pay for how soon you need us. No surprise fees, and the price shows before you confirm.</p>
          {/* Added Dec 28, 2026: ad visitors were landing here and tapping nothing. */}
          <div className="cta-row price-cta">
            <a className="btn btn-call" href={SITE.phoneHref}><PhoneIcon /> Call or text<span className="price-cta-num">&nbsp;{SITE.phone}</span></a>
            <a className="btn btn-ink" href="#chat" data-cq-open>Book a notary</a>
          </div>
        </div>
      </section>
      <Pricing title="Mobile notary fees" />
      <section className="band" style={{ paddingTop: 0, paddingBottom: 56 }}><div className="wrap narrow"><p><strong>Law firm or business?</strong> See our <Link href="/business-rates">law firm and business rates</Link>: online sessions, a flat firm rate and monthly plans. <a href="/stratton-collective-pricing-menu.pdf" download>Download the pricing menu (PDF)</a>.</p></div></section>
      <ValueStack tone="tone-mist" />
      <Guarantee />
      <Faq items={[
        ["Why does a mobile notary cost more than a bank?", "Florida caps the notary fee at $10 per notarial act. Mobile service covers driving to you, your schedule, printing, witnesses and evening or weekend availability."],
        ["How much is online notarization?", "Starting at $50 per online session, which covers one signer and up to two stamps. Each extra stamp or signer is $10 and an online witness is $20. Every price is on the pricing menu.", { href: "/stratton-collective-pricing-menu.pdf", label: "See the pricing menu (PDF)", download: true }],
        GUARANTEE.faq,
        ["Do you charge per signature?", "The appointment covers the visit. Very large packages or many signers may cost more, and we will tell you before you book."],
        ["What payment do you take?", "Card at booking. Law firms and businesses can be invoiced monthly. See the law firm and business rates page for online session rates and monthly plans."],
      ]} />
      <CtaBand />
    </>
  );
}
