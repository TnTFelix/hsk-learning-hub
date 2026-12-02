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
  const PENDING_SYNC_KEY = 'hsk_hub_pending_sync_v1';
  const MAX_PENDING_ITEMS = 50;

  const memoryPackStore = new Map();
  const inflightMap = new Map();
  let dbPromise = null;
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

  function resetMemoryCachesForTest() {
    memoryPackStore.clear();
    inflightMap.clear();
    memoryPendingQueue = [];
    dbPromise = null;
  }

  return {
    IDB_NAME,
    PENDING_SYNC_KEY,
    hasLegacySrsKeys,
    loadMeta,
    ensureLevelPack,
    ensurePinyinPack,
    ensureKnowledgePack,
    ensureLegacyVocabMap,
    getPendingSyncQueue,
    enqueuePendingSync,
    clearPendingSyncQueue,
    flushPendingSync,
    resetMemoryCachesForTest,
  };
});
