#!/usr/bin/env bash
set -euo pipefail

DB_ID="${SMOKE_TEST_D1_ID:-da65533d-76c8-4042-8410-8460fc12527e}"
SITE_FILTER="${1:-}"

if ! command -v cf >/dev/null 2>&1; then
  echo "Error: 'cf' CLI not found. Install with 'npm install -g cf' or run via 'npx cf'." >&2
  exit 1
fi

WHERE_LEADS=""
WHERE_EVENTS=""
if [[ -n "$SITE_FILTER" ]]; then
  # Sanitize slug to lowercase alphanumeric + hyphens
  if [[ ! "$SITE_FILTER" =~ ^[a-z0-9-]+$ ]]; then
    echo "Error: site_slug filter must contain only lowercase letters, numbers, and hyphens." >&2
    exit 1
  fi
  WHERE_LEADS="WHERE site_slug = '${SITE_FILTER}'"
  WHERE_EVENTS="WHERE site_slug = '${SITE_FILTER}'"
fi

echo "=== 1. Funnel & Conversion Rates by site_slug ==="
cf d1 query "$DB_ID" --sql "
WITH ev AS (
  SELECT
    site_slug,
    SUM(CASE WHEN event_type = 'page_view' THEN 1 ELSE 0 END) AS page_views,
    SUM(CASE WHEN event_type = 'cta_click' THEN 1 ELSE 0 END) AS cta_clicks,
    SUM(CASE WHEN event_type = 'signup_completed' THEN 1 ELSE 0 END) AS signup_events
  FROM events
  ${WHERE_EVENTS}
  GROUP BY site_slug
),
ld AS (
  SELECT
    site_slug,
    COUNT(*) AS total_leads,
    COUNT(DISTINCT email) AS unique_emails,
    SUM(CASE WHEN equipment_interest IS NOT NULL OR intent_note IS NOT NULL THEN 1 ELSE 0 END) AS enriched_leads
  FROM leads
  ${WHERE_LEADS}
  GROUP BY site_slug
)
SELECT
  COALESCE(ev.site_slug, ld.site_slug) AS site_slug,
  COALESCE(ev.page_views, 0) AS page_views,
  COALESCE(ev.cta_clicks, 0) AS cta_clicks,
  COALESCE(ld.total_leads, 0) AS leads,
  COALESCE(ld.unique_emails, 0) AS unique_emails,
  COALESCE(ld.enriched_leads, 0) AS enriched_leads,
  CASE
    WHEN COALESCE(ev.page_views, 0) > 0
    THEN ROUND(100.0 * COALESCE(ld.total_leads, 0) / ev.page_views, 2)
    ELSE 0
  END AS view_to_lead_pct
FROM ev
LEFT JOIN ld ON ev.site_slug = ld.site_slug
UNION
SELECT
  ld.site_slug,
  0, 0,
  ld.total_leads,
  ld.unique_emails,
  ld.enriched_leads,
  0
FROM ld
WHERE ld.site_slug NOT IN (SELECT site_slug FROM ev)
ORDER BY leads DESC, page_views DESC;
"

echo ""
echo "=== 2. Conversion Breakdown by site_slug & utm_source ==="
cf d1 query "$DB_ID" --sql "
WITH ev AS (
  SELECT
    site_slug,
    COALESCE(NULLIF(utm_source, ''), '(direct)') AS utm_source,
    SUM(CASE WHEN event_type = 'page_view' THEN 1 ELSE 0 END) AS page_views,
    SUM(CASE WHEN event_type = 'cta_click' THEN 1 ELSE 0 END) AS cta_clicks
  FROM events
  ${WHERE_EVENTS}
  GROUP BY site_slug, COALESCE(NULLIF(utm_source, ''), '(direct)')
),
ld AS (
  SELECT
    site_slug,
    COALESCE(NULLIF(utm_source, ''), '(direct)') AS utm_source,
    COUNT(*) AS leads
  FROM leads
  ${WHERE_LEADS}
  GROUP BY site_slug, COALESCE(NULLIF(utm_source, ''), '(direct)')
)
SELECT
  COALESCE(ev.site_slug, ld.site_slug) AS site_slug,
  COALESCE(ev.utm_source, ld.utm_source) AS utm_source,
  COALESCE(ev.page_views, 0) AS page_views,
  COALESCE(ev.cta_clicks, 0) AS cta_clicks,
  COALESCE(ld.leads, 0) AS leads,
  CASE
    WHEN COALESCE(ev.page_views, 0) > 0
    THEN ROUND(100.0 * COALESCE(ld.leads, 0) / ev.page_views, 2)
    ELSE 0
  END AS conv_pct
FROM ev
LEFT JOIN ld ON ev.site_slug = ld.site_slug AND ev.utm_source = ld.utm_source
ORDER BY site_slug, leads DESC, page_views DESC;
"

echo ""
echo "=== 3. Recent Leads (latest 20) ==="
cf d1 query "$DB_ID" --sql "
SELECT
  site_slug,
  name,
  phone,
  email,
  jobsite_location,
  job_timing,
  equipment_interest,
  intent_note,
  consent_given,
  utm_source,
  utm_campaign,
  city,
  region,
  country,
  created_at
FROM leads
${WHERE_LEADS}
ORDER BY created_at DESC
LIMIT 20;
"
