"use client";
import { useEffect, useRef, useState } from "react";
import { call, money } from "./api";

let loading;
const stripeJs = () => (loading ??= new Promise((ok, no) => {
  if (window.Stripe) return ok(window.Stripe);
  const s = document.createElement("script");
  s.src = "https://js.stripe.com/basil/stripe.js"; // same release family as lib/booking/stripe.js
  s.onload = () => ok(window.Stripe); s.onerror = () => { loading = null; no(new Error("blocked")); };
  document.head.appendChild(s);
}));
// Stripe's own payment form, inside our page. Card details go straight to Stripe and never touch this site.
export default function PayBox({ token, what, onPaid, consent }) {
  const box = useRef(null);
  const [st, setSt] = useState({ load: true });
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let form, off = false;
    (async () => {
      const r = await call("pay", { token, what });
      if (off) return;
      if (r.error || r.practice) return setSt(r);
      try {
        const Stripe = await stripeJs();
        const f = await Stripe(r.key).initEmbeddedCheckout({ clientSecret: r.clientSecret, onComplete: async () => {
          for (let i = 0; i < 4; i++) { const c = await call("pay", { token, what, action: "check" }); if (c.paid) break; await new Promise((x) => setTimeout(x, 1500)); }
          onPaid();
        } });
        if (off) return f.destroy();
        form = f; setSt({}); form.mount(box.current);
      } catch { if (!off) setSt({ error: "The payment form didn't load. Please refresh the page." }); }
    })();
    return () => { off = true; form?.destroy(); };
  }, [token, what]);
  if (st.practice) return (
    <div className="bk-practice">
      <b>Practice payment: {money(st.amount)}</b>
      <span>Stripe isn&apos;t connected to this preview yet. This is where the card form and Apple Pay will show. Nothing is charged.</span>
      {consent && <small>{consent}</small>}
      <button type="button" disabled={busy} onClick={async () => { setBusy(true); const r = await call("pay", { token, what, action: "practice" }); setBusy(false); if (r.error) setSt({ error: r.error }); else onPaid(); }}>{busy ? "One moment…" : `Pretend to pay ${money(st.amount)}`}</button>
    </div>
  );
  return <div className="bk-pay">{st.load && <p className="bk-wait">Loading secure payment…</p>}{st.error && <p className="bk-err" role="alert">{st.error}</p>}<div ref={box} /></div>;
}
