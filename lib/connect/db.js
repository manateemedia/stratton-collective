// Database for the "connect with a notary now" flow.
// Production: Postgres via DATABASE_URL (shared by both sites so one portal sees every client).
// Local dev without DATABASE_URL: an in-process Postgres (pglite) stored in .data/, so the flow can be tried with no setup.
import "server-only";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS notaries (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  bn_email TEXT,
  states TEXT NOT NULL,
  password_hash TEXT,
  invite_token TEXT,
  online BOOLEAN NOT NULL DEFAULT FALSE,
  last_seen TIMESTAMPTZ,
  last_assigned TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS ron_sessions (
  id TEXT PRIMARY KEY,
  site TEXT NOT NULL,
  state TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  doc_type TEXT,
  doc_name TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'waiting',
  notary_id INTEGER REFERENCES notaries(id),
  bn_session_id TEXT,
  signer_url TEXT,
  last_event TEXT,
  test_mode BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ron_sessions_created ON ron_sessions (created_at DESC);

-- Signing service: mobile notary jobs, offered automatically to the notaries who cover the town.
ALTER TABLE notaries ADD COLUMN IF NOT EXISTS towns TEXT NOT NULL DEFAULT '*';
ALTER TABLE notaries ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE notaries ADD COLUMN IF NOT EXISTS stripe_account TEXT;
ALTER TABLE notaries ADD COLUMN IF NOT EXISTS payouts_ready BOOLEAN NOT NULL DEFAULT FALSE;
CREATE TABLE IF NOT EXISTS jobs (
  id TEXT PRIMARY KEY,
  site TEXT NOT NULL,
  state TEXT NOT NULL,
  service TEXT NOT NULL,
  urgency TEXT NOT NULL,
  town TEXT NOT NULL,
  address TEXT NOT NULL,
  requested_time TEXT NOT NULL,
  signers INTEGER NOT NULL DEFAULT 1,
  witnesses INTEGER NOT NULL DEFAULT 0,
  doc_type TEXT,
  notes TEXT,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  price_cents INTEGER NOT NULL,
  notary_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_payment',
  paid BOOLEAN NOT NULL DEFAULT FALSE,
  stripe_session TEXT,
  stripe_charge TEXT,
  notary_id INTEGER REFERENCES notaries(id),
  payout_status TEXT NOT NULL DEFAULT 'not_due',
  stripe_transfer TEXT,
  test_mode BOOLEAN NOT NULL DEFAULT FALSE,
  offered_at TIMESTAMPTZ,
  escalated_at TIMESTAMPTZ,
  accepted_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS jobs_created ON jobs (created_at DESC);
CREATE TABLE IF NOT EXISTS job_offers (
  job_id TEXT NOT NULL REFERENCES jobs(id),
  notary_id INTEGER NOT NULL REFERENCES notaries(id),
  token TEXT NOT NULL UNIQUE,
  declined_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (job_id, notary_id)
);
`;

async function connect() {
  if (process.env.DATABASE_URL) {
    const { default: postgres } = await import("postgres");
    const sql = postgres(process.env.DATABASE_URL, { max: 3, idle_timeout: 20, prepare: false, onnotice: () => {} });
    await sql.unsafe(SCHEMA);
    return (text, params = []) => sql.unsafe(text, params);
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is not set");
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { mkdirSync } = await import("node:fs");
  const dir = process.env.PGLITE_DIR || ".data/connect-db";
  mkdirSync(dir, { recursive: true });
  const db = new PGlite(dir);
  await db.exec(SCHEMA);
  return async (text, params = []) => (await db.query(text, params)).rows;
}

// q(text, params) -> rows. Uses $1, $2 placeholders.
export async function q(text, params = []) {
  if (!globalThis.__connectDb) {
    globalThis.__connectDb = connect().catch((e) => {
      globalThis.__connectDb = null; // let the next request try to connect again
      throw e;
    });
  }
  const run = await globalThis.__connectDb;
  return run(text, params);
}

// A notary counts as online while their portal tab has checked in during the last 45 seconds.
export const ONLINE_SQL = "online = TRUE AND last_seen > now() - interval '45 seconds'";
