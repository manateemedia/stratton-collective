"use client";
import { useEffect, useState } from "react";
import { call } from "./api";

// Our own calendar: a row of days, then that day's open times. Times come from the server, which checks them again on booking.
export default function TimePicker({ kind, token, start = "", phone, phoneHref, onPick, busy, refresh = 0, onReady }) {
  const [days, setDays] = useState(null);
  const [date, setDate] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    let on = true;
    call("slots", { kind, token }).then((r) => {
      if (!on) return;
      if (r.error) return setErr(r.error);
      setDays(r.days); if (onReady) setTimeout(onReady, 60);
      const want = start === "Tomorrow" ? r.days[1] : r.days[0];
      setDate((d) => d || (want?.slots.length || start === "Today" ? want : r.days.find((x) => x.slots.length) || want).date);
    });
    return () => { on = false; };
  }, [kind, token, refresh]);
  if (err) return <p className="bk-err">{err} You can also call <a href={phoneHref}>{phone}</a>.</p>;
  if (!days) return <p className="bk-wait">Finding open times…</p>;
  const day = days.find((d) => d.date === date) || days[0];
  const parts = [["Morning", (h) => h < 12], ["Afternoon", (h) => h >= 12 && h < 17], ["Evening", (h) => h >= 17]].map(([n, f]) => [n, day.slots.filter((s) => f(hour(s.label)))]).filter((p) => p[1].length);
  return (
    <div className="bk-pick">
      <div className="bk-days" role="group" aria-label="Pick a day">
        {days.map((d) => <button type="button" key={d.date} className={d.date === day.date ? "on" : ""} aria-pressed={d.date === day.date} disabled={!d.slots.length && d.name !== "Today"} onClick={() => setDate(d.date)}><b>{d.name}</b><span>{d.day}</span></button>)}
      </div>
      {!day.slots.length && <p className="bk-none">{day.name === "Today" ? "No times left to book online today." : "No open times that day."} Pick another day, or call us.</p>}
      {parts.map(([n, list]) => <div key={n}><p className="bk-part">{n}</p><div className="bk-times">{list.map((s) => <button type="button" key={s.t} disabled={busy} onClick={() => onPick(s.t, `${day.name}, ${day.day} at ${s.label}`)}>{s.label}</button>)}</div></div>)}
      <p className="bk-soon">Need it sooner than 4 hours from now? <a href={phoneHref}>Call us: {phone}</a></p>
    </div>
  );
}
const hour = (l) => { const m = l.match(/^(\d+):\d+\s*(AM|PM)/i); return m ? (Number(m[1]) % 12) + (/pm/i.test(m[2]) ? 12 : 0) : 0; };
