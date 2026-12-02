-- P1.1: Parallel Schema Expansion for HSK Hub Learning Platform (HSK 1-6)
-- Non-destructive migration: preserves `users` and `user_progress` tables 100%.

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id TEXT PRIMARY KEY,
  current_level INTEGER NOT NULL DEFAULT 1,
  target_level INTEGER NOT NULL DEFAULT 3,
  daily_goal_minutes INTEGER NOT NULL DEFAULT 20,
  daily_goal_cards INTEGER NOT NULL DEFAULT 20,
  weekly_goal_days INTEGER NOT NULL DEFAULT 5,
  learning_focus TEXT NOT NULL DEFAULT 'balanced',
  onboarding_completed INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS placement_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  recommended_level INTEGER NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  breakdown_json TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_placement_user_time ON placement_attempts (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS study_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  skill TEXT NOT NULL,
  level INTEGER NOT NULL,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  items_count INTEGER NOT NULL DEFAULT 0,
  accuracy REAL NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_time ON study_sessions (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS srs_reviews (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  vocab_id TEXT NOT NULL,
  facet TEXT NOT NULL DEFAULT 'meaning',
  rating TEXT NOT NULL,
  interval_days REAL NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_srs_reviews_user_time ON srs_reviews (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS user_mistakes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  category TEXT NOT NULL,
  skill TEXT NOT NULL,
  level INTEGER NOT NULL,
  prompt TEXT NOT NULL,
  correct_answer TEXT,
  user_answer TEXT,
  resolved INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_user_mistakes_user_time ON user_mistakes (user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS ai_usage_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  feature TEXT NOT NULL,
  model TEXT NOT NULL,
  status_code INTEGER NOT NULL,
  latency_ms INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ai_usage_time ON ai_usage_logs (created_at DESC);

CREATE TABLE IF NOT EXISTS content_reviews (
  id TEXT PRIMARY KEY,
  level INTEGER NOT NULL,
  content_type TEXT NOT NULL,
  title TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  created_by TEXT,
  reviewed_by TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_content_reviews_status_time ON content_reviews (status, updated_at DESC);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id TEXT PRIMARY KEY,
  admin_actor TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  detail_json TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_time ON admin_audit_logs (created_at DESC);
