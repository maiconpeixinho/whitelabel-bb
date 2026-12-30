# Smoke-Test Product Landing Pages (Cloudflare Workers + Static Assets + D1)

A $0, config-driven multi-site template for launching lead-gen sites on Cloudflare. Every product site deploys as its own Worker + Static Assets bundle. `SITE_SLUG` selects the Worker name, domains, D1 binding, and from-address.

## Current Sites

| Site Slug               | Brand                    | Domain                              | Worker Name             | D1 Database        | Config File                                  |
| ----------------------- | ------------------------ | ----------------------------------- | ----------------------- | ------------------ | -------------------------------------------- |
| `qcjobsiterentals`      | QC Jobsite Rentals       | `https://qcjobsiterentals.com`      | `qcjobsiterentals`      | `smoke-test-leads` | `sites/qcjobsiterentals/site.config.ts`      |
| `cedarrapidscrewliving` | Cedar Rapids Crew Living | `https://cedarrapidscrewliving.com` | `cedarrapidscrewliving` | `crewliving-leads` | `sites/cedarrapidscrewliving/site.config.ts` |

## Shared Cloudflare D1 Database

- **Database name:** `smoke-test-leads`
- **Database ID:** `da65533d-76c8-4042-8410-8460fc12527e`
- **Migration:** `migrations/0001_init.sql`
  - `leads` (`id`, `site_slug`, `email`, `name`, `phone`, `jobsite_location`, `job_timing`, `equipment_interest`, `intent_note`, `consent_given`, `consent_at`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `referrer`, `country`, `region`, `city`, `created_at`, `updated_at`)
  - `events` (`id`, `site_slug`, `event_type`, `utm_source`, `utm_campaign`, `referrer`, `country`, `created_at`)

Apply migrations to the shared D1 database:

```bash
# Local development database only
npx cf d1 migrations apply da65533d-76c8-4042-8410-8460fc12527e --local --dir ./migrations

# Remote production database (run at deploy time; do not run from this PR)
npx cf d1 migrations apply da65533d-76c8-4042-8410-8460fc12527e --dir ./migrations
```

Lead-alert email bindings/secrets (set at deploy time, not in git):

- `EMAIL`: `send_email` binding
- `LEAD_ALERT_TO`: secret with the verified destination inbox
- `LEAD_ALERT_FROM`: `hello@qcjobsiterentals.com`

Alert failures never block saving a lead. Copy `.dev.vars.example` to `.dev.vars` for local `cf dev`.

## Automatic SEO & AI-Answer (GEO) Outputs

Every site defined in `sites/<slug>/site.config.ts` automatically gets:

- **Build-time React SSG + client hydration:** `LandingPage` is pre-rendered with `renderToString` into `index.html` and hydrated via `hydrateRoot`, so non-JS crawlers read 100% of the page copy, specs, and FAQs.
- **Canonical HTTPS apex 301 redirects:** When `primaryDomain` is set, `http://` and `www` requests permanently redirect (`301`) to `https://<primaryDomain>`, preserving path and query string. Trailing-slash and `/index.html` URLs also 301 to the canonical path.
- **Auto-generated machine-readable endpoints:** `/robots.txt` (allowing major search & AI crawlers and disallowing `/api/`), `/sitemap.xml`, and `/llms.txt` generated directly from `site.config.ts`.
- **JSON-LD structured data in `<head>`:** `Organization`, `Service` + `OfferCatalog` (equipment request matching, not owned inventory), and `FAQPage`.

## API Endpoints

- `GET /api/health` — Returns `{ ok: true, siteSlug }`
- `POST /api/signup` — Validates name plus phone or email, optional ZIP/city, equipment, timing, note, and consent; silently ignores honeypot bots; captures `request.cf` city/region/country + UTMs + referrer; inserts into `leads`; queues a lead-alert email; returns `{ ok: true, leadId }`
- `PATCH /api/signup/:id` — Updates optional post-signup `equipment_interest` chips and `intent_note`
- `POST /api/event` — Records lightweight first-party analytics (`page_view`, `cta_click`, `signup_completed`)

## Local Development, Checks & Deployment

