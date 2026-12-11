// Social posts that link to the sticker landing page. Each short link (strattoncollective.org/<key>) opens /book
// and tells the scan alert which post was tapped. `s` picks the landing page look. Every post uses "brand" (the regular Stratton Collective look), per Nicolette Dec 10: only the three sticker links (/chomp, /swamp, /later) keep the Gator landing pages.
// `card: true` posts are link posts: Facebook reads a preview card (wide image, title) from the short link itself.
// Plain ESM with no imports, because next.config.mjs reads this file too.
export const POSTS = {
  "ac": { label: "It's 96° out there (online notary)", s: "brand" },
  "rain": { label: "3pm rain? Obviously.", s: "brand" },
  "gameday": { label: "Game day plans?", s: "brand" },
  "stamp": { label: "New lease? New job? New car?", s: "brand" },
  "hey/newberry": { label: "Hey, Newberry!", s: "brand" },
  "hey/highsprings": { label: "Hey, High Springs!", s: "brand" },
  "hey/alachua": { label: "Hey, Alachua!", s: "brand" },
  "hey/ocala": { label: "Hey, Ocala!", s: "brand" },
  "hey/dunnellon": { label: "Hey, Dunnellon!", s: "brand" },
  "hey/belleview": { label: "Hey, Belleview!", s: "brand" },
  "5stars": { label: "Attorney review (branded)", s: "brand" },
  "ready": { label: "Before your notary appointment (branded)", s: "brand" },
  "parking": { label: "Parking downtown? No thanks.", s: "brand" },
  "cold": { label: "It's 52°, basically a blizzard (online notary)", s: "brand" },
  "family": { label: "Everyone's home for the holidays", s: "brand" },
  "archerroad": { label: "Stuck on Archer Road?", s: "brand" },
  "hey/waldo": { label: "Hey, Waldo!", s: "brand" },
  "hey/hawthorne": { label: "Hey, Hawthorne!", s: "brand" },
  "hey/micanopy": { label: "Hey, Micanopy!", s: "brand" },
  "hey/archer": { label: "Hey, Archer!", s: "brand" },
  "bedside": { label: "In the hospital? We come to the bedside (branded)", s: "brand" },
  "hours": { label: "Early bird or night owl, 6am to 10pm (branded)", s: "brand" },
  "vin": { label: "Car from out of state? VIN verification (branded)", s: "brand" },
  "poa": { label: "Power of attorney, signed today (branded)", s: "brand" },
  "today": { label: "Notarized today, at your door (branded link post)", s: "brand", card: true, title: "Notarized today, at your door", desc: "Same day mobile notary in Gainesville. Home, office or hospital room. Book in two minutes.", image: "/posts/today-wide.png" },
  "online": { label: "Online notary in minutes (branded link post)", s: "brand", card: true, title: "Online notary in minutes, from $50", desc: "From your phone or computer, anywhere in Florida. Open 7 days, 6am to 10pm.", image: "/posts/online-wide.png" },
};
export const postDest = (key) => `/book?s=${POSTS[key].s}&via=fb&p=${encodeURIComponent(key)}`;
