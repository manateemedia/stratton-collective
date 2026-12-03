import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource/hanken-grotesk/400.css";
import "@fontsource/hanken-grotesk/600.css";
import "@fontsource/hanken-grotesk/700.css";
import "../apostille-services/apostille.css";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import ApostilleQuoteForm from "@/components/ApostilleQuoteForm";
import { SITE } from "@/lib/site";
import { PRICE_RANGE } from "@/lib/apostille";

export const metadata = {
  title: { absolute: `Apostille Quote | Free Flat-Price Quote in One Business Day | ${SITE.name}` },
  description: `Request a free apostille quote for birth certificates, diplomas, FBI background checks, powers of attorney and business documents. All 50 states and embassy legalization. Most orders ${PRICE_RANGE}.`,
  alternates: { canonical: "/apostille-quote" },
};

export default function Page() {
  return (
    <div className="apx">
      <Breadcrumbs items={[{ name: "Apostille services", path: "/apostille-services" }, { name: "Get a quote", path: "/apostille-quote" }]} />
      <section className="apx-quote">
        <div className="wrap fa-wrap">
          <div className="fa-intro">
            <p className="kicker">Apostille quote</p>
            <h1>Get your apostille quote</h1>
            <p className="lead">Answer a few questions about your documents. We reply with a flat price and timeline, usually the same business day. Most orders run {PRICE_RANGE}.</p>
            <p className="small muted">Not sure what you need? Fill in what you know, or call or text <a href={SITE.phoneHref}>{SITE.phone}</a>. <Link href="/apostille-services">How apostilles work</Link></p>
          </div>
          <ApostilleQuoteForm phone={SITE.phone} phoneHref={SITE.phoneHref} email={SITE.email} siteName={SITE.name} />
        </div>
      </section>
    </div>
  );
}
