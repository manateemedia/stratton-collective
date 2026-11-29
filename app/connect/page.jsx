import { Breadcrumbs } from "@/components/ui";
import ConnectForm from "@/components/connect/ConnectForm";
import { CONNECT } from "@/lib/connect/config";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Connect With an Online Notary Right Now",
  description: `Upload your document and meet a ${CONNECT.stateName} online notary on live video right now. No appointment needed while a notary is online.`,
  alternates: { canonical: "/connect" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Online Notary", path: "/online-notary" }, { name: "Connect now", path: "/connect" }]} />
      <section className="band connect-band">
        <div className="wrap connect-grid">
          <div>
            <p className="kicker">No appointment needed</p>
            <h1>Connect with an online notary right now</h1>
            <p className="lead">Tell us who you are, upload your document and you go straight into a live video session with a {CONNECT.stateName} online notary.</p>
            <ol className="connect-steps">
              <li><strong>Fill in the short form.</strong> It takes about a minute.</li>
              <li><strong>Confirm your identity.</strong> Have a government photo ID ready.</li>
              <li><strong>Meet your notary on video.</strong> Sign on screen and download your notarized document.</li>
            </ol>
            <p className="muted small">You need a phone or computer with a camera and microphone. Trouble? Call or text <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
          </div>
          <ConnectForm docTypes={CONNECT.docTypes} maxFileBytes={CONNECT.maxFileBytes} phone={SITE.phone} phoneHref={SITE.phoneHref} bookHref={SITE.bookOnline} />
        </div>
      </section>
    </>
  );
}
