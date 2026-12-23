// Open times. Pure functions, all in the site's own time zone.
import { RULES, TZ } from "./config";

const parts = (d, tz) => Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(d).map((p) => [p.type, p.value]));
export const ymd = (d, tz = TZ) => { const p = parts(new Date(d), tz); return `${p.year}-${p.month}-${p.day}`; };
// "2026-12-23" + "09:30" in the site's time zone -> Date. Two passes, so daylight saving changes come out right.
export function zoned(date, time, tz = TZ) {
  const want = Date.parse(`${date}T${time}:00Z`);
  let t = want;
  for (let i = 0; i < 2; i++) { const p = parts(new Date(t), tz); t += want - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second); }
  return new Date(t);
}
export const fmtWhen = (d, tz = TZ) => new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(d));
export const fmtTime = (d, tz = TZ) => new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date(d));
export const fmtDay = (d, tz = TZ) => new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "long", month: "long", day: "numeric" }).format(new Date(d));
const addDays = (date, n) => new Date(Date.parse(`${date}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// Most jobs running at once at any moment inside [start, end).
export function peak(busy, start, end) {
  const inside = busy.filter((b) => b.start < end && b.end > start);
  let most = 0;
  for (const p of [start, ...inside.map((b) => b.start).filter((s) => s > start)]) most = Math.max(most, inside.filter((b) => b.start <= p && b.end > p).length);
  return most;
}
export function isOpen(startMs, kind, busy, now = Date.now()) {
  return startMs >= now + RULES.noticeHours * 36e5 && peak(busy, startMs, startMs + RULES.minutes[kind] * 6e4) < RULES.perSlot;
}
// Every start time we offer on a date, before checking notice and other jobs.
export function gridFor(date, kind) {
  const out = [];
  for (let m = mins(RULES.firstStart); m <= mins(RULES.lastStart[kind]); m += RULES.slotMinutes) out.push(zoned(date, hhmm(m)).getTime());
  return out;
}
export function openDays(kind, busy, now = Date.now()) {
  const today = ymd(now), days = [];
  for (let i = 0; i <= RULES.daysAhead; i++) {
    const date = addDays(today, i);
    const slots = gridFor(date, kind).filter((t) => isOpen(t, kind, busy, now)).map((t) => ({ t: new Date(t).toISOString(), label: fmtTime(t) }));
    const noon = new Date(`${date}T12:00:00Z`);
    const f = (o) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...o }).format(noon);
    days.push({ date, name: i === 0 ? "Today" : i === 1 ? "Tomorrow" : f({ weekday: "short" }), day: f({ month: "short", day: "numeric" }), slots });
  }
  return days;
}
// A time a website visitor may book: on our grid, within range, with enough notice.
export function validStart(iso, kind, now = Date.now()) {
  const t = Date.parse(iso);
  if (!t || t < now + RULES.noticeHours * 36e5 || t > now + (RULES.daysAhead + 1) * 864e5) return false;
  return gridFor(ymd(t), kind).includes(t);
}
