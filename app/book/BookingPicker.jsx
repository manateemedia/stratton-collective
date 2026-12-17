"use client";
import { useState } from "react";

// Calendly inline booking with a Mobile / Online switch.
export default function BookingPicker({ mobileUrl, onlineUrl }) {
  const [kind, setKind] = useState("mobile");
  const base = kind === "mobile" ? mobileUrl : onlineUrl;
  const src = `${base}?embed_domain=thehomosassanotary.com&embed_type=Inline&hide_gdpr_banner=1&primary_color=1a9c94`;
  return (
    <div className="bk-picker">
      <div className="bk-tabs" role="tablist" aria-label="Appointment type">
        <button role="tab" aria-selected={kind === "mobile"} className={kind === "mobile" ? "on" : ""} onClick={() => setKind("mobile")}>We come to you</button>
        <button role="tab" aria-selected={kind === "online"} className={kind === "online" ? "on" : ""} onClick={() => setKind("online")}>Online by video</button>
      </div>
      <iframe key={kind} title={kind === "mobile" ? "Book a mobile notary" : "Book an online notary"} src={src} loading="lazy" className="bk-cal" />
      <p className="bk-alt">Calendar not loading? <a href={base}>Open the booking page</a>.</p>
    </div>
  );
}
