-- Phase 1 (P0-1): Persistent Daily AI Quota per User on Cloudflare D1
-- Non-destructive migration: preserves all existing 12 tables.

CREATE TABLE IF NOT EXISTS ai_daily_quotas (
  user_id TEXT NOT NULL,
  date_key TEXT NOT NULL,
  used_count INTEGER NOT NULL DEFAULT 0,
  daily_limit INTEGER NOT NULL DEFAULT 20,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, date_key)
);
CREATE INDEX IF NOT EXISTS idx_ai_daily_quotas_date ON ai_daily_quotas (date_key, updated_at DESC);
