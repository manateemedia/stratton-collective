import { Breadcrumbs } from "@/components/ui";
import MetaOptOut from "@/components/MetaOptOut";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Privacy",
  description: `What ${SITE.name} collects on this website, who helps us run it, and how to turn off ad tracking.`,
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy", path: "/privacy" }]} />
      <section className="band">
        <div className="wrap narrow prose">
          <h1>Privacy</h1>
          <p>This page explains what this website collects and what we do with it.</p>
          <h2>What you give us</h2>
          <p>When you use our booking chat, a form or our calendar, we receive what you type: your name, email, phone number, the address for the visit, and details such as the kind of document and how many people are signing. If you send us documents through this website, we receive those files and store them in private online storage. The chat sends your name and email to us when you enter them, even if you do not finish booking. We use this to answer you, book your appointment and follow up.</p>
          <p>Your browser also remembers your name, email and phone number on your own device, so you do not have to type them again.</p>
          <h2>What is collected automatically</h2>
          <p>We use Google Analytics to see which pages people visit, how they found us, their approximate location and device, and whether they tapped to call, text or book.</p>
          <h2>Facebook and Instagram ads</h2>
          <p>We use the Meta Pixel, a tool from the company that runs Facebook and Instagram. It uses cookies and tells Meta that a browser visited pages on this website, tapped to call or text, or finished a booking. Meta may connect that to a Facebook or Instagram account. We use it to show our ads to people who visited this website and to see if our ads work.</p>
          <p>We do not send Meta your name, email, phone number, address or chat answers. On our pages about hospitals, care homes and healthcare documents, we tell Meta only that someone visited our website, not which page.</p>
          <p>You can turn it off here. We also turn it off when your browser sends a Global Privacy Control signal.</p>
          <MetaOptOut />
          <p>You can also change what ads you see in your Facebook and Instagram settings.</p>
          <h2>Companies that help us</h2>
          <p>Other companies run parts of this website and our booking, including Vercel (website hosting), Calendly (calendar), Resend (email), Google (analytics and email) and Meta (ads). They handle information under their own privacy policies.</p>
          <h2>Questions or requests</h2>
          <p>To ask what we have about you, fix it or ask us to delete it, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call or text <a href={SITE.phoneHref}>{SITE.phone}</a>. We may need to keep some records, such as notary records the law requires.</p>
          <p className="small muted">Last updated December 30, 2026.</p>
        </div>
      </section>
    </>
  );
}
