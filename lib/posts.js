// Social posts that link to the sticker landing page. Each short link (strattoncollective.org/<key>) opens /book
// and tells the scan alert which post was tapped. `s` picks which Gator look the landing page shows.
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
  "today": { label: "Notarized today, at your door (branded link post)", s: "chomp", card: true, title: "Notarized today, at your door", desc: "Same day mobile notary in Gainesville. Home, office or hospital room. Book in two minutes.", image: "/posts/today-wide.png" },
  "online": { label: "Online notary in minutes (branded link post)", s: "swamp", card: true, title: "Online notary in minutes, from $50", desc: "From your phone or computer, anywhere in Florida. Open 7 days, 6am to 10pm.", image: "/posts/online-wide.png" },
};
export const postDest = (key) => `/book?s=${POSTS[key].s}&via=fb&p=${encodeURIComponent(key)}`;
