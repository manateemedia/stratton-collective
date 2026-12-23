import "@/components/booking/booking.css";
import { isDemo } from "@/lib/booking/config";
import { dbReady } from "@/lib/booking/db";
import { SITE } from "@/lib/site";
import { DeskNav } from "@/components/booking/DeskNav";
// work="desk" or "notary": a working screen with its own slim bar instead of the public site's menu and footer.
export default function Shell({ children, work, at }) {
  const demo = isDemo && <p className="bk-demo"><b>Demo.</b> Sample people only. Please don&apos;t enter real clients. Nothing is sent or charged, and it resets by itself.</p>;
  const main = dbReady() ? children : <div className="bk-card"><h1>Not set up yet</h1><p>The database still needs to be connected.</p></div>;
  if (!work) return <section className="bk-page"><div className="wrap">{demo}{main}</div></section>;
  return (
    <section className={`bk-page bk-work bk-work-${work}`}>
      <div className="bk-bar"><span className="bk-mark">{SITE.name}</span>{work === "desk" && at && <DeskNav at={at} />}</div>
      <div className="bk-main">{demo}{main}</div>
    </section>
  );
}
