-- Expand leads for name/phone/location/timing/consent while keeping existing rows.
-- SQLite cannot drop NOT NULL in place, so rebuild the table and copy data.

CREATE TABLE leads_new (
  id TEXT PRIMARY KEY,
  site_slug TEXT NOT NULL,
  email TEXT,
  name TEXT,
  phone TEXT,
  jobsite_location TEXT,
  job_timing TEXT,
  equipment_interest TEXT,
  intent_note TEXT,
  consent_given INTEGER NOT NULL DEFAULT 0,
  consent_at TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_term TEXT,
  utm_content TEXT,
  referrer TEXT,
  country TEXT,
  region TEXT,
  city TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

INSERT INTO leads_new (
  id, site_slug, email, equipment_interest, intent_note,
  utm_source, utm_medium, utm_campaign, utm_term, utm_content,
  referrer, country, region, city, created_at, updated_at
)
SELECT
  id, site_slug, email, equipment_interest, intent_note,
  utm_source, utm_medium, utm_campaign, utm_term, utm_content,
  referrer, country, region, city, created_at, updated_at
FROM leads;

DROP TABLE leads;
ALTER TABLE leads_new RENAME TO leads;

CREATE INDEX IF NOT EXISTS idx_leads_site_created
  ON leads (site_slug, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_leads_site_email
  ON leads (site_slug, email);

CREATE INDEX IF NOT EXISTS idx_leads_site_utm
  ON leads (site_slug, utm_source, utm_campaign);

CREATE INDEX IF NOT EXISTS idx_leads_site_phone
  ON leads (site_slug, phone);
