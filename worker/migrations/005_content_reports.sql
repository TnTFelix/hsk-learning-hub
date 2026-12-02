-- Migration 005: Content Quality Reports (R2a Gate 1 — schemaVersion 6 -> 18 tables)
CREATE TABLE IF NOT EXISTS content_reports (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  item_type TEXT NOT NULL,
  item_id TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  error_type TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  content_version TEXT NOT NULL DEFAULT '1.1.0',
  status TEXT NOT NULL DEFAULT 'open',
  resolution_note TEXT NOT NULL DEFAULT '',
  resolved_by TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_content_reports_status_created
  ON content_reports (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_content_reports_item_status
  ON content_reports (item_id, status);

CREATE INDEX IF NOT EXISTS idx_content_reports_user_created
  ON content_reports (user_id, created_at DESC);
