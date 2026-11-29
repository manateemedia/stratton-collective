# Signing service: setup

Customers book and pay at `/book`. The job is emailed to every notary who covers that town; the first to accept gets it.
The notary marks it done in `/notary-portal` and their 60% share is sent through Stripe Connect.

## Pages
| Page | Who | What |
|---|---|---|
| `/book` | Customers | Pick visit type and urgency, see the price, pay by card (Stripe Checkout). |
| `/book/thanks` | Customers | Confirms payment (also double-checks with Stripe if the webhook is slow). |
| `/notary-portal/offer?token=...` | Notaries | Link in the offer email: Accept or Pass, no sign-in needed. |
| `/notary-portal` | Notaries | New "Mobile signings" section: open offers, upcoming signings with customer details, Mark done, Set up payouts. |
| `/notary-portal/team` | Owner | Add a notary. New fields: mobile phone and towns they cover (comma separated, `*` = anywhere in the state). |
| `/notary-portal/jobs` | Owner | Jobs board: every job, status, payout. Re-send to notaries, retry payout, cancel. Uses the owner key. |

## Rules (lib/jobs/config.js)
- Prices come from `PRICING` in lib/site.js (Basic, Next day, Same day, Emergency). Jail visits $175 flat. Witnesses $30 each.
- Notary share: 60% (`notaryShare`).
- No notary accepts within 15 minutes (`escalateMinutes`): the owner gets an email once.
- Nobody covers the town: the owner gets an email right away with a link to add a notary, then "Send to notaries again" on the jobs board.
- Customers never see notary contact details; notaries see customer name, phone and address only after accepting.

## Vercel settings (both projects), in addition to the ones in CONNECT-SETUP.md
| Name | What it is |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe secret key (start with the test key `sk_test_...`). Without it the service runs in test mode: bookings are marked paid with no charge, payouts are recorded only. |
| `STRIPE_WEBHOOK_SECRET` | From the Stripe webhook below (`whsec_...`). |
| `RESEND_API_KEY` | Already set for the account forms. Without it emails only print to the logs. |
| `CRON_SECRET` | Long random text. Vercel uses it to call the 15 minute check (`vercel.json` runs `/api/cron/jobs` every 5 minutes). |
| `JOBS_OWNER_EMAIL` | Optional. Where owner alerts go. Default info@strattoncollective.org. |

## Stripe setup (one time)
1. Stripe Dashboard → Connect → get started → choose **Express** accounts for notaries (Stratton is the platform).
2. Developers → Webhooks → Add endpoint `https://strattoncollective.org/api/stripe/webhook` with events
   `checkout.session.completed` and `account.updated` (tick "Listen to events on Connected accounts" for `account.updated`).
   Add the same for `https://theatxnotary.com/api/stripe/webhook`.
3. Put the keys in Vercel and redeploy.

Notaries click **Set up payouts** in the portal once (about 5 minutes with Stripe). Any payouts that were waiting are sent as soon as they finish.
Money timing: the transfer to the notary's Stripe balance happens the moment they mark the job done; Stripe then pays their bank on its normal schedule (usually 2 business days for new accounts).

## Not built yet
- Text message alerts to notaries (needs a texting provider such as Twilio). Today: email + portal.
- Customer to notary messaging and the "something's wrong with my documents" correction request.
- Refunds and cancellations with money back (do them in the Stripe dashboard for now).
- Notaries editing their own towns (owner sets them on the team page).
