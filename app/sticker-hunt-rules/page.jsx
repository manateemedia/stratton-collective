import { SITE } from "@/lib/site";
import { HUNT } from "@/lib/hunt";

export const metadata = { title: "Sticker Hunt Official Rules", robots: { index: false }, alternates: { canonical: "/sticker-hunt-rules" } };

export default function Page() {
  return (
    <section className="band">
      <div className="wrap narrow">
        <h1>Sticker Hunt official rules</h1>
        <p><b>NO PURCHASE NECESSARY TO ENTER OR WIN. A purchase will not increase your chances of winning.</b></p>
        <h2>Sponsor</h2>
        <p>{SITE.name}, a mobile and online notary in Homosassa, Florida, part of Stratton Collective. Contact: {SITE.email}, {SITE.phone}.</p>
        <h2>Who can enter</h2>
        <p>Legal residents of the United States who are 18 or older. The sponsor, its notaries and their family members may not enter.</p>
        <h2>When</h2>
        <p>Entries open December 5, 2026 and close {HUNT.ends}.</p>
        <h2>How to enter</h2>
        <p>Scan a {SITE.name} sticker or visit {SITE.url}/book, choose "Enter to win a free online notary session," and submit the form with a valid email address. One entry per person, plus any bonus entries below. Entries made with fake or duplicate email addresses, or by automated means, are void.</p>
        <h2>Bonus entries</h2>
        <ul>
          <li><b>Sticker designs:</b> entering again from a different sticker design adds 1 entry per design. Entering from all 3 designs adds 2 more, for 5 entries in total.</li>
          <li><b>Friends:</b> each new person who enters using your share link adds 1 entry, up to 20 bonus entries.</li>
        </ul>
        <h2>Prize</h2>
        <p>One winner receives {HUNT.prize}. The session must be scheduled by {HUNT.redeemBy}. The prize has no cash value, cannot be exchanged for cash, and may be given to one other person. The notarization must meet Florida notary law, including valid ID for every signer; the notary may decline any notarization the law does not allow. The notary cannot give legal advice or prepare documents.</p>
        <h2>Drawing and notice</h2>
        <p>The winner is drawn at random from all eligible entries on {HUNT.drawn} and notified by email (and by text if they asked). The winner must reply within 7 days or an alternate winner may be drawn. Odds depend on the number of entries.</p>
        <h2>Your information</h2>
        <p>We use your information to run the drawing and to contact you about notary services. We do not sell it. You can ask us to delete it at any time by emailing {SITE.email}.</p>
        <h2>General</h2>
        <p>Void where prohibited. The sponsor may cancel or change the drawing if it cannot run as planned. Florida law applies. By entering you agree to these rules.</p>
      </div>
    </section>
  );
}