```bash
# Run locally with Vite + Cloudflare Workers runtime
npm run dev

# Typecheck, lint, and format check
npm run check

# Run Worker runtime tests (Vitest + Cloudflare plugin)
npm test

# Deploy the default site (qcjobsiterentals)
npm run deploy

# Deploy a specific site by slug
SITE_SLUG=qcjobsiterentals npm run deploy
SITE_SLUG=cedarrapidscrewliving npm run deploy
```

## Querying Leads & Conversion Rates

Run the included reporting script (uses authenticated `cf` CLI):

```bash
# Compare all smoke-test sites side by side
./scripts/leads-report.sh

# Filter to a single site
./scripts/leads-report.sh qcjobsiterentals
```

Or run ad-hoc SQL directly via `cf`:

```bash
npx cf d1 query da65533d-76c8-4042-8410-8460fc12527e --sql \
  "SELECT site_slug, utm_source, COUNT(*) AS leads FROM leads GROUP BY site_slug, utm_source ORDER BY leads DESC;"
```

## Cedar Rapids Crew Living deploy (do not run until Maicon is ready)

This Worker is independent of qcjobsiterentals.com. Do not create the remote D1 database or attach DNS until deploy time.

1. Create the D1 database and copy the returned UUID:

```bash
npx cf d1 create crewliving-leads
```

2. Put that UUID in `sites/cedarrapidscrewliving/site.config.ts` as `deploy.d1DatabaseId` (it currently holds a placeholder).
3. Apply migrations:

```bash
npx cf d1 migrations apply <CREWLIVING_D1_ID> --dir ./migrations/crewliving
```

4. Set the alert secret on the new Worker:

```bash
SITE_SLUG=cedarrapidscrewliving npx cf secret put LEAD_ALERT_TO
```

5. Confirm Email Routing can send from `hello@cedarrapidscrewliving.com`.
6. Deploy:

```bash
SITE_SLUG=cedarrapidscrewliving npm run deploy
```

7. Attach custom domains for apex and www (`cedarrapidscrewliving.com` and `www.cedarrapidscrewliving.com`). The site config already lists those domains; `cf deploy` binds them when the zone is on Cloudflare.

The crew-living footer cross-link `Need jobsite equipment? →` points to `https://qcjobsiterentals.com/cedar-rapids-jobsite-rentals`. Change `crossLinks` in the crew-living config if that URL should change.

## Adding a Second Smoke-Test Product Site

1. Copy `sites/qcjobsiterentals/site.config.ts` to `sites/<new-slug>/site.config.ts`.
2. Update `slug`, `workerName`, `customDomains`, `brand`, `seo`, `hero`, `equipmentSection`, `workflowSection`, `industriesSection`, `faqSection`, `footerCta`, and `legal` in that single file (and optionally set `analytics.posthogKey` or `analytics.clarityId`).
3. Register the new config in `sites/registry.ts`:

```ts
import { myNewSiteConfig } from "./<new-slug>/site.config.ts";

export const SITE_REGISTRY: Record<string, SiteConfig> = {
	[qcJobsiteRentalsConfig.slug]: qcJobsiteRentalsConfig,
	[myNewSiteConfig.slug]: myNewSiteConfig,
};
```

4. Preview and deploy:

```bash
SITE_SLUG=<new-slug> npm run dev
SITE_SLUG=<new-slug> npm run deploy
```

All leads and funnel events automatically tag `site_slug = '<new-slug>'` in the shared `smoke-test-leads` D1 database.

## Attaching a Custom Domain Later

When you register or transfer a domain onto Cloudflare DNS:

1. Add the domain(s) to `customDomains` in `sites/<slug>/site.config.ts`:

```ts
customDomains: ["yourdomain.com", "www.yourdomain.com"],
```

2. Set `seo.canonicalUrl` to `"https://yourdomain.com"`.
3. Redeploy with `SITE_SLUG=<slug> npm run deploy`. Cloudflare automatically provisions TLS certificates and routes the domain to the Worker.
4. For inbound email (`hello@yourdomain.com`), enable **Cloudflare Email Routing** in that zone and forward to your inbox for $0.
