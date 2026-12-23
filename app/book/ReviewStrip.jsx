import { SITE, REVIEWS } from "@/lib/site";

// Short review cards right under the sticker page hero. Shared Google reviews (one company, every brand).
// Longer reviews that don't open with Nicolette's name (her pick, Dec 5).
const PICK = ["Eric Chianese", "S. R.", "Pam Thompson", "W&B Villa Construction, LLC", "Chris", "Sonia Shisgal", "Glen Grafwallner"];
const short = (t) => {
  const s = t.replace(/[….]+$/, "").trim();
  if (s.length <= 240) return s + (t.trim().endsWith("…") ? "…" : "");
  const cut = s.slice(0, 240);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
};

export function StarBar() {
  return (
    <a className="bk-stars" href={SITE.googleReviews} target="_blank" rel="noopener">
      <span aria-hidden="true">★★★★★</span> {SITE.reviewCount} five-star Google reviews
    </a>
  );
}

export default function ReviewStrip() {
  const list = PICK.map((n) => REVIEWS.find((r) => r.name === n)).filter(Boolean);
  return (
    <section className="bk-reviews" aria-label="Client reviews">
      <div className="wrap">
        <div className="bk-rev-row" tabIndex={0} role="region" aria-label="Google reviews">
          {list.map((r) => (
            <figure key={r.name} className="bk-rev">
              <div className="bk-rev-stars" aria-label="5 stars">★★★★★</div>
              <blockquote>{short(r.text)}</blockquote>
              <figcaption>{r.name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="bk-rev-more"><a href={SITE.googleReviews} target="_blank" rel="noopener">Read all {SITE.reviewCount} reviews on Google</a></p>
      </div>
    </section>
  );
}
