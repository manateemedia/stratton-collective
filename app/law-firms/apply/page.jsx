import "./apply.css";
import { Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";
import FirmForm from "./FirmForm";

export const metadata = {
  title: "Create a Firm Account | Online Notary for Law Firms",
  description: "Create your law firm's account for online notarizations. Tell us about your firm, the documents you send and your expected volume. We contact every firm within 72 hours.",
  alternates: { canonical: "/law-firms/apply" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Law firms", path: "/law-firms" }, { name: "Create a firm account", path: "/law-firms/apply" }]} />
      <section className="band">
        <div className="wrap fa-wrap">
          <div className="fa-intro">
            <p className="kicker">For law firms and attorneys</p>
            <h1>Create your firm account</h1>
            <p className="lead">Tell us about your firm and the documents you send. It takes about 3 minutes. Every account is reviewed by our team, and we contact you within 72 hours to finish setup.</p>
          </div>
          <FirmForm phone={SITE.phone} phoneHref={SITE.phoneHref} email={SITE.email} siteName={SITE.name} />
        </div>
      </section>
    </>
  );
}
