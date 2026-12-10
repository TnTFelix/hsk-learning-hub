import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
}

describe('P0 Security, Offline, Sync & UI Hardening', () => {
  it('defines --jade, --jade-soft, and --text-muted in both :root and [data-theme="dark"] in style.css', () => {
    const css = readText('style.css');
    const rootBlockMatch = css.match(/^:root\s*\{([\s\S]*?)^\}/m);
    assert.ok(rootBlockMatch, 'Missing :root block');
    for (const token of ['--jade:', '--jade-soft:', '--text-muted:']) {
      assert.ok(rootBlockMatch[1].includes(token), `Missing ${token} in :root`);
    }

    const darkBlockMatch = css.match(/\[data-theme='dark'\]\s*\{([\s\S]*?)^\}/m);
    assert.ok(darkBlockMatch, 'Missing dark theme block');
    for (const token of ['--jade:', '--jade-soft:', '--text-muted:']) {
      assert.ok(darkBlockMatch[1].includes(token), `Missing ${token} in [data-theme='dark']`);
    }
  });

  it('hardens app.js against CSP inline onclick, theme icon wipe, missing legacy map symbol, global essay cache, and blind sync overwrite', () => {
    const appJs = readText('app.js');

    assert.equal(/\bonclick=/i.test(appJs), false, 'Found forbidden inline onclick= in app.js');
    assert.equal(
      /(?<!globalThis\.)\bHSK_LEGACY_VOCAB_ID_MAP\b/.test(appJs),
      false,
      'Found bare HSK_LEGACY_VOCAB_ID_MAP ReferenceError risk in app.js'
    );
    assert.match(appJs, /Core\.prepareCloudSyncPayload\(state,\s*getLegacyIdMap\(\)\)/);
    assert.match(appJs, /document\.readyState === 'complete'/);
    assert.match(appJs, /function syncCloudProgressSafely\(/);
    assert.match(appJs, /flushPendingSync\?\.\(\(\) => syncCloudProgressSafely\(\)\)/);
    assert.match(appJs, /function updateThemeToggleButton\(/);
    assert.equal(
      /textContent\s*=\s*(next|savedTheme)\s*===\s*'dark'\s*\?\s*''\s*:\s*''/.test(appJs),
      false,
      'Theme toggle still wipes its SVG icon with empty textContent'
    );

    const reviewStart = appJs.indexOf('async function handleAiReviewExplain');
    const mistakeStart = appJs.indexOf('async function handleAiMistakeExplain');
    const apiModalStart = appJs.indexOf('function openApiModal()');
    assert.ok(reviewStart > 0 && mistakeStart > reviewStart && apiModalStart > mistakeStart);
    const reviewBody = appJs.slice(reviewStart, mistakeStart);
    const mistakeBody = appJs.slice(mistakeStart, apiModalStart);
    assert.ok(reviewBody.includes("cacheScope: 'user'"));
    assert.ok(mistakeBody.includes("cacheScope: 'user'"));
    assert.match(appJs, /feature:\s*'chat_summary'/);
    assert.match(appJs, /feature:\s*'ai_mock_gen'/);
    assert.match(appJs, /feature:\s*'ai_news'/);
  });

  it('prevents sw.js from swallowing cache.addAll errors or caching stroke 404/500 responses', () => {
    const swJs = readText('sw.js');
    const installMatch = swJs.match(/self\.addEventListener\('install'[\s\S]*?^\}\);/m);
    assert.ok(installMatch, 'Missing install listener in sw.js');
    assert.equal(
      installMatch[0].includes('.catch('),
      false,
      'sw.js install listener must not swallow cache.addAll failures'
    );
    assert.equal(
      swJs.includes("res.type === 'cors'"),
      false,
      'sw.js must not cache non-200 CORS responses (e.g. 404/500)'
    );
  });

  it('hardens worker/src/index.js CORS, /tts normalization & auth/rate-limit, Pro model restriction, server-derived cacheKey, post-200 quota, and composite D1 upserts', () => {
    const workerJs = readText('worker/src/index.js');

    assert.match(workerJs, /Access-Control-Allow-Headers[\s\S]*?X-AI-Cache-Scope/);
    assert.match(workerJs, /Access-Control-Expose-Headers[\s\S]*?X-AI-Cache-Scope/);
    assert.match(workerJs, /ADMIN_ONLY_MODELS\s*=\s*new Set\(\['gemini-3\.1-pro-preview',\s*'gemini-2\.5-pro'\]\)/);
    assert.match(workerJs, /ADMIN_ONLY_MODELS\.has\(model\) && !adminActor/);
    assert.match(workerJs, /https:\/\/tts-cache\.internal\/tts/);
    assert.match(workerJs, /tts-live:/);
    assert.match(workerJs, /ON CONFLICT\(user_id, id\) DO UPDATE/);
    assert.match(workerJs, /INSERT INTO learning_journals[\s\S]*?ON CONFLICT\(user_id, id\) DO UPDATE/);
    assert.match(workerJs, /async function sha256Hex\(/);
    assert.match(workerJs, /const serverCacheKey =|serverCacheKey = allowGlobalCache/);
    assert.match(workerJs, /aiFeature === 'ai_speaking'/);
    assert.match(workerJs, /upstream\.status === 200 && !adminActor && userActor && env\?\.DB/);

    const quotaConsumeIdx = workerJs.indexOf('consumeUserAiQuota(env, userActor.user.id)');
    const upstreamFetchIdx = workerJs.indexOf('const upstream = await fetch(upstreamUrl');
    assert.ok(quotaConsumeIdx > upstreamFetchIdx && upstreamFetchIdx > 0, 'Quota must be consumed after upstream fetch');
  });

  it('includes D1 migration 007_composite_user_keys.sql for user_mistakes and learning_journals', () => {
    const sql = readText('worker/migrations/007_composite_user_keys.sql');
    assert.match(sql, /CREATE TABLE IF NOT EXISTS user_mistakes_v2[\s\S]*?PRIMARY KEY \(user_id, id\)/);
    assert.match(sql, /CREATE TABLE IF NOT EXISTS learning_journals_v2[\s\S]*?PRIMARY KEY \(user_id, id\)/);
  });
});
