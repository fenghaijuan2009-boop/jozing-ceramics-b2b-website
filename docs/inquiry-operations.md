# Website inquiry operations

The `/api/inquiries/` POST route saves validated buying briefs in the private `jozing-inquiries` Upstash database connected to the JOZING Vercel project. There is no public API to read inquiries. The website confirms success only after the database acknowledges storage.

## Reviewing new inquiries

In Vercel, open the project → Storage → jozing-inquiries → Browser (or Open in Upstash). Records have keys `inquiry:JZ-YYYYMMDD-XXXXXXXX`. The `inquiries:received` sorted set lists references by receipt time. Each record contains the buyer's email, product, quantity, country, destination, message and source path. Treat all records as confidential; do not paste them into public issue trackers or analytics.

New records have status `new`. Records expire after 365 days. Remove a requested record and its sorted-set entry when fulfilling a verified deletion request. The index prunes expired entries as new inquiries arrive. Export legitimate leads into the company's protected sales system before expiry if further retention is needed for the business relationship.

## Email notifications

Configure `RESEND_API_KEY` and `INQUIRY_FROM_EMAIL` in Vercel only after verifying the sending domain with Resend. Recipient is the existing business inbox `sales_b2b@jozing.com`; visitor email is used only as Reply-To. A separate `inquiry-notification:REFERENCE` entry records provider acceptance, not delivery. Saving is independent of email availability. Until email is configured, staff must review the private database regularly. WhatsApp remains an optional buyer follow-up channel.

Do not expose server credentials in `NEXT_PUBLIC_*`, client code, logs or the repository. Connected storage uses `KV_REST_API_URL` and `KV_REST_API_TOKEN` (Upstash-prefixed equivalents are supported).

## Abuse prevention and failure behavior

Requests require an allowed origin, JSON content, a valid email, required product/quantity/country, processing consent and an empty honeypot. Body is capped at 8 KiB. An atomic Redis script enforces 5 submissions per IP per 10 minutes, 10 per email per 24 hours and 100 across the website per 24 hours. Rate-limit keys contain keyed hashes, not raw email/IP, and expire. Database eviction is disabled; if storage is unavailable or full, submission fails visibly and offers direct contact instead of claiming success.

Replaying the same reference and brief returns the original success without creating another inquiry; different data with the same reference returns conflict. Never log inquiry bodies. The optional analytics event `inquiry_saved` requires a new save (HTTP 201), the matching inquiry reference and measurement consent. Any form field marked `TEST ONLY` suppresses the event. HTTP 200 means the same brief already exists and must not be counted again.

Run `node scripts/test-inquiry-service.mjs` for validation and failure-path checks. Verify a clearly labeled `TEST ONLY` brief in the deployed form and confirm its record in the private database after a release. Keep test records separate from real leads.

## Google Ads website snippets

The shared `SiteAnalytics` component inserts the account's Google tag into `document.head` after the visitor permits measurement. It loads `https://www.googletagmanager.com/gtag/js?id=AW-842600977` and configures `AW-842600977`; GA4 shares that loader. Do not add a second copy of either snippet to individual product or stock pages.

The `JOZING | Website inquiry saved` event uses `send_to: AW-842600977/--KRCLap_60dEJGk5JED`. The form dispatches it only after `/api/inquiries/` confirms a saved inquiry with the matching reference. The Google Ads payload includes an opaque transaction ID for deduplication, never the buyer's contact details or message. Page views, WhatsApp handoffs, invalid submissions and `TEST ONLY` inquiries do not fire this conversion. The account's base tag detection and the conversion action's verified status are separate checks.

## Measuring visits and saved inquiries

Use the private record keyed by inquiry reference to count submissions. A saved request does not establish delivery of a notification, buyer qualification or a sale. WhatsApp, mail links and prepared handoffs are separate contact attempts. Do not copy personal data to reports.

An opted-in inquiry can include a `visit` object. Only fixed labels for provider, signal and landing group are stored. This optional context is excluded from the duplicate check and omitted for tests. The signal comes from a browser and is indicative. A missing signal cannot be reconstructed from past inquiries. Fresh external entries replace the previous source. Internal page loads can retain the label in the tab for up to 30 minutes between loads. Declining clears the tab entry.

GA4 receives `visit_source`, `source_signal`, `landing_group` and a `quote_market` on a port example click. Known AI referral labels use source / referral. Google Search and Bing search traffic cannot identify AI answers by domain alone. Use the separate Search Console generative AI report for Google. Event-scoped custom dimensions are optional and are not provisioned by this release.

Local validation uses the test scripts for inquiry, inquiry-service, ads-measurement, visit-source and measurement-flow. All requests and analytics calls in the flow test stay inside the mock process.
