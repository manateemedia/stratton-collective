"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// "Connect with an online notary right now". Live only while a notary for this site is online.
export default function ConnectButton({ offlineHref, offlineLabel = "Book a time instead", className = "" }) {
  const [online, setOnline] = useState(null); // null = checking

  useEffect(() => {
    let stop = false;
    const check = () =>
      fetch("/api/connect/availability", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => !stop && setOnline(!!d.online))
        .catch(() => !stop && setOnline(false));
    check();
    const t = setInterval(check, 20000);
    return () => { stop = true; clearInterval(t); };
  }, []);

  return (
    <div className={`connect-now ${className}`}>
      {online ? (
        <Link className="btn btn-call" href="/connect">Connect with an online notary right now</Link>
      ) : (
        <a className="btn btn-ink" href={offlineHref}>{offlineLabel}</a>
      )}
      <p className="connect-status" role="status">
        <span className={`dot ${online ? "dot-on" : online === false ? "dot-off" : ""}`} aria-hidden="true" />
        {online === null ? "Checking for an available notary…" : online ? "A notary is online and ready now" : "Our online notaries are away right now"}
      </p>
    </div>
  );
}
