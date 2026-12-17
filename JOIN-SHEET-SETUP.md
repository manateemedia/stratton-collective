# Notary team applications to Google Sheet (/join)

The /join form emails every application to info@ right away (no setup needed once live).
To also fill the Google Sheet, the sheet needs this small script, one time (about 3 minutes):

1. Open the sheet "ATX Notary team: notary applications" in Google Drive.
2. Extensions > Apps Script. Delete what is there and paste everything in the code block below. Save.
3. In the function menu at the top pick `setup`, press Run, and allow access (Advanced > Go to project > Allow).
   This makes the tabs: All notaries, one tab per service area, and Online notaries (statewide).
4. Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone. Deploy. Copy the Web app URL.
5. Vercel > project theatxnotary > Settings > Environment Variables: add `JOIN_SHEET_WEBHOOK` (Production)
   with the value: the Web app URL followed by `?key=HqQA0_P1rN2r05OmCCfB7fvr`. Then redeploy.

Headshots are saved in a Drive folder "ATX Notary team headshots" and linked in the Headshot column.
Background check copies are NOT put in Drive or the sheet; they only come as an email attachment.

```javascript
const KEY = "HqQA0_P1rN2r05OmCCfB7fvr";
const AREAS = ["Travis County", "Williamson County", "Hays County", "Bastrop County", "Caldwell County",
  "Houston area", "Dallas-Fort Worth area", "San Antonio area", "Other Texas"];
const ALL = "All notaries", ONLINE = "Online notaries (statewide)", FOLDER = "ATX Notary team headshots";

function setup() {
  const ss = SpreadsheetApp.getActive();
  if (!ss.getSheetByName(ALL)) ss.getSheets()[0].setName(ALL);
  const all = ss.getSheetByName(ALL);
  const headers = all.getRange(1, 1, 1, all.getLastColumn()).getValues()[0];
  all.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#262f6b").setFontColor("#ffffff");
  all.setFrozenRows(1);
  [...AREAS, ONLINE].forEach((n) => tab_(ss, n, headers));
}

function tab_(ss, name, headers) {
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#262f6b").setFontColor("#ffffff");
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if ((e.parameter || {}).key !== KEY) return out_({ ok: false, error: "bad key" });
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const row = d.row.slice();
    if (d.photo && d.photo.b64) {
      const it = DriveApp.getFoldersByName(FOLDER);
      const folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
      const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.photo.b64), d.photo.mime, d.photo.name));
      row[d.photoCol] = file.getUrl();
    }
    const ss = SpreadsheetApp.getActive();
    const tabs = [ALL, ...d.areas];
    if (d.online) tabs.push(d.onlineTab || ONLINE);
    tabs.forEach((n) => tab_(ss, n, d.headers).appendRow(row.map((v) => (typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v))));
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
```
