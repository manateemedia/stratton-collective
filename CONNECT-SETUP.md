# Connect with a notary now: setup

Client flow: `/connect` (button on `/online-notary`). Notary portal: `/notary-portal`. Add notaries: `/notary-portal/team`.
The same code runs on both sites. `lib/site.js` region decides the state: Gainesville = FL clients, Austin = TX clients.

## Vercel settings (set the same values on BOTH projects: stratton-collective and theatxnotary)
| Name | What it is |
|---|---|
| `DATABASE_URL` | One shared Postgres database (Neon from the Vercel Storage tab works). Tables are created on first use. |
| `PORTAL_SESSION_SECRET` | Long random text (32+ characters). Signs the notary sign-in cookie. |
| `PORTAL_ADMIN_KEY` | Long random text. The "owner key" asked for on `/notary-portal/team`. |
| `BLUENOTARY_API_KEY` | From BlueNotary. Leave unset to stay in test mode (no real sessions). |
| `BLUENOTARY_WEBHOOK_TOKEN` | Long random text. Give it to BlueNotary as the Bearer token for webhooks. |

Webhook URL to give BlueNotary: `https://strattoncollective.org/api/bluenotary/webhook`

## How it works
1. A notary signs in to the portal and clicks Go online. They stay online while the tab is open.
2. The client button is live only while a notary for that site's state is online.
3. The client fills the form and uploads a document (PDF, JPG or PNG, up to 4 MB). The server creates a BlueNotary
   "notarize now" session assigned to the online notary who has waited longest, and sends the client to their signing link.
4. The portal plays a sound and shows the client. The notary clicks Join session.

The uploaded document is passed to BlueNotary and is not stored on our side.

## To confirm with BlueNotary once the key arrives (see lib/connect/bluenotary.js)
- Field names for uploaded documents in the create session call.
- Whether the API returns a join link for the notary (today the Join button opens the BlueNotary dashboard).
- Whether the signer invite email can be turned off.
- Each notary's portal email must match their BlueNotary user email, or set "BlueNotary email" when adding them.

Local dev needs no settings: `npm run dev` uses a local database in `.data/` and the owner key `dev-admin-key`.
