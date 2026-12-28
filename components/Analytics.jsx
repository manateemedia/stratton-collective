import Script from "next/script";
import { SITE } from "@/lib/site";

// Google Analytics 4 (gtag). Measurement ID lives in lib/site.js (SITE.gaId). Also records clicks on
// call, text and booking links as events, so you can see which pages bring calls and bookings.
export default function Analytics() {
  if (!SITE.gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE.gaId}');
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var h = a.getAttribute('href') || '';
  var ev = h.indexOf('tel:') === 0 ? 'click_call' : h.indexOf('sms:') === 0 ? 'click_text' : /calendly\\.com/.test(h) ? 'click_book' : null;
  if (ev) gtag('event', ev, { link_url: h, page_path: location.pathname });
}, true);
`}</Script>
    </>
  );
}
