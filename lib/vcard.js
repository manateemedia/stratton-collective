import { SITE } from "@/lib/site";

// Contact card for "Add to contacts" and the saved-info email. No street address (home business).
export function vcard() {
  const tel = SITE.phoneHref.replace("tel:", "");
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${SITE.name}`,
    `ORG:${SITE.name}`,
    "TITLE:Mobile and online notary, Gainesville FL",
    `TEL;TYPE=CELL,VOICE:${tel}`,
    `EMAIL;TYPE=WORK:${SITE.email}`,
    `URL:${SITE.url}`,
    `URL;TYPE=Book:${SITE.url}/book`,
    "NOTE:Open 7 days, 6am to 10pm. We come to you, or notarize online by video. Call or text to book.",
    "END:VCARD",
    "",
  ].join("\r\n");
}
