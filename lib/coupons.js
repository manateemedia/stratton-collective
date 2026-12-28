// Coupon codes for the last question of the booking quiz (components/ChatQuiz.jsx). Nothing is charged or discounted
// automatically: the code shows on the lead email and the Calendly booking, and we take it off the final invoice by hand.
// also: other spellings that count as the same code. Spaces, dashes and capitals never matter.
export const COUPONS = {
  BARENUTRITION: { off: "10%", also: ["BARE", "BPN"], note: "Nick Bare gets 10%" },
};

export function matchCoupon(raw) {
  const c = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return Object.keys(COUPONS).find((k) => k === c || COUPONS[k].also.includes(c)) || "";
}
