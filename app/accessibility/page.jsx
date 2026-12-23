import { Breadcrumbs } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Accessibility",
  description: `How ${SITE.name} works to make this website and our notary visits easy for everyone to use, and how to get help.`,
  alternates: { canonical: "/accessibility" },
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Accessibility", path: "/accessibility" }]} />
      <section className="band">
        <div className="wrap narrow prose acc">
          <h1>Accessibility</h1>
          <p>We want everyone to be able to use this website and get their papers notarized, including people who are blind, deaf, or cannot use a mouse.</p>
          <h2>Need help right now?</h2>
          <p>You never have to use the website to book. Call or text <a href={SITE.phoneHref}>{SITE.phone}</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We can take your booking, read you our prices and answer questions. {SITE.hoursText}.</p>
          <h2>What we work toward</h2>
          <p>Our goal is to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. We test our pages with software and with a keyboard, and we fix problems we find. Some parts, such as the booking calendar, maps and Google reviews, are run by other companies, and we cannot control every part of them. If one gets in your way, contact us and we will do it with you another way.</p>
          <h2>Tell us about your visit</h2>
          <p>Let us know when you book if there is something you need for the signing, such as extra time, large print or help communicating. We come to you, so you do not need to travel.</p>
          <h2>Found a problem?</h2>
          <p>Please tell us the page and what happened. We will reply, help you with what you were trying to do, and work on fixing it.</p>
          <p className="small muted">Last reviewed December 23, 2026.</p>
        </div>
      </section>
    </>
  );
}
