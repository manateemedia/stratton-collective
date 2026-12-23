import { clean } from "./http";
// Trims and limits everything that comes from a form.
export const answers = (b) => ({
  kind: ["mobile", "online"].includes(b.kind) ? b.kind : "", name: clean(b.name, 80), email: clean(b.email, 254), phone: clean(b.phone, 40), doc: clean(b.doc, 300), pages: clean(b.pages, 40),
  printed: clean(b.printed, 80), witnesses: clean(b.witnesses, 120), signers: clean(b.signers, 20), address: b.kind === "online" ? "" : clean(b.address, 300), when_pref: clean(b.when, 40), notes: clean(b.notes, 1000), page: clean(b.page, 200),
});
export const goodId = (v) => /^[a-f0-9-]{36}$/.test(String(v || ""));
