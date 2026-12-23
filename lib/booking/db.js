// Booking database. Postgres through DATABASE_URL. Without it, previews and local runs use an in-memory
// database filled with sample jobs (demo). The live site never falls back to the demo.
import "server-only";
import { isDemo } from "./config";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS bk_notaries (
  id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, phone TEXT, areas TEXT NOT NULL DEFAULT '',
  online BOOLEAN NOT NULL DEFAULT FALSE, active BOOLEAN NOT NULL DEFAULT TRUE,
  password_hash TEXT, setup_token TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS bk_jobs (
  id TEXT PRIMARY KEY, token TEXT NOT NULL UNIQUE, site TEXT NOT NULL, source TEXT NOT NULL DEFAULT 'web',
  status TEXT NOT NULL DEFAULT 'lead', kind TEXT NOT NULL DEFAULT '', name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '',
  doc TEXT, pages TEXT, printed TEXT, witnesses TEXT, signers TEXT, address TEXT, when_pref TEXT, notes TEXT, page TEXT,
  start_at TIMESTAMPTZ, minutes INTEGER NOT NULL DEFAULT 90, hold_until TIMESTAMPTZ,
  deposit_cents INTEGER NOT NULL DEFAULT 0, deposit_paid_at TIMESTAMPTZ, deposit_session TEXT,
  price_cents INTEGER, price_status TEXT NOT NULL DEFAULT 'none', approved_cents INTEGER,
  notary_id INTEGER REFERENCES bk_notaries(id), notary_cents INTEGER, notary_paid_at TIMESTAMPTZ, offered_at TIMESTAMPTZ, alerted_at TIMESTAMPTZ, reminded_at TIMESTAMPTZ,
  report JSONB, final_cents INTEGER, pay_status TEXT NOT NULL DEFAULT 'none', balance_session TEXT, paid_at TIMESTAMPTZ,
  stripe_customer TEXT, stripe_pm TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS bk_jobs_start ON bk_jobs (site, start_at);
CREATE TABLE IF NOT EXISTS bk_offers (
  job_id TEXT NOT NULL REFERENCES bk_jobs(id), notary_id INTEGER NOT NULL REFERENCES bk_notaries(id), token TEXT NOT NULL UNIQUE,
  passed_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY (job_id, notary_id)
);
CREATE TABLE IF NOT EXISTS bk_messages (
  id SERIAL PRIMARY KEY, job_id TEXT REFERENCES bk_jobs(id), who TEXT NOT NULL, channel TEXT NOT NULL, address TEXT NOT NULL,
  subject TEXT, body TEXT NOT NULL, result TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS bk_messages_job ON bk_messages (job_id);
`;

async function connect() {
  if (process.env.DATABASE_URL) {
    const { default: postgres } = await import("postgres");
    const sql = postgres(process.env.DATABASE_URL, { max: 3, idle_timeout: 20, prepare: false, onnotice: () => {} });
    await sql.unsafe(SCHEMA);
    const run = (s) => async (text, p = []) => s.unsafe(text, p);
    return { q: run(sql), tx: (fn) => sql.begin((s) => fn(run(s))) };
  }
  if (!isDemo) throw new Error("DATABASE_URL is not set");
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite();
  await db.exec(SCHEMA);
  const run = (s) => async (text, p = []) => (await s.query(text, p)).rows;
  const api = { q: run(db), tx: (fn) => db.transaction((t) => fn(run(t))) };
  await (await import("./demo")).seed(api.q);
  return api;
}
const get = () => (globalThis.__bk ??= connect().catch((e) => { globalThis.__bk = null; throw e; }));
export const q = async (text, p = []) => (await get()).q(text, p);
export const tx = async (fn) => (await get()).tx(fn);
export const dbReady = () => !!process.env.DATABASE_URL || isDemo;
