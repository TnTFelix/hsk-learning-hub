/* ==========================================================================
   HSK Learning & Practice Hub — Lazy Pack Loader, IndexedDB Cache & Offline Sync Queue
   Pure zero-build UMD module (Browser globalThis.HSKDataLoader + Node CJS)
   ========================================================================== */

(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKDataLoader = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function (root) {
  'use strict';

  const IDB_NAME = 'hsk_hub_packs_v1';
  const IDB_VERSION = 1;
  const IDB_STORE = 'packs';
  const USER_IDB_NAME = 'hsk_hub_userdata_v1';
  const USER_IDB_VERSION = 1;
  const USER_IDB_STORE = 'kv';
  const AUDIO_CACHE_NAME = 'hsk-audio-v1';
  const STROKES_CACHE_NAME = 'hsk-hanzi-strokes-v1';
  const PENDING_SYNC_KEY = 'hsk_hub_pending_sync_v1';
  const MAX_PENDING_ITEMS = 50;

  const memoryPackStore = new Map();
  const memoryUserStore = new Map();
  const inflightMap = new Map();
  let dbPromise = null;
  let userDbPromise = null;
  let memoryPendingQueue = [];

  function resolveFetch(fetchFn) {
    if (typeof fetchFn === 'function') return fetchFn;
    if (root && typeof root.fetch === 'function') return root.fetch.bind(root);
    if (typeof fetch === 'function') return fetch;
    return null;
  }

  function hasLegacySrsKeys(rawSrs) {
    if (!rawSrs || typeof rawSrs !== 'object') return false;
    return Object.keys(rawSrs).some((k) => /^hsk\d+-vx/i.test(String(k)));
  }

  // --------------------------------------------------------------------------
  // IndexedDB Pack Store (graceful fallback to in-memory Map)
  // --------------------------------------------------------------------------
  function openPackDb() {
    if (dbPromise) return dbPromise;
    const idb = root && root.indexedDB;
    if (!idb || typeof idb.open !== 'function') {
      dbPromise = Promise.resolve(null);
      return dbPromise;
    }
    dbPromise = new Promise((resolve) => {
      try {
        const req = idb.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function idbGet(id) {
    const db = await openPackDb();
    if (!db) return memoryPackStore.get(id) || null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || memoryPackStore.get(id) || null);
        req.onerror = () => resolve(memoryPackStore.get(id) || null);
      } catch (_) {
        resolve(memoryPackStore.get(id) || null);
      }
    });
  }

  async function idbSet(id, contentVersion, payload) {
    const record = {
      id,
      contentVersion: String(contentVersion || '1.0.0'),
      updatedAt: Date.now(),
      payload,
    };
    memoryPackStore.set(id, record);
    const db = await openPackDb();
    if (!db) return record;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(record);
        tx.oncomplete = () => resolve(record);
        tx.onerror = () => resolve(record);
      } catch (_) {
        resolve(record);
      }
    });
  }

  // --------------------------------------------------------------------------
  // IndexedDB User KV Store (user progress state, imported exams & exam drafts)
  // --------------------------------------------------------------------------
  function openUserDb() {
    if (userDbPromise) return userDbPromise;
    const idb = root && root.indexedDB;
    if (!idb || typeof idb.open !== 'function') {
      userDbPromise = Promise.resolve(null);
      return userDbPromise;
    }
    userDbPromise = new Promise((resolve) => {
      try {
        const req = idb.open(USER_IDB_NAME, USER_IDB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(USER_IDB_STORE)) {
            db.createObjectStore(USER_IDB_STORE, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return userDbPromise;
  }

  async function idbUserGet(key) {
    const k = String(key || '').trim();
    if (!k) return null;
    const db = await openUserDb();
    if (!db) return memoryUserStore.has(k) ? memoryUserStore.get(k) : null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(USER_IDB_STORE, 'readonly');
        const req = tx.objectStore(USER_IDB_STORE).get(k);
        req.onsuccess = () => {
          const rec = req.result;
          resolve(rec && 'value' in rec ? rec.value : memoryUserStore.has(k) ? memoryUserStore.get(k) : null);
        };
        req.onerror = () => resolve(memoryUserStore.has(k) ? memoryUserStore.get(k) : null);
      } catch (_) {
        resolve(memoryUserStore.has(k) ? memoryUserStore.get(k) : null);
      }
    });
  }

  async function idbUserSet(key, value) {
    const k = String(key || '').trim();
    if (!k) return false;
    memoryUserStore.set(k, value);
    const db = await openUserDb();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(USER_IDB_STORE, 'readwrite');
        tx.objectStore(USER_IDB_STORE).put({ key: k, value, updatedAt: Date.now() });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function idbUserDelete(key) {
    const k = String(key || '').trim();
    if (!k) return false;
    memoryUserStore.delete(k);
    const db = await openUserDb();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(USER_IDB_STORE, 'readwrite');
        tx.objectStore(USER_IDB_STORE).delete(k);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  // --------------------------------------------------------------------------
  // Pack Fetching with Version-Aware Cache + Offline Fallback
  // --------------------------------------------------------------------------
  async function fetchJsonWithCache({ id, url, expectedVersion = '', fetchFn = null, bypassCache = false }) {
    const cached = bypassCache ? null : await idbGet(id);
    if (cached && cached.payload && (!expectedVersion || cached.contentVersion === expectedVersion)) {
      return { payload: cached.payload, fromCache: true };
    }

    const fetcher = resolveFetch(fetchFn);
    if (!fetcher) {
      if (cached && cached.payload) return { payload: cached.payload, fromCache: true };
      throw new Error(`Fetch unavailable for ${url}`);
    }

    try {
      const res = await fetcher(url, { cache: 'no-cache' });
      if (!res || !res.ok) {
        throw new Error(`HTTP ${res ? res.status : 0} for ${url}`);
      }
      const payload = await res.json();
      const version = (payload && payload.contentVersion) || expectedVersion || '1.0.0';
      await idbSet(id, version, payload);
      return { payload, fromCache: false };
    } catch (err) {
      if (cached && cached.payload) {
        return { payload: cached.payload, fromCache: true };
      }
      throw err;
    }
  }

  function applyMetaToRoot(meta) {
    if (!meta || typeof meta !== 'object' || !root) return;
    if (meta.contentVersion) root.HSK_CONTENT_VERSION = meta.contentVersion;
    if (meta.standards) root.HSK30_STANDARDS = meta.standards;
    if (meta.levelSummary) root.HSK_LEVEL_SUMMARY = meta.levelSummary;
    if (meta.packs) root.HSK_PACK_MANIFEST = meta.packs;
    if (meta.legacyVocabIdMap && typeof meta.legacyVocabIdMap === 'object') {
      root.HSK_LEGACY_VOCAB_ID_MAP = meta.legacyVocabIdMap;
    }
    if (!root.HSK_DEFAULT_DATA || typeof root.HSK_DEFAULT_DATA !== 'object') {
      root.HSK_DEFAULT_DATA = {};
    }
  }

  function getMeta() {
    if (!root) return null;
    if (!root.HSK_LEVEL_SUMMARY && !root.HSK_PACK_MANIFEST && !root.HSK30_STANDARDS) {
      return null;
    }
    return {
      contentVersion: root.HSK_CONTENT_VERSION || '1.0.0',
      standards: root.HSK30_STANDARDS || {},
      levelSummary: root.HSK_LEVEL_SUMMARY || {},
      packs: root.HSK_PACK_MANIFEST || {},
    };
  }

  async function loadMeta(fetchFn = null) {
    if (root && root.HSK_PACK_MANIFEST && root.HSK30_STANDARDS && root.HSK_LEVEL_SUMMARY) {
      return {
        contentVersion: root.HSK_CONTENT_VERSION || '1.0.0',
        standards: root.HSK30_STANDARDS,
        levelSummary: root.HSK_LEVEL_SUMMARY,
        packs: root.HSK_PACK_MANIFEST,
      };
    }

    if (inflightMap.has('meta')) return inflightMap.get('meta');

    const task = (async () => {
      const fetcher = resolveFetch(fetchFn);
      const cached = await idbGet('meta');
      let meta = null;
      if (fetcher) {
        try {
          const res = await fetcher('data/hsk-meta.json', { cache: 'no-cache' });
          if (res && res.ok) {
            meta = await res.json();
            await idbSet('meta', meta?.contentVersion || '1.0.0', meta);
          }
        } catch (_) {
          // Offline fallback handled below
        }
      }
      if (!meta && cached && cached.payload) {
        meta = cached.payload;
      }
      if (!meta) {
        throw new Error('Không tải được danh mục HSK (hsk-meta.json).');
      }
      applyMetaToRoot(meta);
      return meta;
    })().finally(() => {
      inflightMap.delete('meta');
    });

    inflightMap.set('meta', task);
    return task;
  }

  function getPackUrl(key, fallbackPath) {
    const manifest = root && root.HSK_PACK_MANIFEST;
    const entry = manifest && manifest[String(key)];
    if (entry && entry.status === 'published' && entry.path) {
      return entry.path;
    }
    return fallbackPath;
  }

  async function ensureLevelPack(level, fetchFn = null) {
    const lvl = Number(level);
    if (![1, 2, 3, 4, 5, 6].includes(lvl)) {
      throw new Error(`Invalid HSK level: ${level}`);
    }
    if (root && root.HSK_DEFAULT_DATA && root.HSK_DEFAULT_DATA[lvl]?.vocab) {
      return root.HSK_DEFAULT_DATA[lvl];
    }

    const key = `level-${lvl}`;
    if (inflightMap.has(key)) return inflightMap.get(key);

    const task = (async () => {
      if (root && !root.HSK_PACK_MANIFEST) {
        await loadMeta(fetchFn).catch(() => null);
      }
      const expectedVersion = (root && root.HSK_CONTENT_VERSION) || '1.0.0';
      const url = getPackUrl(lvl, `data/packs/level-${lvl}.json`);
      const { payload } = await fetchJsonWithCache({
        id: key,
        url,
        expectedVersion,
        fetchFn,
      });
      const data = payload && payload.data ? payload.data : payload;
      if (root) {
        root.HSK_DEFAULT_DATA = root.HSK_DEFAULT_DATA || {};
        root.HSK_DEFAULT_DATA[lvl] = data;
      }
      return data;
    })().finally(() => {
      inflightMap.delete(key);
    });

    inflightMap.set(key, task);
    return task;
  }

  async function ensurePinyinPack(fetchFn = null) {
    if (root && root.HSK_PINYIN_DATA && Array.isArray(root.HSK_PINYIN_DATA.tones)) {
      return root.HSK_PINYIN_DATA;
    }
    const key = 'level-0-pinyin';
    if (inflightMap.has(key)) return inflightMap.get(key);

    const task = (async () => {
      const expectedVersion = (root && root.HSK_CONTENT_VERSION) || '1.0.0';
      const url = getPackUrl(0, 'data/packs/level-0-pinyin.json');
      const { payload } = await fetchJsonWithCache({
        id: key,
        url,
        expectedVersion,
        fetchFn,
      });
      const data = payload && payload.data ? payload.data : payload;
      if (root) root.HSK_PINYIN_DATA = data;
      return data;
    })().finally(() => {
      inflightMap.delete(key);
    });

    inflightMap.set(key, task);
    return task;
  }

  async function ensureKnowledgePack(fetchFn = null) {
    if (root && Array.isArray(root.HSK_KNOWLEDGE_DATA) && root.HSK_KNOWLEDGE_DATA.length) {
      return root.HSK_KNOWLEDGE_DATA;
    }
    const key = 'knowledge';
    if (inflightMap.has(key)) return inflightMap.get(key);

    const task = (async () => {
      const expectedVersion = (root && root.HSK_CONTENT_VERSION) || '1.0.0';
      const url = getPackUrl('knowledge', 'data/packs/knowledge.json');
      const { payload } = await fetchJsonWithCache({
        id: key,
        url,
        expectedVersion,
        fetchFn,
      });
      const items = Array.isArray(payload?.items) ? payload.items : Array.isArray(payload) ? payload : [];
      if (root) root.HSK_KNOWLEDGE_DATA = items;
      return items;
    })().finally(() => {
      inflightMap.delete(key);
    });

    inflightMap.set(key, task);
    return task;
  }

  async function ensurePublishedKnowledgeCache(proxyUrl, fetchFn = null) {
    const cleanUrl = String(proxyUrl || '').trim().replace(/\/+$/, '');
    if (!cleanUrl) {
      const cached = await idbGet('knowledge-published').catch(() => null);
      return Array.isArray(cached?.payload?.items) ? cached.payload.items : [];
    }
    const { payload } = await fetchJsonWithCache({
      id: 'knowledge-published',
      url: `${cleanUrl}/knowledge/published`,
      expectedVersion: '',
      fetchFn,
      bypassCache: true,
    }).catch(async () => {
      const cached = await idbGet('knowledge-published').catch(() => null);
      return { payload: cached?.payload || { items: [] } };
    });
    return Array.isArray(payload?.items) ? payload.items : [];
  }

  async function ensureLegacyVocabMap(fetchFn = null) {
    if (root && root.HSK_LEGACY_VOCAB_ID_MAP && Object.keys(root.HSK_LEGACY_VOCAB_ID_MAP).length) {
      return root.HSK_LEGACY_VOCAB_ID_MAP;
    }
    const key = 'legacy-vocab-map';
    if (inflightMap.has(key)) return inflightMap.get(key);

    const task = (async () => {
      const expectedVersion = (root && root.HSK_CONTENT_VERSION) || '1.0.0';
      const url = getPackUrl('legacyMap', 'data/packs/legacy-vocab-map.json');
      const { payload } = await fetchJsonWithCache({
        id: key,
        url,
        expectedVersion,
        fetchFn,
      });
      const map = payload && payload.map ? payload.map : payload || {};
      if (root) root.HSK_LEGACY_VOCAB_ID_MAP = map;
      return map;
    })().finally(() => {
      inflightMap.delete(key);
    });

    inflightMap.set(key, task);
    return task;
  }

  // --------------------------------------------------------------------------
  // Offline Pending Sync Queue (O1-O3)
  // --------------------------------------------------------------------------
  function readQueueStorage() {
    try {
      const ls = root && root.localStorage;
      if (ls && typeof ls.getItem === 'function') {
        const raw = ls.getItem(PENDING_SYNC_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (_) {}
    return [...memoryPendingQueue];
  }

  function writeQueueStorage(queue) {
    const safe = Array.isArray(queue) ? queue.slice(-MAX_PENDING_ITEMS) : [];
    memoryPendingQueue = safe;
    try {
      const ls = root && root.localStorage;
      if (ls && typeof ls.setItem === 'function') {
        ls.setItem(PENDING_SYNC_KEY, JSON.stringify(safe));
      }
    } catch (_) {}
    return safe;
  }

  function getPendingSyncQueue() {
    return readQueueStorage();
  }

  function enqueuePendingSync(entry) {
    const queue = readQueueStorage();
    const item = {
      type: String(entry?.type || 'progress_sync'),
      at: Number(entry?.at) || Date.now(),
      updatedAt: Number(entry?.updatedAt) || Date.now(),
      level: entry?.level ?? null,
    };
    // Coalesce repeated full-state progress_sync items into the newest timestamp
    if (item.type === 'progress_sync') {
      const filtered = queue.filter((q) => q.type !== 'progress_sync');
      filtered.push(item);
      return writeQueueStorage(filtered);
    }
    queue.push(item);
    return writeQueueStorage(queue);
  }

  function clearPendingSyncQueue() {
    memoryPendingQueue = [];
    try {
      const ls = root && root.localStorage;
      if (ls && typeof ls.removeItem === 'function') {
        ls.removeItem(PENDING_SYNC_KEY);
      }
    } catch (_) {}
  }

  async function flushPendingSync(syncFn) {
    const queue = readQueueStorage();
    if (!queue.length) return { flushed: 0, remaining: 0 };
    if (typeof syncFn !== 'function') return { flushed: 0, remaining: queue.length };

    const ok = await syncFn(queue);
    if (ok) {
      clearPendingSyncQueue();
      return { flushed: queue.length, remaining: 0 };
    }
    return { flushed: 0, remaining: queue.length };
  }

  // --------------------------------------------------------------------------
  // Media Offline Pack Downloader (Batches of 20) & Selective Cache Clear (R2a)
  // --------------------------------------------------------------------------
  async function getOfflineStorageStats() {
    const cacheStorage = root && root.caches;
    let audioCount = 0;
    let strokeCount = 0;
    if (cacheStorage && typeof cacheStorage.open === 'function') {
      try {
        const aCache = await cacheStorage.open(AUDIO_CACHE_NAME);
        audioCount = (await aCache.keys()).length;
      } catch (_) {}
      try {
        const sCache = await cacheStorage.open(STROKES_CACHE_NAME);
        strokeCount = (await sCache.keys()).length;
      } catch (_) {}
    }
    let usageBytes = null;
    let quotaBytes = null;
    const nav = root && root.navigator;
    if (nav && nav.storage && typeof nav.storage.estimate === 'function') {
      try {
        const est = await nav.storage.estimate();
        usageBytes = Number(est?.usage) || 0;
        quotaBytes = Number(est?.quota) || 0;
      } catch (_) {}
    }
    return { audioCount, strokeCount, usageBytes, quotaBytes };
  }

  async function downloadPinyinOfflinePack(opts = {}) {
    const batchSize = Math.max(1, Math.min(20, Number(opts.batchSize) || 20));
    const onProgress = typeof opts.onProgress === 'function' ? opts.onProgress : () => {};
    const fetcher = resolveFetch(opts.fetchFn);
    if (!fetcher) throw new Error('Fetch API không khả dụng.');

    let estimate = null;
    const nav = root && root.navigator;
    if (nav && nav.storage && typeof nav.storage.estimate === 'function') {
      try {
        estimate = await nav.storage.estimate();
      } catch (_) {}
    }

    const manRes = await fetcher('assets/audio/pinyin/manifest.json', { cache: 'no-cache' });
    if (!manRes || !manRes.ok) {
      throw new Error('Không tải được danh mục audio Pinyin.');
    }
    const manifest = await manRes.json();
    const files = Array.isArray(manifest?.files) ? manifest.files : [];
    const total = files.length;
    if (!total) return { total: 0, downloaded: 0, skipped: 0, failed: 0, estimate };

    const needBytes = Number(manifest.totalBytes) || 8500000;
    if (estimate && estimate.quota && estimate.usage !== undefined) {
      const freeBytes = Math.max(0, Number(estimate.quota) - Number(estimate.usage));
      if (freeBytes < needBytes * 1.1) {
        throw new Error('Bộ nhớ thiết bị gần đầy, không đủ dung lượng tải gói audio (~8 MB).');
      }
    }

    const cacheStorage = root && root.caches;
    const cache = cacheStorage && typeof cacheStorage.open === 'function'
      ? await cacheStorage.open(AUDIO_CACHE_NAME)
      : null;

    let downloaded = 0;
    let skipped = 0;
    let failed = 0;

    for (let i = 0; i < files.length; i += batchSize) {
      const batch = files.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (fileUrl) => {
          try {
            if (cache) {
              const existing = await cache.match(fileUrl);
              if (existing) {
                skipped += 1;
                return;
              }
            }
            const res = await fetcher(fileUrl);
            if (res && res.ok) {
              if (cache) await cache.put(fileUrl, res.clone());
              downloaded += 1;
            } else {
              failed += 1;
            }
          } catch (_) {
            failed += 1;
          }
        })
      );
      onProgress({
        completed: Math.min(total, i + batch.length),
        total,
        downloaded,
        skipped,
        failed,
      });
    }

    return { total, downloaded, skipped, failed, estimate };
  }

  async function clearMediaOfflineCaches() {
    const cacheStorage = root && root.caches;
    let cleared = [];
    if (cacheStorage && typeof cacheStorage.delete === 'function') {
      for (const name of [AUDIO_CACHE_NAME, STROKES_CACHE_NAME]) {
        try {
          const ok = await cacheStorage.delete(name);
          if (ok) cleared.push(name);
        } catch (_) {}
      }
    }
    return { cleared, srsPreserved: true };
  }

  function resetMemoryCachesForTest() {
    memoryPackStore.clear();
    memoryUserStore.clear();
    inflightMap.clear();
    memoryPendingQueue = [];
    dbPromise = null;
    userDbPromise = null;
  }

  return {
    IDB_NAME,
    USER_IDB_NAME,
    AUDIO_CACHE_NAME,
    STROKES_CACHE_NAME,
    PENDING_SYNC_KEY,
    idbUserGet,
    idbUserSet,
    idbUserDelete,
    hasLegacySrsKeys,
    getMeta,
    loadMeta,
    ensureLevelPack,
    ensurePinyinPack,
    ensureKnowledgePack,
    ensurePublishedKnowledgeCache,
    ensureLegacyVocabMap,
    getOfflineStorageStats,
    downloadPinyinOfflinePack,
    clearMediaOfflineCaches,
    getPendingSyncQueue,
    enqueuePendingSync,
    clearPendingSyncQueue,
    flushPendingSync,
    resetMemoryCachesForTest,
  };
});
