// Social posts. Each short link (strattoncollective.org/<key>) opens the normal home page
// and tells the tap alert which post was tapped. `s` is no longer used.
// `card: true` posts are link posts: Facebook reads a preview card (wide image, title) from the short link itself.
// Plain ESM with no imports, because next.config.mjs reads this file too.
export const POSTS = {
  "ac": { label: "It's 96° out there (online notary)", s: "chomp" },
  "rain": { label: "3pm rain? Obviously.", s: "swamp" },
  "gameday": { label: "Game day plans?", s: "later" },
  "stamp": { label: "New lease? New job? New car?", s: "chomp" },
  "hey/newberry": { label: "Hey, Newberry!", s: "swamp" },
  "hey/highsprings": { label: "Hey, High Springs!", s: "later" },
  "hey/alachua": { label: "Hey, Alachua!", s: "chomp" },
  "hey/ocala": { label: "Hey, Ocala!", s: "later" },
  "hey/dunnellon": { label: "Hey, Dunnellon!", s: "swamp" },
  "hey/belleview": { label: "Hey, Belleview!", s: "chomp" },
  "5stars": { label: "Attorney review (branded)", s: "swamp" },
  "ready": { label: "Before your notary appointment (branded)", s: "later" },
  "parking": { label: "Parking downtown? No thanks.", s: "chomp" },
  "cold": { label: "It's 52°, basically a blizzard (online notary)", s: "swamp" },
  "family": { label: "Everyone's home for the holidays", s: "later" },
  "archerroad": { label: "Stuck on Archer Road?", s: "later" },
  "hey/waldo": { label: "Hey, Waldo!", s: "swamp" },
  "hey/hawthorne": { label: "Hey, Hawthorne!", s: "later" },
  "hey/micanopy": { label: "Hey, Micanopy!", s: "chomp" },
  "hey/archer": { label: "Hey, Archer!", s: "chomp" },
  "bedside": { label: "In the hospital? We come to the bedside (branded)", s: "swamp" },
  "hours": { label: "Early bird or night owl, 6am to 10pm (branded)", s: "later" },
  "vin": { label: "Car from out of state? VIN verification (branded)", s: "chomp" },
  "poa": { label: "Power of attorney, signed today (branded)", s: "swamp" },
  "today": { label: "Notarized today, at your door (branded link post)", s: "chomp", card: true, title: "Notarized today, at your door", desc: "Same day mobile notary in Gainesville. Home, office or hospital room. Book in two minutes.", image: "/posts/today-wide.png" },
  "online": { label: "Online notary in minutes (branded link post)", s: "swamp", card: true, title: "Online notary in minutes, from $50", desc: "From your phone or computer, anywhere in Florida. Open 7 days, 6am to 10pm.", image: "/posts/online-wide.png" },
};
// Every post link opens the normal website home page (Nicolette, Dec 10: only the three sticker links,
// /chomp /swamp /later, keep the Gator landing pages; no special landing page for posts).
// via and p ride along so components/PostPing.jsx can send the "Facebook post tap" alert.
export const postDest = (key) => `/?via=fb&p=${encodeURIComponent(key)}`;
