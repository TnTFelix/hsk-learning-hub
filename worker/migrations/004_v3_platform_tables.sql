-- Phases 2-6: V3 Platform Tables (AI Cache, Learning Contracts, Journals & Knowledge Library)
-- Non-destructive migration: preserves all existing 13 tables.

CREATE TABLE IF NOT EXISTS ai_response_cache (
  cache_key TEXT PRIMARY KEY,
  feature TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  model TEXT NOT NULL,
  response_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ai_cache_expires ON ai_response_cache (expires_at);

CREATE TABLE IF NOT EXISTS learning_contracts (
  user_id TEXT PRIMARY KEY,
  weekly_minutes_goal INTEGER NOT NULL DEFAULT 100,
  weekly_days_goal INTEGER NOT NULL DEFAULT 5,
  focus_skill TEXT NOT NULL DEFAULT 'balanced',
  note TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS learning_journals (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  date_key TEXT NOT NULL,
  reflection_text TEXT NOT NULL,
  tags_json TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_journals_user_time ON learning_journals (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS knowledge_articles (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  hanzi TEXT NOT NULL DEFAULT '',
  pinyin TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  examples_json TEXT,
  related_vocab_json TEXT,
  tags_json TEXT,
  source_label TEXT NOT NULL DEFAULT 'Biên soạn HSK Hub',
  source_url TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'published',
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_knowledge_cat_lvl ON knowledge_articles (status, category, level);
