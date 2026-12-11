import { SITE } from "@/lib/site";

// A link to share anywhere (texts, social posts, email signatures): it opens the booking chat straight away.
// The chat opens itself on this address (see components/ChatQuiz.jsx).
export const metadata = {
  title: `Book a notary in about a minute | ${SITE.name}`,
  description: `Answer a few quick questions and pick your time. Mobile and online notary in ${SITE.city}, open 7 days.`,
  alternates: { canonical: "/quiz" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 640, textAlign: "center", paddingTop: 24, paddingBottom: 24 }}>
        <h1>Book a notary in about a minute</h1>
        <p className="muted section-lead" style={{ marginLeft: "auto", marginRight: "auto" }}>A few quick taps, then pick your time. We come to you anywhere around {SITE.city}, or meet you online by video.</p>
        <p><a className="btn btn-call" href="#chat" data-cq-open>Start booking</a></p>
        <p className="muted">Prefer to talk? Call or text <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </div>
    </section>
  );
}
