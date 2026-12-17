"use client";
import { useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { SITE } from "@/lib/site";
import "./account-form.css";

const ACCEPT = ".pdf,.jpg,.jpeg,.png,.heic,.heif,.webp,.doc,.docx";
const MAX = 30 * 1024 * 1024;
const safe = (n) => n.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/-+/g, "-").slice(-80) || "document";

export default function DocumentUpload({ kind: initialKind = "" }) {
  const t0 = useRef(Date.now());
  const [f, setF] = useState({ name: "", email: "", phone: "", kind: initialKind, when: "", signers: "1", notes: "", zq_hp_field: "" });
  const [files, setFiles] = useState([]);
  const [later, setLater] = useState(false);
  const [progress, setProgress] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [msg, setMsg] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function pick(e) {
    const list = [...e.target.files];
    const big = list.find((x) => x.size > MAX);
    if (big) { setMsg(`"${big.name}" is over 30 MB. Email it to ${SITE.email} instead, or upload a smaller scan.`); return; }
    setMsg("");
    setFiles((old) => [...old, ...list].slice(0, 15));
    e.target.value = "";
  }

  async function submit(e) {
    e.preventDefault();
    if (!files.length && !later) { setMsg("Add your documents, or check the box to send them later."); return; }
    setState("sending"); setMsg("");
    try {
      const done = [];
      for (const [i, file] of files.entries()) {
        const blob = await upload(`client-documents/${safe(file.name)}`, file, {
          access: "private",
          handleUploadUrl: "/api/upload-token",
          onUploadProgress: (p) => setProgress((o) => ({ ...o, [i]: Math.round(p.percentage) })),
        });
        done.push({ pathname: blob.pathname, name: file.name, size: file.size });
      }
      const r = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, later, files: done, ms: Date.now() - t0.current }),
      });
      if (!r.ok) throw new Error("send");
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="fa-done" role="status">
        <h2>{files.length ? "Got your documents" : "Got your request"}</h2>
        <p>{files.length ? `Thanks, ${f.name.split(" ")[0]}. We received ${files.length} file${files.length > 1 ? "s" : ""} and your notary will review ${files.length > 1 ? "them" : "it"} before your appointment.` : "Thanks. When your documents are ready, come back to this page or reply to our confirmation email with them attached."} We sent a confirmation to {f.email}.</p>
        <p>Questions? Call or text <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
      </div>
    );
  }

  const sending = state === "sending";
  return (
    <form className="fa-form" onSubmit={submit}>
      <fieldset>
        <legend>About you</legend>
        <div className="fa-grid">
          <label>Full name<input required autoComplete="name" value={f.name} onChange={set("name")} /></label>
          <label>Email<input required type="email" autoComplete="email" value={f.email} onChange={set("email")} /></label>
          <label>Phone<input type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Your signing</legend>
        <div className="fa-grid">
          <label>Type of signing
            <select required value={f.kind} onChange={set("kind")}>
              <option value="">Choose</option>
              <option>Online notary</option>
              <option>In-person mobile notary</option>
            </select>
          </label>
          <label>Appointment date and time (if booked)<input placeholder="Example: Fri Dec 5, 2pm" value={f.when} onChange={set("when")} /></label>
          <label>How many people are signing?<input inputMode="numeric" value={f.signers} onChange={set("signers")} /></label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Your documents</legend>
        <label className="btn btn-line" style={{ display: "inline-flex", flexDirection: "row", width: "auto", cursor: "pointer", marginBottom: 12 }}>
          Choose files
          <input type="file" multiple accept={ACCEPT} onChange={pick} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} disabled={sending} />
        </label>
        <p className="fa-note">PDF, Word or photos of each page. Up to 15 files, 30 MB each. Please don&rsquo;t sign anything before the appointment.</p>
        {files.length > 0 && (
          <ul style={{ listStyle: "none", padding: 0, margin: "14px 0" }}>
            {files.map((x, i) => (
              <li key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span style={{ overflowWrap: "anywhere" }}>{x.name} <span className="muted small">{(x.size / 1024 / 1024).toFixed(1)} MB</span></span>
                {sending ? <span className="small">{progress[i] ?? 0}%</span> : <button type="button" className="small" onClick={() => setFiles(files.filter((_, j) => j !== i))} style={{ background: "none", border: 0, color: "var(--seal)", cursor: "pointer" }}>Remove</button>}
              </li>
            ))}
          </ul>
        )}
        <label className="fa-consent"><input type="checkbox" checked={later} onChange={(e) => setLater(e.target.checked)} /> I don&rsquo;t have my documents yet. I&rsquo;ll send them later.</label>
        <label className="fa-full">Anything else we should know?<textarea rows={4} value={f.notes} onChange={set("notes")} placeholder="Example: the bank needs a witness, or the signer is in the hospital" /></label>
      </fieldset>
      <input className="fa-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.zq_hp_field} onChange={set("zq_hp_field")} />
      {msg && <p className="fa-error" role="alert">{msg}</p>}
      {state === "error" && <p className="fa-error" role="alert">Something went wrong sending your documents. Please email them to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>}
      <button type="submit" className="btn btn-ink fa-submit" disabled={sending}>{sending ? "Sending…" : files.length ? "Send my documents" : "Send"}</button>
    </form>
  );
}
