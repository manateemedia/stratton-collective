"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { JobsPanel } from "@/components/jobs/JobsUI";

const post = (url, body) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });

function waited(from, now) {
  const mins = Math.max(0, Math.round((new Date(now) - new Date(from)) / 60000));
  return mins < 1 ? "just now" : mins < 60 ? `${mins} min ago` : `${Math.floor(mins / 60)} hr ${mins % 60} min ago`;
}

const STATUS_LABEL = { waiting: "Waiting for you", started: "In session", completed: "Done", no_show: "No show", expired: "Expired", terminated: "Ended" };

export function PortalLogin() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    const f = new FormData(e.currentTarget);
    const res = await post("/api/portal/login", { email: f.get("email"), password: f.get("password") });
    if (res.ok) { window.location.reload(); return; }
    setError((await res.json().catch(() => ({}))).error || "Could not sign in.");
    setBusy(false);
  }
  return (
    <form className="connect-card connect-form portal-narrow" onSubmit={submit}>
      <h1 className="portal-h">Notary portal</h1>
      <label>Email<input name="email" type="email" required autoComplete="username" /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn btn-ink" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

export default function Portal({ initialName }) {
  const [data, setData] = useState(null);
  const [lost, setLost] = useState(false);
  const seen = useRef(null);
  const audio = useRef(null);

  const chime = useCallback(() => {
    try {
      const ctx = audio.current || (audio.current = new (window.AudioContext || window.webkitAudioContext)());
      [880, 1175].forEach((freq, i) => {
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.frequency.value = freq; o.connect(g); g.connect(ctx.destination);
        const t = ctx.currentTime + i * 0.22;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.start(t); o.stop(t + 0.42);
      });
    } catch {}
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/portal/queue", { cache: "no-store" });
      if (res.status === 401) { window.location.reload(); return; }
      const d = await res.json();
      const mineWaiting = d.sessions.filter((s) => s.mine && s.status === "waiting").map((s) => s.id);
      if (seen.current && mineWaiting.some((id) => !seen.current.has(id))) {
        chime();
        document.title = "New client waiting";
      }
      seen.current = new Set(mineWaiting);
      if (!mineWaiting.length) document.title = "Notary portal";
      setData(d); setLost(false);
    } catch { setLost(true); }
  }, [chime]);

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [load]);

  async function setOnline(online) {
    if (online) chime(); // also unlocks sound in the browser
    await post("/api/portal/status", { online });
    load();
  }
  async function close(id, action) {
    await post("/api/portal/queue", { id, action });
    load();
  }
  async function signOut() {
    await post("/api/portal/logout");
    window.location.reload();
  }

  const me = data?.me;
  const open = data?.sessions.filter((s) => s.status === "waiting" || s.status === "started") || [];
  const past = data?.sessions.filter((s) => !(s.status === "waiting" || s.status === "started")) || [];

  return (
    <div className="portal">
      <div className="portal-top">
        <div>
          <h1 className="portal-h">Notary portal</h1>
          <p className="muted">{me?.name || initialName}{me ? ` · ${me.states.split(",").join(" and ")} clients` : ""}</p>
        </div>
        <button className="btn btn-line" onClick={signOut}>Sign out</button>
      </div>

      <JobsPanel />

      <h2 className="portal-sub">Online notarizations</h2>
      {data?.testMode && <p className="portal-note">Test mode: BlueNotary is not connected yet, so sessions here are practice only.</p>}
      {lost && <p className="form-error" role="alert">Connection lost. Trying again…</p>}

      <div className={`portal-switch ${me?.online ? "is-on" : ""}`}>
        <div>
          <p className="portal-switch-h"><span className={`dot ${me?.online ? "dot-on" : "dot-off"}`} aria-hidden="true" />{me?.online ? "You are online" : "You are offline"}</p>
          <p className="muted small">{me?.online ? "Clients can connect to you right now. Keep this tab open." : "Clients see that no notary is available."}</p>
        </div>
        <button className={`btn ${me?.online ? "btn-line" : "btn-call"}`} onClick={() => setOnline(!me?.online)} disabled={!me}>
          {me?.online ? "Go offline" : "Go online"}
        </button>
      </div>

      <h2 className="portal-sub">Clients waiting ({open.length})</h2>
      {!open.length && <p className="muted">No one is waiting. New clients show up here with a sound.</p>}
      <ul className="portal-list">
        {open.map((s) => (
          <li key={s.id} className={`portal-item ${s.mine ? "is-mine" : ""}`}>
            <div className="portal-item-main">
              <p className="portal-name">{s.first_name} {s.last_name} <span className="tag">{s.state}</span> <span className="tag tag-soft">{s.site}</span></p>
              <p>{s.doc_type || "Document"} · {s.doc_name}</p>
              <p className="muted small">{s.phone} · {s.email} · started {waited(s.created_at, data.now)}</p>
              {s.notes && <p className="small">Note: {s.notes}</p>}
              <p className="small"><strong>{STATUS_LABEL[s.status] || s.status}</strong>{s.mine ? "" : ` · assigned to ${s.notary_name || "another notary"}`}</p>
            </div>
            {s.mine && (
              <div className="portal-actions">
                <a className="btn btn-call" href={data.joinUrl} target="_blank" rel="noopener noreferrer">Join session</a>
                <button className="btn btn-line" onClick={() => close(s.id, "done")}>Mark done</button>
                <button className="link-btn" onClick={() => close(s.id, "no_show")}>Client did not show</button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {past.length > 0 && (
        <>
          <h2 className="portal-sub">Earlier today</h2>
          <ul className="portal-list portal-past">
            {past.map((s) => (
              <li key={s.id} className="portal-item">
                <p>{s.first_name} {s.last_name} · {s.doc_type || "Document"} · {STATUS_LABEL[s.status] || s.status} · {s.notary_name || ""} <span className="tag">{s.state}</span></p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
