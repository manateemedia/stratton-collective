import "@/components/booking/booking.css";
import { isDemo } from "@/lib/booking/config";
import { dbReady } from "@/lib/booking/db";
export default function Shell({ children }) {
  return <section className="bk-page"><div className="wrap">{isDemo && <p className="bk-demo"><b>Demo.</b> Sample people only. Please don&apos;t enter real clients. No texts, emails or charges go out, and it resets by itself.</p>}{dbReady() ? children : <div className="bk-card"><h1>Not set up yet</h1><p>The database still needs to be connected.</p></div>}</div></section>;
}
