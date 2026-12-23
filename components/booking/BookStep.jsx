"use client";
import { useState } from "react";
import TimePicker from "./TimePicker";
import PayBox from "./PayBox";
import { call } from "./api";

// Last step of the quiz: pick a time, pay the booking fee, booked. Used instead of Calendly when site.own is on.
export default function BookStep({ site, lead, answers, onEvent, onScroll }) {
  const [time, setTime] = useState(null);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [n, setN] = useState(0);
  const pick = async (start, label) => {
    setBusy(true); setErr("");
    onEvent("chat_time_picked");
    const r = await call("book", { ...answers, id: lead, start });
    setBusy(false);
    if (r.error) { setErr(r.error); setN(n + 1); return; }
    setTime(label); setToken(r.token); setTimeout(onScroll, 60);
  };
  if (done) return (
    <div className="bk-done"><b>You&apos;re booked! 🎉</b><span>{time}</span><p>We&apos;ll send your final price to confirm, then your notary&apos;s name.</p><a className="bk-btn" href={`/b/${token}`}>See my appointment</a></div>
  );
  return (
    <>
      {!token && <TimePicker kind={answers.kind} start={answers.when} phone={site.phone} phoneHref={site.phoneHref} onPick={pick} busy={busy} refresh={n} onReady={onScroll} />}
      {err && <p className="bk-err" role="alert">{err}</p>}
      {token && <div className="bk-chosen"><span><small>Your time</small><b>{time}</b></span><button type="button" onClick={() => { setToken(""); setN(n + 1); }}>Change</button></div>}
      {token && <PayBox key={token + time} token={token} what="deposit" consent={site.consent} onPaid={() => { setDone(true); onEvent("chat_booked"); setTimeout(onScroll, 60); }} />}
      {token && <p className="cq-fine">We&apos;re keeping this time for you for 30 minutes.</p>}
    </>
  );
}
