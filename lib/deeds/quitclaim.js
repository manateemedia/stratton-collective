// Florida quitclaim deed, following the statutory form in s. 689.025, Florida Statutes, laid out to meet
// the recording rules in s. 695.26 (3 x 3 inch blank space top right of page 1, preparer name and address,
// printed names under signatures, witness names and addresses).
// IMPORTANT: check FORM wording word for word against the current statute before the first real deed goes out.
import { PDFDocument, StandardFonts, rgb, degrees } from "pdf-lib";
import { TINOS, TINOS_BOLD } from "./fonts.js";

export const PREPARER = {
  name: "Tara Lindberg",
  company: "Stratton Collective",
  address: "8219 West Trotter Lane, Homosassa, Florida 34446",
};

// Customer text goes in exactly as typed. Only characters the PDF font cannot draw are swapped.
const safe = (s) => String(s ?? "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/\r/g, "").replace(/[^\x09\x0A\x20-\x7E\xA0-\xFF]/g, "?");
const people = (list) => list.map((p) => `${p.name}, whose post-office address is ${p.address}`).join("; and ");

const W = 612, H = 792, M = 72;

// Works out where every line goes. Returns pages of { t, x, y, size, bold } so the same layout can be drawn
// as real text (final copy) or painted into a flat picture (draft).
async function layout(d) {
  const tmp = await PDFDocument.create();
  const font = await tmp.embedFont(StandardFonts.TimesRoman);
  const bold = await tmp.embedFont(StandardFonts.TimesRomanBold);
  const size = 12, lead = 16;
  const pages = [];
  let ops, y;
  const newPage = () => { ops = []; pages.push(ops); y = H - M; };
  const need = (h) => { if (y - h < M) newPage(); };
  const text = (t, o = {}) => {
    const f = o.bold ? bold : font, s = o.size || size, maxW = (o.width || W - 2 * M);
    for (const para of safe(t).split("\n")) {
      let line = "";
      const flush = () => { need(lead); ops.push({ t: line, x: o.x || M, y, size: s, bold: !!o.bold }); y -= lead; line = ""; };
      for (const w of para.split(/\s+/)) {
        const test = line ? `${line} ${w}` : w;
        if (f.widthOfTextAtSize(test, s) > maxW && line) flush();
        line = line ? `${line} ${w}` : w;
      }
      flush();
    }
    y -= o.gap ?? 8;
  };

  newPage();
  // Page 1: keep the top right 3 x 3 inches clear for the clerk. Preparer block sits to its left.
  const leftW = W - 2 * M - 216;
  text(`Prepared by:\n${PREPARER.name}\n${PREPARER.company}\n${PREPARER.address}`, { width: leftW, size: 10, gap: 6 });
  text(`Return to:\n${d.returnName}\n${d.returnAddress}`, { width: leftW, size: 10, gap: 6 });
  text(`Parcel Identification Number: ${d.parcel || "________________"}`, { width: leftW, size: 10 });
  y = Math.min(y, H - M - 216 - 10);

  const title = "Quitclaim Deed";
  ops.push({ t: title, x: (W - bold.widthOfTextAtSize(title, 16)) / 2, y, size: 16, bold: true }); y -= 30;

  const many = d.grantors.length > 1;
  text(`This Quitclaim Deed, executed this ${d.execDate || "_____ day of _______________, 20____"}, by first party, Grantor ${people(d.grantors)}, to second party, Grantee ${people(d.grantees)}${d.vesting ? `, ${d.vesting}` : ""}.`, { gap: 12 });
  text(`Witnesseth, that the said first party, for the sum of $${d.consideration}, and other good and valuable consideration paid by the second party, the receipt whereof is hereby acknowledged, does hereby remise, release, and quitclaim unto the said second party forever, all the right, title, interest, claim, and demand which the said first party has in and to the following described parcel of land, and all improvements and appurtenances thereto, in ${d.county} County, Florida:`, { gap: 12 });
  text(d.legal || "[LEGAL DESCRIPTION TO BE TYPED FROM THE CUSTOMER'S PHOTO]", { x: M + 18, width: W - 2 * M - 36, gap: 14 });
  text(`In Witness Whereof, the said first party has signed and sealed these presents the day and year first above written.`, { gap: 18 });
  text("Signed, sealed and delivered in the presence of:", { gap: 14 });

  const line = "______________________________________";
  for (const n of [1, 2]) {
    need(110);
    text(`${line}\nWitness ${n} signature\n\n${line}\nWitness ${n} printed name\n\n${line}\n${line}\nWitness ${n} post-office address`, { size: 10, gap: 16 });
  }
  for (const g of d.grantors) {
    need(70);
    text(g.agent ? `${line}\nGrantor signature\n${g.name}, by ${g.agent}, as attorney-in-fact\n${g.address}` : `${line}\nGrantor signature\n${g.name}\n${g.address}`, { size: 11, gap: 18 });
  }
  need(210);
  text("STATE OF FLORIDA\nCOUNTY OF ____________________", { gap: 10 });
  text(`The foregoing instrument was acknowledged before me by means of [  ] physical presence or [  ] online notarization, this _____ day of _______________, 20____, by ${d.grantors.map((g) => (g.agent ? `${g.agent} as attorney-in-fact on behalf of ${g.name}` : g.name)).join(" and ")}, who ${many ? "are" : "is"} [  ] personally known to me or [  ] ${many ? "have" : "has"} produced ______________________________ as identification.`, { gap: 26 });
  text(`${line}\nSignature of Notary Public, State of Florida\n\n${line}\nName of Notary typed, printed or stamped\n\nMy commission expires: _______________`, { size: 10 });
  pages.forEach((p, i) => p.push({ t: `Page ${i + 1} of ${pages.length}`, x: W / 2 - 24, y: 36, size: 9, bold: false }));
  return pages;
}

const NOTICE = "DRAFT. Not valid for signing or recording. Balance due before the final copy is released.";

// Draft as flat pictures: the words and the watermark are one image, so the watermark cannot be lifted off
// and the text cannot be selected or copied.
async function rasterDraft(pages) {
  const { createCanvas, GlobalFonts } = await import("@napi-rs/canvas");
  if (!GlobalFonts.has("DeedSerif")) {
    GlobalFonts.register(Buffer.from(TINOS, "base64"), "DeedSerif");
    GlobalFonts.register(Buffer.from(TINOS_BOLD, "base64"), "DeedSerifBold");
  }
  const S = 1.5;
  const pdf = await PDFDocument.create();
  for (const ops of pages) {
    const c = createCanvas(W * S, H * S);
    const x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
    const mark = (alpha) => {
      x.save(); x.translate(c.width / 2, c.height / 2); x.rotate(-Math.PI / 5); x.textAlign = "center";
      x.fillStyle = `rgba(190,30,30,${alpha})`;
      x.font = `${150 * S}px DeedSerifBold`;
      for (const dy of [-330, 0, 330]) x.fillText("DRAFT", 0, dy * S);
      x.font = `${13 * S}px DeedSerifBold`;
      for (let r = -9; r <= 9; r++) x.fillText("DRAFT  ·  NOT VALID  ·  STRATTON COLLECTIVE  ·  ".repeat(6), (r % 2) * 60 * S, r * 58 * S + 40 * S);
      x.restore();
    };
    mark(0.16);
    x.fillStyle = "#111"; x.textAlign = "left";
    for (const o of ops) { x.font = `${o.size * S}px ${o.bold ? "DeedSerifBold" : "DeedSerif"}`; x.fillText(o.t, o.x * S, (H - o.y) * S); }
    mark(0.1);
    x.fillStyle = "rgb(150,25,25)"; x.font = `${8.5 * S}px DeedSerifBold`; x.fillText(NOTICE, M * S, (H - 52) * S);
    const jpg = await pdf.embedJpg(c.toBuffer("image/jpeg", 62));
    pdf.addPage([W, H]).drawImage(jpg, { x: 0, y: 0, width: W, height: H });
  }
  return pdf.save();
}

export async function quitclaimPdf(d, { draft = true } = {}) {
  const pages = await layout(d);
  if (draft) {
    try { return await rasterDraft(pages); } catch (e) { console.error("Draft image render failed, falling back to text draft", e?.message); }
  }
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.TimesRoman);
  const bold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  for (const ops of pages) {
    const p = pdf.addPage([W, H]);
    for (const o of ops) p.drawText(o.t, { x: o.x, y: o.y, size: o.size, font: o.bold ? bold : font });
    if (draft) {
      for (const yy of [560, 260]) p.drawText("DRAFT", { x: 110, y: yy - 150, size: 130, font: bold, color: rgb(0.75, 0.1, 0.1), opacity: 0.22, rotate: degrees(35) });
      p.drawText(NOTICE, { x: M, y: 52, size: 8.5, font: bold, color: rgb(0.6, 0.1, 0.1) });
    }
  }
  return pdf.save();
}
