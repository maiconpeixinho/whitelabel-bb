-- Shared D1 schema for all smoke-test product landing pages

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  site_slug TEXT NOT NULL,
  email TEXT NOT NULL,
  equipment_interest TEXT,
  intent_note TEXT,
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

CREATE INDEX IF NOT EXISTS idx_leads_site_created
  ON leads (site_slug, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_leads_site_email
  ON leads (site_slug, email);

CREATE INDEX IF NOT EXISTS idx_leads_site_utm
  ON leads (site_slug, utm_source, utm_campaign);

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  site_slug TEXT NOT NULL,
  event_type TEXT NOT NULL,
  utm_source TEXT,
  utm_campaign TEXT,
  referrer TEXT,
  country TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_events_site_type_created
  ON events (site_slug, event_type, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_events_site_utm
  ON events (site_slug, utm_source, event_type);
