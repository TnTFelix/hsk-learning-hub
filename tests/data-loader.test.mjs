import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const require = createRequire(import.meta.url);
const Core = require(path.join(ROOT_DIR, 'core/srs-engine.js'));
const DataLoader = require(path.join(ROOT_DIR, 'core/data-loader.js'));
const legacyHsk = require(path.join(ROOT_DIR, 'data/hsk-data.js'));
const legacyPinyin = require(path.join(ROOT_DIR, 'data/pinyin-data.js'));
const legacyKnowledge = require(path.join(ROOT_DIR, 'data/knowledge-data.js'));

describe('R1 Lazy Data Packs, Compact Sync Payload & Offline Queue', () => {
  beforeEach(() => {
    DataLoader.resetMemoryCachesForTest();
    delete globalThis.HSK_DEFAULT_DATA;
    delete globalThis.HSK_PINYIN_DATA;
    delete globalThis.HSK_KNOWLEDGE_DATA;
    delete globalThis.HSK_PACK_MANIFEST;
    delete globalThis.HSK30_STANDARDS;
    delete globalThis.HSK_LEVEL_SUMMARY;
    delete globalThis.HSK_LEGACY_VOCAB_ID_MAP;
  });

  afterEach(() => {
    // Restore globals so any other tests in the same process aren't disturbed
    globalThis.HSK_DEFAULT_DATA = legacyHsk.HSK_DEFAULT_DATA;
    globalThis.HSK_LEGACY_VOCAB_ID_MAP = legacyHsk.HSK_LEGACY_VOCAB_ID_MAP;
    globalThis.HSK30_STANDARDS = legacyHsk.HSK30_STANDARDS;
    globalThis.HSK_PINYIN_DATA = legacyPinyin;
    globalThis.HSK_KNOWLEDGE_DATA = legacyKnowledge;
  });

  it('builds lossless JSON packs + extensible HSK 7-9 slot without HSK 7-9 data', () => {
    const meta = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/hsk-meta.json'), 'utf8'));
    assert.equal(meta.contentVersion, '1.2.0');
    assert.equal(meta.packs['7-9'].path, 'data/packs/level-7-9.json');
    assert.equal(meta.packs['7-9'].status, 'planned_post_r6');
    assert.equal(fs.existsSync(path.join(ROOT_DIR, 'data/packs/level-7-9.json')), false);

    let totalVocab = 0;
    const expectedVocabMap = { 1: 500, 2: 772, 3: 973, 4: 1000, 5: 1071, 6: 1140 };
    const expectedGrammarMap = { 1: 48, 2: 54, 3: 108, 4: 76, 5: 71, 6: 67 };
    for (const lvl of [1, 2, 3, 4, 5, 6]) {
      const pack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8'));
      assert.equal(pack.contentVersion, '1.2.0');
      assert.equal(pack.level, lvl);
      const expectedVocab = expectedVocabMap[lvl];
      const expectedGrammar = expectedGrammarMap[lvl];
      assert.equal(pack.data.vocab.length, expectedVocab);
      assert.equal(pack.data.grammar.length, expectedGrammar);
      totalVocab += pack.data.vocab.length;
    }
    assert.equal(totalVocab, 5456);

    const pyPack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/packs/level-0-pinyin.json'), 'utf8'));
    assert.equal(pyPack.data.tones.length, legacyPinyin.tones.length);
    assert.equal(pyPack.data.initialsGroups.length, legacyPinyin.initialsGroups.length);
    assert.equal(pyPack.data.finalsGroups.length, legacyPinyin.finalsGroups.length);
    assert.ok(pyPack.data.drills.length >= 44);
    const knPack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'data/packs/knowledge.json'), 'utf8'));
    assert.equal(knPack.items.length, legacyKnowledge.length);
  });

  it('lazy-loads only meta + requested active level (0 requests for 5 unopened levels)', async () => {
    const requestedUrls = [];
    const mockFetch = async (url) => {
      requestedUrls.push(url);
      const abs = path.join(ROOT_DIR, url);
      const raw = fs.readFileSync(abs, 'utf8');
      return { ok: true, status: 200, json: async () => JSON.parse(raw) };
    };

    await DataLoader.loadMeta(mockFetch);
    await DataLoader.ensureLevelPack(1, mockFetch);
    // Second call hits memory/IDB cache with zero additional fetches
    await DataLoader.ensureLevelPack(1, mockFetch);

    assert.deepEqual(requestedUrls, ['data/hsk-meta.json', 'data/packs/level-1.json']);
    assert.ok(globalThis.HSK_DEFAULT_DATA[1]?.vocab?.length > 200);
    for (const unopened of [2, 3, 4, 5, 6]) {
      assert.equal(globalThis.HSK_DEFAULT_DATA[unopened], undefined);
    }
    assert.equal(globalThis.HSK_PINYIN_DATA, undefined);
    assert.equal(globalThis.HSK_KNOWLEDGE_DATA, undefined);
  });

  it('compacts state_json below 150 KB even with 2,500 SRS records + 100 journals without data loss on SRS', () => {
    const srs = {};
    const now = 1700000000000;
    for (let i = 1; i <= 2500; i++) {
      const lvl = ((i - 1) % 6) + 1;
      srs[`hsk${lvl}-v${String(i).padStart(4, '0')}`] = Core.computeSrsRating(
        null,
        i % 7 === 0 ? 'forgot' : i % 3 === 0 ? 'vague' : 'mastered',
        now + i * 1000,
        ['meaning', 'reading', 'listening', 'usage'][i % 4]
      );
    }
    const journals = Array.from({ length: 100 }, (_, i) => ({
      id: `j-${i}`,
      createdAt: now + i * 60000,
      text: `Nhật ký học tập ngày ${i}: ôn từ vựng HSK và luyện đọc hiểu.`,
    }));

    const hugeState = Core.normalizeStateObject({
      activeLevel: 2,
      profile: {
        ageGroup: 'senior_work',
        fontScale: 'xlarge',
        simpleMode: true,
        onboardingCompleted: true,
      },
      srs,
      journals,
    });

    const payload = Core.prepareCloudSyncPayload(hugeState, legacyHsk.HSK_LEGACY_VOCAB_ID_MAP);
    const payloadBytes = Buffer.byteLength(JSON.stringify(payload), 'utf8');
    assert.ok(payloadBytes < 150000, `Expected < 150000 bytes, got ${payloadBytes}`);
    assert.equal(payload.srsFormat, 'compact-v1');
    assert.equal(payload.profile.ageGroup, 'senior_work');
    assert.equal(payload.profile.fontScale, 'xlarge');
    assert.equal(payload.profile.simpleMode, true);

    // Restoring normalized state preserves all 2,500 SRS items
    const restored = Core.normalizeStateObject(payload, legacyHsk.HSK_LEGACY_VOCAB_ID_MAP);
    assert.equal(Object.keys(restored.srs).length, 2500);
    assert.equal(restored.srs['hsk1-v0001'].level, 'mastered');
    assert.equal(restored.srs['hsk1-v0007'].level, 'forgot');
  });

  it('queues offline mutations in pendingSyncQueue and flushes cleanly when online', async () => {
    DataLoader.enqueuePendingSync({ type: 'progress_sync', updatedAt: 1001, level: 1 });
    DataLoader.enqueuePendingSync({ type: 'progress_sync', updatedAt: 2002, level: 2 });
    const q1 = DataLoader.getPendingSyncQueue();
    assert.equal(q1.length, 1);
    assert.equal(q1[0].updatedAt, 2002);
    assert.equal(q1[0].level, 2);

    let syncedItems = null;
    const res = await DataLoader.flushPendingSync(async (items) => {
      syncedItems = items;
      return true;
    });
    assert.equal(res.flushed, 1);
    assert.equal(res.remaining, 0);
    assert.equal(syncedItems.length, 1);
    assert.equal(DataLoader.getPendingSyncQueue().length, 0);
  });

  it('serves cached meta and active level cleanly when network fails offline (O1-O2 fallback)', async () => {
    const okFetch = async (url) => {
      const abs = path.join(ROOT_DIR, url);
      const raw = fs.readFileSync(abs, 'utf8');
      return { ok: true, status: 200, json: async () => JSON.parse(raw) };
    };
    await DataLoader.loadMeta(okFetch);
    await DataLoader.ensureLevelPack(1, okFetch);

    // Simulate reload with in-memory/IDB cache intact while network throws offline TypeError
    delete globalThis.HSK_DEFAULT_DATA;
    delete globalThis.HSK_PACK_MANIFEST;
    delete globalThis.HSK30_STANDARDS;
    delete globalThis.HSK_LEVEL_SUMMARY;

    const offlineFetch = async () => {
      throw new TypeError('Failed to fetch (Offline)');
    };

    const meta = await DataLoader.loadMeta(offlineFetch);
    assert.equal(meta.contentVersion, '1.2.0');
    const lvl1 = await DataLoader.ensureLevelPack(1, offlineFetch);
    assert.equal(lvl1.vocab.length, 500);
  });

  it('downloads Pinyin audio in batches of 20 and clears media caches without touching SRS state', async () => {
    const fakeStore = new Map();
    const fakeAudioCache = {
      async match(k) { return fakeStore.get(k) || undefined; },
      async put(k, v) { fakeStore.set(k, v); },
      async keys() { return Array.from(fakeStore.keys()); },
    };
    const deletedCaches = [];
    const origCaches = globalThis.caches;
    globalThis.caches = {
      async open(name) {
        if (name === DataLoader.AUDIO_CACHE_NAME) return fakeAudioCache;
        return { async keys() { return []; } };
      },
      async delete(name) {
        deletedCaches.push(name);
        if (name === DataLoader.AUDIO_CACHE_NAME) fakeStore.clear();
        return true;
      },
    };
    try {
      const files = Array.from({ length: 45 }, (_, i) => `assets/audio/pinyin/s${i}.mp3`);
      const batches = [];
      const mockFetch = async (url) => {
        if (url === 'assets/audio/pinyin/manifest.json') {
          return { ok: true, status: 200, json: async () => ({ totalBytes: 500000, files }) };
        }
        return { ok: true, status: 200, clone() { return { url }; } };
      };
      const res = await DataLoader.downloadPinyinOfflinePack({
        batchSize: 20,
        fetchFn: mockFetch,
        onProgress: (p) => batches.push(p.completed),
      });
      assert.equal(res.total, 45);
      assert.equal(res.downloaded, 45);
      assert.deepEqual(batches, [20, 40, 45]);
      assert.equal(fakeStore.size, 45);

      const cleared = await DataLoader.clearMediaOfflineCaches();
      assert.equal(cleared.srsPreserved, true);
      assert.ok(deletedCaches.includes(DataLoader.AUDIO_CACHE_NAME));
      assert.ok(deletedCaches.includes(DataLoader.STROKES_CACHE_NAME));
      assert.equal(fakeStore.size, 0);
    } finally {
      globalThis.caches = origCaches;
    }
  });
});
