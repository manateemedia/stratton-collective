import { createHash } from "crypto";

// Homosassa Sticker Hunt drawing (Dec 2026 to Jan 1, 2027). Each entrant gets a share code made from their email,
// so friends who enter with their link count as bonus entries when the winner is drawn.
export const HUNT = {
  name: "Sticker Hunt",
  prize: "one free online notary session (1 signer, up to 2 stamps; $50 value)",
  ends: "January 1, 2027 at 11:59 pm Central",
  endsISO: "2027-01-02T05:59:00Z",
  drawn: "January 2, 2027",
  redeemBy: "June 30, 2027",
};
export const huntOpen = () => Date.now() < Date.parse(HUNT.endsISO);
export const refCode = (email) => createHash("sha256").update("homhunt:" + email.trim().toLowerCase()).digest("hex").slice(0, 7);
export const WHERE = ["Restaurant or bar", "Marina, boat ramp or bait shop", "Coffee shop", "Grocery or pharmacy", "Restroom", "Bulletin board", "Gym", "A friend sent it", "Somewhere else"];
export const NEED = ["Not sure yet", "Car title or vehicle papers", "Power of attorney", "Real estate or deed", "Will, trust or medical directive", "Travel consent for a child", "Affidavit or letter", "Business documents"];
export const WHEN = ["Just entering for fun", "This week", "This month", "In the next few months"];
export const WHO = ["No", "Realtor", "Attorney or law office", "Title or mortgage", "Car dealership", "Contractor", "Other business owner"];
