# Booking system

Quiz -> time -> $25 -> price approval -> notary -> signing -> balance -> receipt. One job record all the way.

| Page | Who |
|---|---|
| `/desk`, `/desk/new`, `/desk/notaries` | Owner: jobs, phone booking, notaries |
| `/b/<link>` | Client: pay, approve the price, move, cancel, invoice |
| `/notary-jobs/<link>`, `/notary-jobs` | Notary: accept, pass, confirmed, on my way, done |

Rules (notice, jobs per time, hours, lengths): `lib/booking/config.js`. Steps: `lib/booking/engine.js`.

**Demo:** with no `DATABASE_URL`, previews use sample data in memory. Desk password `demo`. Never on the live site.

## Vercel settings to go live
`DATABASE_URL`, `PORTAL_ADMIN_KEY` (desk password), `PORTAL_SESSION_SECRET` (24+ random characters), `CRON_SECRET`,
`STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` (webhook `/api/stripe/webhook`, event `checkout.session.completed`),
`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` (optional: until set, texts are logged and sent by hand from the desk).
Last: `OWN_BOOKING=1` swaps Calendly for this calendar on the live site. Remove it to go back to Calendly.
