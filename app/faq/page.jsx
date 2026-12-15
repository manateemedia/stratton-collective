import "./faq.css";
import Link from "next/link";
import { CtaBand, Breadcrumbs, JsonLd, Icon } from "@/components/ui";
import { GUARANTEE } from "@/components/Offer";
import { SITE, PRICING } from "@/lib/site";

export const metadata = {
  title: "Notary Questions Answered | Gainesville Mobile Notary FAQ",
  description: "Answers to common notary questions in Gainesville: ID, witnesses, hospital visits, online notarization, pricing, apostilles and what a notary can and cannot do.",
  alternates: { canonical: "/faq" },
};

// Answers reuse the wording already on the pricing, mobile and online pages, so every page says the same thing.
const groups = [
  ["Booking and pricing", "pricing", [
    ["How do I book?", "Book online any time, or call or text (352) 443-6272. We confirm within the hour during business hours."],
    ["What are your hours?", "7 days a week, 6am to 10pm. Emergency visits within the hour are available within 20 miles of Gainesville."],
    ["How much does it cost?", "From $75 scheduled, from $125 next day, $200 flat same day and $275 flat within the hour. Witnesses are $40 each in person."],
    ["How much is an online notarization?", "Starting at $50 per session, which covers one signer and up to two stamps. Each extra stamp or signer is $10 and an online witness is $20."],
    ["Do you charge for travel?", "Travel is built into the appointment price, which depends on how soon you need us and how far we drive. You see it before you book."],
    GUARANTEE.faq,
  ]],
  ["The appointment", "appointment", [
    ["What ID do I need?", "A current, government issued photo ID with your signature, such as a driver license, state ID, passport or military ID."],
    ["Should I sign before you arrive?", "No. Most documents must be signed in front of the notary. Wait until we are there."],
    ["Where will you meet me?", "Anywhere that works for you: your home, office, a coffee shop, a hospital room, an assisted living community or a jail. We serve all of Alachua County and travel farther by appointment."],
    ["Do you provide witnesses?", "Yes, for $40 each in person or $20 each online."],
    ["Can you print my documents?", "Yes. Email them before the appointment and we print up to 20 pages free."],
    ["Can you notarize for a family member?", "We can notarize for anyone who is not related to us and who can show ID and understand the document."],
  ]],
  ["Online notary", "online", [
    ["Is online notarization legal?", "Yes. Florida law allows remote online notarization by registered online notaries. Most documents work this way. A few, like wills and some powers of attorney, have extra rules, so ask us first."],
    ["What do I need for an online session?", "A phone or computer with a camera and microphone, a steady internet connection, a valid government photo ID and your document as a PDF."],
    ["How fast can I get it done online?", "Often the same day. The session usually takes under 15 minutes and you download the notarized PDF right after."],
    ["Can I use it if I live in another state or country?", "Yes, you can sign from anywhere. Check that whoever receives your document accepts electronic notarization."],
  ]],
  ["What a notary does", "notary", [
    ["Can a notary give legal advice?", "No. A Florida notary who is not an attorney cannot give legal advice, draft documents or choose forms."],
    ["What is the difference between an acknowledgment and a jurat?", "An acknowledgment confirms you signed willingly. A jurat means you swear or affirm the contents are true. Your document usually tells you which one it needs."],
    ["Can you notarize a document in another language?", "Yes, if the notarial certificate is in English and we can communicate directly with you."],
  ]],
];

const QUICK = [
  { label: "At your door", value: PRICING[0].price, note: "Scheduled visit. Same day is $200 flat.", href: "/pricing" },
  { label: "Online by video", value: `From ${SITE.onlinePrice || "$50"}`, note: "One signer, up to two stamps.", href: "/online-notary" },
  { label: "Open", value: "6am to 10pm", note: "7 days a week.", href: "/contact" },
  { label: "In a hurry", value: "Within the hour", note: "Emergency visits within 20 miles of Gainesville.", href: "/mobile-notary" },
];

const all = groups.flatMap(([, , items]) => items);
const FACES = (SITE.chatTeam || []).slice(0, 3);

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />

      <section className="fq-hero">
        <div className="wrap">
          <p className="kicker">Questions</p>
          <h1>Notary questions, answered</h1>
          <p className="lead">The short answers first. If you do not see yours, call or text and we will answer it in plain English.</p>
          <ul className="fq-quick">
            {QUICK.map((q) => (
              <li key={q.label}>
                <Link href={q.href}>
                  <span className="fq-quick-l">{q.label}</span>
                  <span className="fq-quick-v">{q.value}</span>
                  <span className="fq-quick-n">{q.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fq-body">
        <div className="wrap fq-grid">
          <aside className="fq-aside">
            <nav className="fq-nav" aria-label="Question topics">
              <p className="fq-nav-h">Jump to</p>
              <ul>
                {groups.map(([title, id, items]) => (
                  <li key={id}><a href={`#${id}`}>{title}<span>{items.length}</span></a></li>
                ))}
              </ul>
            </nav>
            <div className="fq-help">
              <div className="fq-help-faces" aria-hidden="true">
                {FACES.map((id) => <img key={id} src={`/team/${id}-sm.jpg`} alt="" width={52} height={52} loading="lazy" />)}
              </div>
              <p className="fq-help-h">Still have a question?</p>
              <p>Ask a notary. We answer calls and texts 7 days a week, 6am to 10pm.</p>
              <a className="btn btn-call" href={SITE.phoneHref}><Icon name="phone" size={18} />Call {SITE.phone}</a>
              <a className="btn btn-line" href={SITE.smsHref}>Text us</a>
            </div>
          </aside>

          <div className="fq-main">
            {groups.map(([title, id, items]) => (
              <section className="fq-group" id={id} key={id}>
                <h2>{title}</h2>
                {items.map(([q, a]) => (
                  <details className="faq" key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </section>
            ))}
          </div>
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: all.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }}
        />
      </section>

      <CtaBand title="Ready when you are" />
    </>
  );
}
