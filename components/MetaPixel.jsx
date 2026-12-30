"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { metaAllowed, META_OPT_OUT } from "@/lib/metaRules";

// Meta (Facebook) Pixel. The ID lives in lib/site.js (SITE.metaPixelId); while that is "" nothing loads.
// On health related pages (lib/metaPages.js, lib/metaRules.js) it reports a visit without saying which page.
// Sends only: which page was viewed, a tap on call or text, and that a booking was finished.
// Never sends names, emails, phone numbers, addresses or chat answers: autoConfig is off, so Meta does not
// read buttons or forms by itself, and no customer matching data is passed to init.
const load = (id) => {
  if (window.fbq) return;
  const n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
  window._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
  n.disablePushState = true; // we send page views ourselves, so health pages are never reported
  const s = document.createElement("script");
  s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  window.fbq("set", "autoConfig", false, id);
  window.fbq("init", id);
};
const blocked = () => {
  if (navigator.globalPrivacyControl || navigator.webdriver) return true;
  try { return localStorage.getItem(META_OPT_OUT) === "1"; } catch { return false; }
};
// Meta also receives the page someone came from, so use the plain visit for one that started on one of our health pages.
const cameFromHealth = (skip) => {
  try { const r = new URL(document.referrer); return r.origin === location.origin && !metaAllowed(r.pathname, skip); } catch { return false; }
};

const send = (id, skip, name) => {
  if (blocked() || /^\/privacy\/?$/.test(location.pathname)) return;
  if (!metaAllowed(location.pathname, skip) || cameFromHealth(skip)) return plainVisit(id, name);
  load(id);
  window.fbq("track", name);
};
// Health related pages: Meta is told "someone visited this website", never which page (public/visit.html).
const plainVisit = (id, name) => {
  const f = document.createElement("iframe");
  f.src = `/visit.html#${id}.${name}`;
  f.referrerPolicy = "no-referrer"; f.title = ""; f.tabIndex = -1;
  f.setAttribute("aria-hidden", "true"); f.style.display = "none";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 20000);
};

export default function MetaPixel({ id, skip }) {
  const path = usePathname();
  useEffect(() => {
    if (!id) return;
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="sms:"]');
      if (a) send(id, skip, "Contact");
    };
    const onBooked = () => send(id, skip, "Schedule");
    document.addEventListener("click", onClick, true);
    window.addEventListener("sc-booked", onBooked);
    return () => { document.removeEventListener("click", onClick, true); window.removeEventListener("sc-booked", onBooked); };
  }, [id, skip]);
  useEffect(() => { if (id) send(id, skip, "PageView"); }, [id, path, skip]);
  return null;
}
