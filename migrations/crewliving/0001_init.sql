-- Cedar Rapids Crew Living D1 schema (crewliving-leads)

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  site_slug TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'housing',
  name TEXT,
  phone TEXT,
  email TEXT,
  move_in_date TEXT,
  length_of_stay TEXT,
  party_size TEXT,
  budget_range TEXT,
  preferred_area TEXT,
  job_site TEXT,
  employer TEXT,
  needs TEXT,
  note TEXT,
  page TEXT,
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

CREATE INDEX IF NOT EXISTS idx_crew_leads_created
  ON leads (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_crew_leads_email
  ON leads (email);

CREATE TABLE IF NOT EXISTS provider_leads (
  id TEXT PRIMARY KEY,
  site_slug TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'provider',
  name TEXT,
  company TEXT,
  phone TEXT,
  email TEXT,
  property_type TEXT,
  towns_served TEXT,
  note TEXT,
  page TEXT,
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

CREATE INDEX IF NOT EXISTS idx_provider_leads_created
  ON provider_leads (created_at DESC);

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

CREATE INDEX IF NOT EXISTS idx_crew_events_type_created
  ON events (event_type, created_at DESC);
