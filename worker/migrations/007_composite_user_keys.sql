-- P0 Hardening: Composite (user_id, id) primary keys for user_mistakes & learning_journals
-- Prevents cross-user row overwrites when deterministic question/journal IDs collide across accounts.
-- Non-destructive migration: copies all existing rows into the new tables before swapping.

CREATE TABLE IF NOT EXISTS user_mistakes_v2 (
  id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  category TEXT NOT NULL,
  skill TEXT NOT NULL,
  level INTEGER NOT NULL,
  prompt TEXT NOT NULL,
  correct_answer TEXT,
  user_answer TEXT,
  resolved INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, id)
);

INSERT OR IGNORE INTO user_mistakes_v2 (
  id, user_id, category, skill, level, prompt, correct_answer, user_answer, resolved, created_at, updated_at
)
SELECT
  id, user_id, category, skill, level, prompt, correct_answer, user_answer, resolved, created_at, updated_at
FROM user_mistakes;

DROP TABLE user_mistakes;
ALTER TABLE user_mistakes_v2 RENAME TO user_mistakes;
CREATE INDEX IF NOT EXISTS idx_user_mistakes_user_time ON user_mistakes (user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS learning_journals_v2 (
  id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  date_key TEXT NOT NULL,
  reflection_text TEXT NOT NULL,
  tags_json TEXT,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, id)
);

INSERT OR IGNORE INTO learning_journals_v2 (
  id, user_id, date_key, reflection_text, tags_json, created_at
)
SELECT
  id, user_id, date_key, reflection_text, tags_json, created_at
FROM learning_journals;

DROP TABLE learning_journals;
ALTER TABLE learning_journals_v2 RENAME TO learning_journals;
CREATE INDEX IF NOT EXISTS idx_journals_user_time ON learning_journals (user_id, created_at DESC);
