"use client";
import { useEffect } from "react";

// A Facebook post's short link lands on the normal website with ?via=fb&p=<post>. This sends the same
// "Facebook post tap" alert email the sticker page sends (once per post per phone every 6 hours).
// The sticker page (/book) has its own ScanPing, so this one stays quiet there.
export default function PostPing() {
  useEffect(() => {
    if (navigator.webdriver || window.location.pathname.startsWith("/book")) return;
    const q = new URLSearchParams(window.location.search);
    const p = q.get("p"), via = q.get("via");
    if (!p || !via) return;
    try {
      const key = "post_ping_" + p;
      if (Date.now() - Number(localStorage.getItem(key) || 0) < 6 * 3600 * 1000) return;
      localStorage.setItem(key, String(Date.now()));
    } catch {}
    fetch("/api/scan", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ s: "", via, p, from: document.referrer || "" }),
    }).catch(() => {});
  }, []);
  return null;
}
