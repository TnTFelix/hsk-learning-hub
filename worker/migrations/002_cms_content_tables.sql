-- Gói B: CMS Content & Versioning Tables for HSK 3.0 (GF0025-2021)
-- Non-destructive migration: preserves all existing 10 tables.

CREATE TABLE IF NOT EXISTS cms_items (
  id TEXT PRIMARY KEY,
  level INTEGER NOT NULL,
  item_type TEXT NOT NULL,
  topic TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  source_label TEXT NOT NULL DEFAULT 'HSK 3.0 (GF0025-2021)',
  status TEXT NOT NULL DEFAULT 'published',
  version INTEGER NOT NULL DEFAULT 1,
  updated_by TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_cms_items_lvl_status ON cms_items (level, status, updated_at DESC);

CREATE TABLE IF NOT EXISTS content_versions (
  id TEXT PRIMARY KEY,
  level INTEGER NOT NULL,
  version_tag TEXT NOT NULL,
  summary TEXT,
  published_by TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_content_versions_lvl_time ON content_versions (level, created_at DESC);
