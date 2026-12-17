"use client";
import { useEffect } from "react";

// Tells us someone opened the sticker page (once per phone every 6 hours, so refreshes don't spam).
// ?via=fb marks a tap from a Facebook post of the sticker, so it is not counted as a scan of a printed one.
export default function ScanPing() {
  useEffect(() => {
    if (navigator.webdriver) return; // automated browser (link checkers), not a person
    try {
      const key = "gnv_scan_ping";
      const last = Number(localStorage.getItem(key) || 0);
      if (Date.now() - last < 6 * 3600 * 1000) return;
      localStorage.setItem(key, String(Date.now()));
    } catch {}
    const q = new URLSearchParams(window.location.search);
    fetch("/api/scan", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ s: q.get("s") || "", ref: q.get("ref") || "", via: q.get("via") || "", p: q.get("p") || "", from: document.referrer || "" }),
    }).catch(() => {});
  }, []);
  return null;
}
