# The FFB — Financial Freedom Blueprint

Cloudflare Worker + static assets landing page for TheFFB.com.

## Project structure
- `public/index.html` — responsive landing page and registration form
- `public/blueprint/index.html` — post-registration access page
- `src/index.js` — Worker API for registration, email, and optional SMS
- `wrangler.toml` — Worker/static assets configuration

## Deploy
This repository is configured for a Cloudflare Worker named `ffb` with static assets. Connect the GitHub repository to the Cloudflare Worker build/deploy workflow or deploy with Wrangler from the repository root.

## Required Worker secrets / variables
Set these in Cloudflare Worker settings (Secrets for credentials):
- `RESEND_API_KEY` — Resend API key (secret)
- `ADMIN_EMAIL` — inbox that receives new registration notifications
- `FROM_EMAIL` — verified sender address in Resend
- `TWILIO_ACCOUNT_SID` — Twilio account SID (secret)
- `TWILIO_AUTH_TOKEN` — Twilio auth token (secret)
- `TWILIO_FROM_NUMBER` — Twilio-enabled sender number

Email is required for the form to complete. SMS is sent only when the registrant checks the optional SMS consent box and the Twilio settings are present.

## Before going live
1. Add the final workbook PDF at `public/assets/financial-freedom-blueprint.pdf` (create the assets folder if needed).
2. Update the post-registration page copy/link if your workbook filename differs.
3. Set `ADMIN_EMAIL` and `FROM_EMAIL` and add the Resend API key.
4. Add Twilio credentials and a messaging-enabled number if you want SMS.
5. Add a privacy policy URL and complete the legal review of email/SMS consent language, sender identification, and unsubscribe handling.
6. Test registration, email delivery, optional SMS, mobile layout, and redirect before promoting the URL.

## Data handling
The Worker validates the submission and sends the details to the configured notification email. It does not currently store registrations in a database or CRM. Add a CRM integration if you need a persistent subscriber list.
