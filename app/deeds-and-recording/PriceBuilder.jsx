"use client";
import Link from "next/link";
import { useState } from "react";

// Live price builder. Prices set by Nicolette, Dec 9, 2026.
const DOCS = {
  "Lady Bird deed": { prep: 279, href: "/contact", notary: [["Online, on a video call", 75], ["I will use my own notary", 0]], record: 125 },
  "Quitclaim deed": { prep: 279, href: "/deeds-and-recording/quitclaim", notary: [["Online, on a video call", 75], ["I will use my own notary", 0]], record: 125 },
  "Power of attorney": { prep: 189, href: "/contact", notary: [["Online, two witnesses included", 115], ["In person in Alachua County, two witnesses included", 175], ["In person in Alachua County, notary only", 125], ["I will use my own notary", 0]], record: 125 },
};

export default function PriceBuilder() {
  const [doc, setDoc] = useState("Lady Bird deed");
  const [n, setN] = useState(0);
  const [rec, setRec] = useState(true);
  const d = DOCS[doc];
  const pick = d.notary[Math.min(n, d.notary.length - 1)];
  const rows = [["We prepare your " + doc.toLowerCase().replace("lady bird", "Lady Bird"), d.prep], [pick[0], pick[1]], ...(rec ? [["We record it with the county", d.record]] : [])].filter(([, v]) => v > 0);
  const total = rows.reduce((a, [, v]) => a + v, 0);
  return (
    <div className="pb">
      <div className="pb-pick">
        <fieldset><legend>1. Your document</legend>
          <div className="pb-opts">{Object.keys(DOCS).map((k) => <button type="button" key={k} aria-pressed={k === doc} className={k === doc ? "is-on" : ""} onClick={() => { setDoc(k); setN(0); setRec(k !== "Power of attorney"); }}>{k}</button>)}</div>
        </fieldset>
        <fieldset><legend>2. Notarization</legend>
          <div className="pb-opts">{d.notary.map(([t], i) => <button type="button" key={t} aria-pressed={i === n} className={i === n ? "is-on" : ""} onClick={() => setN(i)}>{t}</button>)}</div>
        </fieldset>
        <fieldset><legend>3. Recording with the county clerk</legend>
          <div className="pb-opts"><button type="button" aria-pressed={rec} className={rec ? "is-on" : ""} onClick={() => setRec(true)}>Yes, record it for me</button><button type="button" aria-pressed={!rec} className={!rec ? "is-on" : ""} onClick={() => setRec(false)}>No, I will handle it</button></div>
        </fieldset>
      </div>
      <div className="pb-total" aria-live="polite">
        <p className="pb-label">Your total</p>
        <p className="pb-num">${total}</p>
        <ul>{rows.map(([t, v]) => <li key={t}><span>{t}</span><span>${v}</span></li>)}</ul>
        <p className="pb-note">50% deposit to start. County fees are shown before you pay.</p>
        <Link className="btn btn-call" href={d.href}>Start my {doc === "Power of attorney" ? "power of attorney" : doc}</Link>
      </div>
    </div>
  );
}
