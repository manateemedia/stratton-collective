import { SITE } from "@/lib/site";

// strattoncollective.org/text opens a text message to us. Email apps like Gmail block sms: links,
// so emails link here and this page hands off to the phone's Messages app.
export const dynamic = "force-static";
export function GET() {
  const sms = `${SITE.smsHref}${SITE.smsHref.includes("?") ? "&" : "?"}body=${encodeURIComponent("Hi! I need a notary.")}`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Text ${SITE.name}</title><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${sms}">
<style>body{font-family:Arial,sans-serif;text-align:center;padding:48px 20px;color:#0b1c5c}a{display:inline-block;margin-top:14px;padding:15px 28px;border-radius:999px;background:#0b1c5c;color:#ffffff;font-weight:700;text-decoration:none}</style>
</head><body><p>Opening your messages...</p><a href="${sms}">Text ${SITE.phone}</a>
<script>location.href=${JSON.stringify(sms)}</script></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
