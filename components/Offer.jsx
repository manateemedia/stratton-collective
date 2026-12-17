import Link from "next/link";
import { SITE, PRICING } from "@/lib/site";
import { IMG } from "@/lib/images";
import { Photo } from "@/components/ui";

// The consumer offer (Dec 11, 2026): the named guarantee and the "what you get" stack.
// Identical on all three sites. Wording lives here so every page says the same thing.
const STATE = SITE.region === "TX" ? "Texas" : "Florida";

export const GUARANTEE = {
  name: "Done Right Guarantee",
  short: "Done right, or we fix it free.",
  faq: [
    "What if something is wrong with my notarization?",
    "We fix it free. That is our Done Right Guarantee: if your document is turned away because of the notarization, we come back or reopen your online session and make it right at no charge, with no new travel fee and no new session fee. The guarantee covers the notarization itself. We are not attorneys, so we cannot write or change the wording of your document.",
  ],
};

const SAME_DAY = PRICING.find((p) => p.name === "Same day");

function Check() {
  return <svg className="offer-check" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Guarantee({ tone = "" }) {
  return (
    <section className={`band offer-g ${tone}`} id="guarantee">
      <div className="wrap offer-g-in">
        <div className="offer-g-badge" aria-hidden="true">
          <svg width="92" height="92" viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5z" fill="currentColor" /><path d="M8 12.2l2.8 2.8L16.2 9.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div>
          <p className="kicker">The {GUARANTEE.name}</p>
          <h2>If anything is wrong with your notarization, we fix it free.</h2>
          <p className="offer-g-lead">If a bank, court, title company or agency turns your document away because of the notarization, tell us. We make it right at no charge.</p>
          <ul className="offer-list">
            <li><Check /><span><b>In person:</b> we drive back to you. No new travel fee.</span></li>
            <li><Check /><span><b>Online:</b> we reopen your session. No new session fee.</span></li>
            <li><Check /><span><b>No arguing over whose mistake it was.</b> You call or text, we fix it.</span></li>
          </ul>
          <p className="small muted">The guarantee covers the notarization itself: the certificate, stamp, signatures, witnesses and ID check. We are not attorneys, so we cannot write or change the wording of your document or tell you which form to use.</p>
        </div>
      </div>
    </section>
  );
}

const STACK = [
  {
    kind: "In person",
    title: "We come to you",
    price: PRICING[0].price,
    priceNote: SAME_DAY ? `same day ${SAME_DAY.price}` : "price shows before you confirm",
    href: SITE.bookMobile,
    cta: "Book a mobile notary",
    photo: IMG.twoWomenSigning,
    seal: ["From", (PRICING[0].price.match(/\$\d+/) || ["$75"])[0], SAME_DAY ? `same day ${SAME_DAY.price.replace(" flat", "")}` : ""],
    icons: ["door", "printer", "id", "mail", "people", "chat", "shield"],
    items: [
      "A commissioned notary at your door, 7 days a week, 6am to 10pm",
      "Printing up to 20 pages, free",
      "ID check and a proper record of your signing",
      "Scanning and emailing your finished documents",
      "Two witnesses on request ($40 each)",
      "A real person by call or text, before and after",
      `The ${GUARANTEE.name}: fixed free if anything is wrong`,
    ],
  },
  {
    kind: "Online",
    title: "Sign from your phone",
    price: "Starting at $50",
    priceNote: "1 signer, up to 2 stamps",
    href: SITE.bookOnline,
    cta: "Book an online notary",
    photo: IMG.videoCall,
    seal: ["Starting at", "$50", "1 signer, 2 stamps"],
    icons: ["video", "clock", "id", "file", "help", "chat", "shield"],
    items: [
      `Live video with a ${STATE} commissioned online notary`,
      "About 15 minutes, from anywhere",
      "Identity check, recording and digital seal included",
      "Your notarized PDF ready right after the call",
      "Step by step help getting connected",
      "A real person by call or text, before and after",
      `The ${GUARANTEE.name}: fixed free if anything is wrong`,
    ],
  },
];

// Line icons for the "what you get" grid (Dec 16, 2026 redesign).
const ICON = {
  door: "M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21M3 21h18M15 12.5v.01",
  printer: "M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z",
  id: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM9 13a2.2 2.2 0 1 0 0-4.4A2.2 2.2 0 0 0 9 13zM5.5 16.5c.6-1.6 2-2.5 3.5-2.5s2.9.9 3.5 2.5M15 10h3.5M15 13.5h3.5",
  mail: "M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM3.5 6.5l8.5 6.5 8.5-6.5",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.8-3.2 3.4-5.2 6.5-5.2s5.7 2 6.5 5.2M16 4.3a3.5 3.5 0 0 1 0 6.4M18 15c1.8.8 3 2.6 3.5 5",
  chat: "M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5zM8.5 10h.01M12 10h.01M15.5 10h.01",
  shield: "M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6zM8.7 12.2l2.3 2.3 4.4-4.6",
  video: "M3 7.5A1.5 1.5 0 0 1 4.5 6h10A1.5 1.5 0 0 1 16 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 16.5zM16 10.5l5-3v9l-5-3",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3 2",
  file: "M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8zM14 3v5h5M9 14.5l2 2 4-4",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.7-.8 1.2v.9M12 16.8v.01",
};
function Ico({ name }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={ICON[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Seal({ seal }) {
  const [top, big, note] = seal;
  return (
    <div className="vk-seal" aria-label={`${top} ${big}${note ? `, ${note}` : ""}`}>
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="76" fill="var(--ink-deep)" />
        <circle cx="80" cy="80" r="68" fill="none" stroke="#d8b46a" strokeWidth="1.4" strokeDasharray="2 4" />
        <circle cx="80" cy="80" r="60" fill="none" stroke="#d8b46a" strokeWidth=".8" />
      </svg>
      <span className="vk-seal-top">{top}</span>
      <span className="vk-seal-big">{big}</span>
      {note && <span className="vk-seal-note">{note}</span>}
    </div>
  );
}

function Items({ c }) {
  return (
    <ul className="vk-items">
      {c.items.map((x, i) => (
        <li key={x}><span className="vk-ico"><Ico name={c.icons[i] || "shield"} /></span><span>{x}</span></li>
      ))}
    </ul>
  );
}

// only: "In person" or "Online" to show one offer as a full-width photo split. Without it, both offers side by side.
export function ValueStack({ tone = "", only, title = "Everything you get with every notarization" }) {
  const cards = only ? STACK.filter((c) => c.kind === only) : STACK;
  const foot = cards.some((c) => c.kind === "Online");
  if (cards.length === 1) {
    const c = cards[0];
    return (
      <section className={`band vk ${tone}`} id="included">
        <div className="wrap vk-split">
          <div className="vk-media">
            <Photo image={c.photo} ratio={0.92} sizes="(max-width: 900px) 100vw, 42vw" />
            <Seal seal={c.seal} />
          </div>
          <div className="vk-body">
            <h2>{title}</h2>
            <p className="vk-lead">One price covers all of it. No surprise fees, and you see the total before you confirm.</p>
            <Items c={c} />
            <div className="vk-actions">
              <a className="btn btn-call" href={c.href}>{c.cta}</a>
              <a className="vk-phone" href={SITE.phoneHref}>or call or text {SITE.phone}</a>
            </div>
            {foot && <p className="small muted vk-foot">Extra online stamps or signers are $10 each and online witnesses are $20 each. See the full <Link href="/pricing">price list</Link>.</p>}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className={`band vk ${tone}`} id="included">
      <div className="wrap">
        <div className="vk-head">
          <h2>{title}</h2>
          <p className="vk-lead">One price covers all of it. No surprise fees, and you see the total before you confirm.</p>
        </div>
        <div className="vk-pair">
          {cards.map((c) => (
            <article className="vk-panel" key={c.kind}>
              <div className="vk-panel-photo">
                <Photo image={c.photo} ratio={0.56} sizes="(max-width: 900px) 100vw, 46vw" />
                <Seal seal={c.seal} />
              </div>
              <div className="vk-panel-body">
                <h3>{c.title}</h3>
                <Items c={c} />
                <a className="btn btn-call" href={c.href}>{c.cta}</a>
              </div>
            </article>
          ))}
        </div>
        {foot && <p className="small muted vk-foot">Extra online stamps or signers are $10 each and online witnesses are $20 each. See the full <Link href="/pricing">price list</Link>.</p>}
      </div>
    </section>
  );
}

// One line for under hero buttons.
export function GuaranteeLine() {
  return <p className="offer-line"><Check /> {GUARANTEE.short}</p>;
}
