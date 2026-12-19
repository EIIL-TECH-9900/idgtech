# Inderdeep Global Technologies

A Next.js App Router site for Inderdeep Global Technologies Private Limited. It contains 44 public pages, a custom 404, four enquiry routes, site search, capability and industry directories, six technical articles, interactive engineering diagrams and original identity artwork.

- [Visual identity standards](public/brand/guidelines.html) open locally in a browser.
- [Design research and rationale](docs/design.md)
- [Logo files](public/brand/) include transparent PNG and SVG. The suffix dark means white artwork for a dark field.
- [Environment template](.env.example) and [database setup](db/schema.sql)

## Run locally

Use Node 24 and npm. Dependencies are pinned in package-lock.json. From the project root in PowerShell run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000. Without configuration the pages work, indexing is disabled and forms return a delivery error. Never put credentials in public variables. Copy .env.example to .env.local for private settings. Restart after changes. For a production check run

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

## Configure the deployment

Use the Next.js preset on Vercel or run the production build on a Node host. Keep the project root at the package.json directory. This application requires a server for POST requests and the dynamic contact route. No static export is needed.

| Variable | Purpose |
| --- | --- |
| SITE_URL | Canonical origin including scheme, without a path. Use the approved HTTPS domain in production. Rebuild when changed. Unset previews block indexing and use localhost for the test sitemap. |
| DATABASE_URL | PostgreSQL connection string. Use a private or TLS-protected connection. Apply db/schema.sql first. Use a pooled connection for serverless deployment. |
| RESEND_API_KEY | Private Resend credential. Set together with both email addresses. |
| MAIL_FROM | Bare email address on a verified sending domain. |
| ENQUIRY_TO | Verified internal recipient for all four forms. |
| TRUST_PROXY | Set true only when a trusted ingress replaces X-Forwarded-For. Vercel uses forwarded client information. Otherwise requests share a local bucket. |
| CLAMD_HOST and CLAMD_PORT | Host and port of a private ClamAV service accessible to the Node runtime. Default port 3310. Do not expose the daemon publicly. |

1. Provision PostgreSQL and apply the SQL as the database owner. Give the runtime account access to the two tables only. Keep tables out of public data APIs. Set backup, retention and deletion schedules for personal data and attachments.
2. Configure email delivery through the Resend API using a verified sender and authorised recipient. PostgreSQL and Resend each work independently. Configure both for durable storage plus notification. An accepted API response means a committed insert or an accepted email request. It does not confirm inbox delivery.
3. Connect ClamAV over a trusted private network if accepting attachments. The server rejects unsupported file types, files larger than 2 MiB, malformed PDF boundaries and common active content markers. It requires a clean scan before handling the file. A missing scanner blocks the attachment and the applicant can apply without it. CVs are sent as PDF attachments and stored as base64 when the database is enabled. Treat them as untrusted. Keep signatures updated.
4. Configure the public origin at build and runtime, use that same origin to submit forms and redirect other hostnames to it. Scope variables separately for preview and production. Keep previews private. Configure DNS and HTTPS after approval.
5. Review content, dates, contact routing, corporate approval, privacy and terms with IGT. Approve the retention schedule and provider arrangements before collecting real enquiries. Verify service availability, procurement wording and any licences. Confirm trademark clearance before registering or printing the mark.
6. After deployment check /robots.txt, /sitemap.xml, canonical tags and sharing previews. Send one authorised test of each form to a test inbox, verify the four rows and test scanning with a harmless PDF. Validate alerting, backups and mail delivery before directing visitors to the site.

### Enquiries

POST multipart form data to /api/enquiry/general, /api/enquiry/government, /api/enquiry/partner or /api/enquiry/career. The shared schemas and field names live in src/lib/enquiry.ts. Site origin checks, a honeypot, explicit consent, Zod validation, request length checks and an eight-request limit per ten-minute window are applied server-side. The database counter is shared across instances. Without a database the counter is process-local, so add an ingress rate limiter for multi-instance mail-only deployments.

The database is the primary receipt when enabled. If a notification fails after a successful insert, the submission remains in enquiries with notified=false. Monitor those rows and reconcile with the mail provider before resending. There is no automatic retry worker. The application logs a generic notification failure without logging request contents. Restrict database and mailbox access to authorised staff. The site uses no marketing trackers.

## Editing and extending

| Location | Responsibility |
| --- | --- |
| src/content/routes.ts | Static page titles, search descriptions, sitemap and navigation inventory |
| src/content/company.ts | Legal name, mission, lifecycle, optional verified leadership, LinkedIn and corporate resources |
| src/content/capabilities and scope.json | Capability pages, architecture steps, related services and scope |
| src/content/industries and lists.json | Sector scenarios, related capability indices, strategic pillars, government lists, partners and categories |
| src/content/insights | Dated editorial essays, slugs and automatically calculated reading times |
| src/components | Shared layout, navigation, forms, diagrams and interactive sections |
| src/lib/seo.tsx | Metadata, organisation, breadcrumb, service and article structured data |
| src/app/globals.css | Tailwind tokens, layout rules, motion preferences and static fallbacks |

The ordered capability and industry records use numeric references. Append new entries and preserve existing indices, or update references together. Each capability has an individual route. The detailed offerings appear under their parent field. Capability areas describe potential project scope subject to assessment. Confirm the project focus and development categories with the business before publication.

Add new long-form articles in the editorial collection and verify dates before release. Current articles are original site copy. Only publish approved announcements. Leave empty corporate data arrays empty until verification. To add registered credentials, awards, work orders, completed projects, brochures or case studies, place approved public files under public/resources and add typed records with title, kind and url. The company page and footer reveal the section automatically. Remove private signatures, tender restrictions and personal data before publication. Use the leadership collection only for approved profiles.

Original images in public/images are conceptual. The app uses locally hosted fonts, WebP assets and a mobile AVIF. The source image preparation script accepts three input paths in order, for an orbital panorama, a 3 by 4 sector sheet and a 2 by 2 feature sheet. It is not part of the build. Run node scripts/brand.mjs to regenerate vector and raster lockups and the sharing image. Keep the font licences with redistributed files.

## Reproducible QA

The browser scripts use installed Google Chrome. For isolated local testing, in a clean shell without live .env files, run

```powershell
npm.cmd install --no-save embedded-postgres@19.0.0-beta.20
$env:SITE_URL='http://localhost:3200'
npm.cmd run build
node qa/local.mjs
```

The optional QA launcher starts an ephemeral database on loopback port 55127 with a random password and a local Next server on port 3200. In a second shell run

```powershell
$env:CANONICAL='true'
npm.cmd test
node qa/forms.mjs
node qa/lighthouse.mjs
$env:BASE='http://localhost:3200'
node qa/view.mjs
```

Only use qa/forms.mjs with the isolated QA launcher. It inserts synthetic data. Press Enter in the launcher terminal to print record counts and stop both processes. Rebuild with deployment settings before publishing. Test results are under qa/results and excluded from source control.

The smoke test discovers pages from the XML sitemap, checks routes, links, unique titles, headings, descriptions, optional canonicals, layout widths, browser errors, interactive controls, navigation, a custom 404 and static content. It uses axe on selected templates. The form test checks actual submissions, invalid consent, the honeypot, cross-origin rejection, invalid upload and throttling. Lighthouse uses simulated mobile and desktop conditions on the homepage. These are lab checks. Measure field LCP, CLS and INP under real traffic after launch, and supplement automated checks with assistive technology and physical-device testing.


See [verification results](docs/verification.md) for the recorded checks. Run node qa/interaction.mjs against the local test server to sample mobile taps and check the brand guide.
