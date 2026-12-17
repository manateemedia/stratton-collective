// "Join our notary team" application (/join). Shared by the form (components/JoinForm.jsx),
// the API route (app/api/join/route.js) and the Google Sheet script (JOIN-SHEET-SETUP.md).
// Change an option here and the form, the email and the sheet all follow.

// Each area becomes its own tab in the Google Sheet. Keep the names short: they are tab names.
export const JOIN_AREAS = [
  { group: "Austin area counties", items: ["Travis County", "Williamson County", "Hays County", "Bastrop County", "Caldwell County"] },
  { group: "Other parts of Texas", items: ["Houston area", "Dallas-Fort Worth area", "San Antonio area", "Other Texas"] },
];
export const ALL_AREAS = JOIN_AREAS.flatMap((g) => g.items);
export const ONLINE_TAB = "Online notaries (statewide)";

export const WORK_TYPES = ["Mobile only", "Online only", "Mobile and online"];
export const doesMobile = (w) => w === "Mobile only" || w === "Mobile and online";
export const doesOnline = (w) => w === "Online only" || w === "Mobile and online";

export const RON_STATUS = ["Yes, I have a Texas online notary commission", "I applied and I'm waiting", "No, not yet"];
export const RON_PLATFORMS = ["BlueNotary", "Proof (Notarize)", "NotaryCam", "DocVerify", "OneNotary", "eNotaryLog", "Other"];
export const TRAVEL = ["Up to 10 miles", "Up to 25 miles", "Up to 50 miles", "Anywhere in my areas"];
export const PLACES = ["Homes and offices", "Coffee shops and public spots", "Hospitals", "Nursing homes and assisted living", "Jails and prisons", "Loan signings"];
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const TIMES = ["Early morning (6 to 9am)", "Daytime (9am to 5pm)", "Evenings (5 to 9pm)", "Late night (after 9pm)"];
export const RUSH = ["Yes, send me rush jobs", "Sometimes", "No, scheduled jobs only"];
export const NNA = ["Yes, current", "Yes, but it lapsed", "No"];
export const CERTS = ["Loan Signing System", "Notary2Pro", "Other signing agent course", "Apostille experience", "I-9 authorized representative", "Real estate or title background"];
export const BG_WHEN = ["Within the last 12 months", "1 to 2 years ago", "More than 2 years ago", "Never had one"];
export const BG_BY = ["NNA", "Sterling", "First Advantage", "Other"];
export const BG_COPY = ["Yes, I'll upload it now", "Yes, I'll email it later", "No"];
export const EO = ["Yes", "No", "Getting it soon"];
export const YEARS = ["Less than 1 year", "1 to 3 years", "3 to 5 years", "5+ years"];
export const SIGNINGS = ["None yet", "1 to 50", "50 to 250", "250+"];
export const GEAR = ["Reliable car", "Laser printer (dual tray)", "Scanner", "Smartphone", "Computer with webcam", "Notary journal"];
export const LISTING = ["Yes, show my photo and first name on the website", "No, keep my photo private (team use only)"];
export const HEARD = ["Facebook", "Google", "NNA or a notary group", "Indeed or a job site", "A friend", "Other"];

// Column order in the Google Sheet. key = field name sent by the form. Status and Notes are for Nicolette to fill in.
export const SHEET_COLUMNS = [
  ["submitted", "Submitted"], ["status", "Status"], ["first", "First name"], ["last", "Last name"], ["phone", "Phone"], ["email", "Email"],
  ["home", "Home city or ZIP"], ["work", "Mobile or online"], ["areas", "Service areas"], ["towns", "Towns they cover"], ["travel", "Travel"],
  ["places", "Places OK"], ["days", "Days"], ["times", "Times"], ["rush", "Same day / rush"],
  ["notaryId", "TX notary ID"], ["expires", "Commission expires"], ["ron", "Online commission"], ["platforms", "Online platforms"],
  ["nna", "NNA certified"], ["certs", "Other certifications"], ["bgWhen", "Last background check"], ["bgBy", "Background check by"], ["bgCopy", "Has copy"],
  ["eo", "E&O insurance"], ["eoAmount", "E&O amount"], ["years", "Years as notary"], ["signings", "Loan signings done"], ["languages", "Languages"],
  ["gear", "Equipment"], ["photo", "Headshot"], ["listing", "Website listing OK"], ["heard", "Heard about us"], ["notes", "Their notes"], ["ourNotes", "Our notes"],
];
