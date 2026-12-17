import { SITE } from "@/lib/site";
import JoinForm from "@/components/JoinForm";
import "./join.css";

// Notary recruiting: the link we send to notaries ("join our team"). v1, Dec 16, 2026.
// Not in the sitemap and noindex for now, so it does not compete with client pages in Google.
export const metadata = {
  title: `Join our notary team | ${SITE.name}`,
  description: `Texas notaries: get mobile and online notary jobs sent to you by ${SITE.name}. Pick your areas and hours. Apply in about 5 minutes.`,
  alternates: { canonical: "/join" },
  robots: { index: false, follow: true },
  openGraph: { title: `Join our notary team | ${SITE.name}`, description: "Texas notaries: get local mobile and online notary jobs sent to you. Apply in about 5 minutes." },
};

export default function Page() {
  return (
    <section className="jn">
      <div className="wrap jn-wrap">
        <JoinForm siteName={SITE.name} phone={SITE.phone} phoneHref={SITE.phoneHref} email={SITE.email} />
      </div>
    </section>
  );
}
