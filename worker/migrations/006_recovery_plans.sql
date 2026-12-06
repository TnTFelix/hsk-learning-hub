-- Migration 006: AI User Cache Isolation & Learning Companion Recovery Plans (R5 — schemaVersion 7 -> 20 tables)
CREATE TABLE IF NOT EXISTS recovery_plans (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  pack_minutes INTEGER NOT NULL DEFAULT 10,
  mood TEXT NOT NULL DEFAULT '',
  plan_json TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_recovery_plans_user_created
  ON recovery_plans (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS ai_user_cache (
  cache_key TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  feature TEXT NOT NULL,
  model TEXT NOT NULL,
  response_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ai_user_cache_owner
  ON ai_user_cache (user_id, expires_at);
