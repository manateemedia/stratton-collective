// Photos are served from Unsplash's CDN (free license, sized on the fly).
// Swap any of these for real photos of Stratton Collective appointments when you have them.
const u = (id) => `https://images.unsplash.com/photo-${id}`;

export const IMG = {
  // Care community and hospital photos (Unsplash, free license; added Dec 16, 2026)
  socialGathering: { src: u("1773227059780-5e865ce7fb13"), alt: "Older adults enjoying a social gathering indoors" },
  coloringActivity: { src: u("1762955911431-4c44c7c3f408"), alt: "Caregiver helping an older couple with a coloring activity" },
  walkerAssist: { src: u("1773227055624-07b515ba87c5"), alt: "Caregiver helping an older woman walk with a walker" },
  knitting: { src: u("1762955913084-96ea3f986468"), alt: "Caregiver and older women knitting together" },
  knittingPair: { src: u("1762955911769-d652ceaa94bb"), alt: "Two older women knitting with a caregiver" },
  laughingTogether: { src: u("1765896387377-e293914d1e69"), alt: "Two women laughing together indoors" },
  gardenFlowers: { src: u("1761839257513-a921710a4291"), alt: "Two women admiring pink flowers in a garden" },
  chessGame: { src: u("1513159446162-54eb8bdaa79b"), alt: "Two older men playing chess" },
  coupleCouch: { src: u("1702648156180-25d8be9c9527"), alt: "Older man and woman talking on a couch" },
  agedHands: { src: u("1569508926450-cd832544c4ae"), alt: "Black and white photo of an older person's hands" },
  restingHand: { src: u("1602152563796-29267eb24c0f"), alt: "A hand resting on white bed linen" },
  wheelchairRoom: { src: u("1685657814797-83706c4e5279"), alt: "A person in a wheelchair in a bright room" },
  parkWheelchair: { src: u("1732194439368-4655fd0ea955"), alt: "A woman in a wheelchair with a companion in a park" },
  rehabWeights: { src: u("1645005513713-9e2b92a687d3"), alt: "Therapist and patient doing a strength exercise with hand weights" },
  hospitalBuilding: { src: u("1586773860418-d37222d8fce3"), alt: "Hospital building under a blue sky" },
  hospitalBuilding2: { src: u("1587351021759-3e566b6af7cc"), alt: "Hospital building exterior on a sunny day" },
  hospitalBuilding3: { src: u("1626315869436-d6781ba69d6e"), alt: "Medical building surrounded by green trees" },
  modernHospital: { src: u("1764885449332-7eb941d53b7e"), alt: "Modern hospital building with trees in front" },
  nicuHallway: { src: u("1517120026326-d87759a7b63b"), alt: "Nurse in blue scrubs walking past an incubator" },
  monitorRoom: { src: u("1614101062781-09a8dfb90dce"), alt: "Hospital room with a bed and a monitor" },
  ivStand: { src: u("1516574187841-cb9cc2ca948b"), alt: "IV bag hanging on a stand by a hospital bed" },
  // Austin spots for the home page "Where in Austin should we meet you?" tiles (Unsplash, found by location search Dec 11, 2026).
  bartonSprings: { src: u("1563828568124-f800803ba13c"), alt: "Barton Springs Pool in Austin on a clear day" },
  zilkerPark: { src: u("1601579112934-17ac2aa86292"), alt: "People on the lawn at Zilker Park with the Austin skyline behind" },
  southCongress: { src: u("1666970722604-0b565bac97f7"), alt: "A street in Austin with cars and buildings" },
  ladyBirdLake: { src: u("1599011906870-ad398945a708"), alt: "Lady Bird Lake with trees and the Austin skyline" },
  texasCapitol: { src: u("1568807697609-e8aacc588ad9"), alt: "The Texas State Capitol behind trees" },
  utTower: { src: u("1641159955665-e6c0ff710205"), alt: "The University of Texas Tower" },
  stampOnDoc: { src: u("1619418602850-35ad20aa1700"), alt: "Notary stamp resting on a signed document" },
  brassSeal: { src: u("1526979887034-612a597add81"), alt: "Brass notary seal embosser" },
  inkStamps: { src: u("1593448806592-409752fd816b"), alt: "Rubber stamps and an ink pad on a desk" },
  sealedSignatures: { src: u("1589330694653-ded6df03f754"), alt: "Signed document with an official red seal" },
  woodStamp: { src: u("1774891937400-b5e32f719fae"), alt: "Notary stamp on a desk" },
  twoWomenSigning: { src: u("1562564055-71e051d33c19"), alt: "Client signing paperwork while the notary watches" },
  manSigning: { src: u("1763729805496-b5dbf7f00c79"), alt: "Man signing a legal document with a pen" },
  penOnPaper: { src: u("1450101499163-c8848c66ca85"), alt: "Person signing a document at a desk" },
  reviewingDocs: { src: u("1775163024488-e88e4a71179f"), alt: "Two people reviewing documents at a table" },
  handshakeDocs: { src: u("1681505531034-8d67054e07f6"), alt: "Handshake over signed contract papers" },
  paperStack: { src: u("1771758249853-415175dc29b9"), alt: "Stack of legal papers and files" },
  businessDoc: { src: u("1758518730327-98070967caab"), alt: "Professional showing a document to a client" },
  writingClose: { src: u("1521791055366-0d553872125f"), alt: "Close up of a hand signing a page" },
  signingTable: { src: u("1603796846097-bee99e4a601f"), alt: "Signing documents at a table" },
  hospitalRoom: { src: u("1512678080530-7760d81faba6"), alt: "Hospital room with bed and visitor couch" },
  hospitalBed: { src: u("1778151270902-cb0ca572f2ee"), alt: "Modern hospital room" },
  hospitalLobby: { src: u("1519494026892-80bbd2d6fd0d"), alt: "Hospital lobby reception" },
  holdingHands: { src: u("1584515933487-779824d29309"), alt: "Holding the hand of an older family member" },
  seniorCouple: { src: u("1761839257647-df30867afd54"), alt: "Smiling older couple sitting together" },
  houseKeys: { src: u("1759428679273-11d914866394"), alt: "Hand holding house keys at a closing" },
  houseModel: { src: u("1560518883-ce09059eeffa"), alt: "Small house model and keys on a table" },
  houseBlueprint: { src: u("1560520653-9e0e4c89eb11"), alt: "House model on mortgage paperwork" },
  mortgageDocs: { src: u("1562654501-a0ccc0fc3fb1"), alt: "Mortgage documents on a desk" },
  passport: { src: u("1581553673739-c4906b5d0de8"), alt: "Open passport with travel stamps" },
  passportStamps: { src: u("1764625239088-50a840a1353b"), alt: "Passport pages with official stamps" },
  videoCall: { src: u("1612831455359-970e23a1e4e9"), alt: "Person on a video call on a laptop" },
  laptopCall: { src: u("1588196749597-9ff075ee6b5b"), alt: "Laptop open to a video meeting" },
  lastWill: { src: u("1528752477378-485b46bedcde"), alt: "Last will and testament document" },
  fountainPen: { src: u("1455390582262-044cdead277a"), alt: "Fountain pen signing on paper" },
  livingRoom: { src: u("1554995207-c18c203602cb"), alt: "Bright living room with a couch and coffee table" },
  officeMeeting: { src: u("1517048676732-d65bc937f952"), alt: "Coworkers around a table with papers at the office" },
  cafeTable: { src: u("1542372147193-a7aca54189cd"), alt: "Coffee shop table with a coffee and pastry" },
  parkingLot: { src: u("1636241166300-b801e6ddc0f4"), alt: "Parking lot with cars" },
  construction: { src: u("1504307651254-35680f356dfd"), alt: "Construction crew working on a building site" },
  carDealer: { src: u("1503376780353-7e6692767b70"), alt: "New car driving on the highway" },
  courthouse: { src: u("1773433392027-2dff23126d86"), alt: "Neoclassical courthouse columns" },
};

// Build a sized CDN URL
export const img = (image, w = 1200, h) =>
  `${image.src}?auto=format&fit=crop&crop=entropy&q=70&w=${w}${h ? `&h=${h}` : ""}`;

export const srcSet = (image, ratio) =>
  [480, 800, 1200, 1600].map((w) => `${img(image, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(", ");

// Old Florida landscape keys now point to generic photos.
IMG.centuryTower = IMG.officeMeeting;
IMG.ufBuilding = IMG.officeMeeting;
IMG.paynesPrairie = IMG.houseKeys;
IMG.springsOaks = IMG.livingRoom;
IMG.marshGazebo = IMG.cafeTable;
