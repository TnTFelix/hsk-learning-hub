/* Service Worker for HSK Learning & Practice Hub (R6 Network-First Shell + Bounded Media Caches) */
const CACHE_NAME = 'hsk-hub-shell-v25';
const AUDIO_CACHE_NAME = 'hsk-audio-v1';
const STROKES_CACHE_NAME = 'hsk-hanzi-strokes-v1';
const MAX_STROKE_ENTRIES = 600;
const MAX_AUDIO_ENTRIES = 500;
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css?v=25',
  './core/data-loader.js?v=25',
  './core/srs-engine.js?v=25',
  './core/curriculum-engine.js?v=25',
  './core/hanzi-lookup.js?v=25',
  './data/hskk-data.js?v=25',
  './core/ui-icons.js?v=25',
  './services/audio-service.js?v=25',
  './services/ai-service.js?v=25',
  './modules/platform-ui.js?v=25',
  './app.js?v=25',
  './data/hsk-meta.json',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

async function trimCacheLru(cacheName, maxEntries) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length <= maxEntries) return;
    const excess = keys.length - maxEntries;
    for (let i = 0; i < excess; i += 1) {
      await cache.delete(keys[i]);
    }
  } catch (_) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (k) =>
                k !== CACHE_NAME &&
                k !== AUDIO_CACHE_NAME &&
                k !== STROKES_CACHE_NAME &&
                !k.startsWith('mlw4d-')
            )
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Runtime Cache 1: Hanzi Writer stroke JSON from jsDelivr CDN (bounded 600 entries LRU)
  if (url.origin === 'https://cdn.jsdelivr.net' && url.pathname.includes('/hanzi-writer-data@')) {
    event.respondWith(
      caches.open(STROKES_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const res = await fetch(request);
        if (res && res.status === 200) {
          cache.put(request, res.clone()).then(() => trimCacheLru(STROKES_CACHE_NAME, MAX_STROKE_ENTRIES));
        }
        return res;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Isolate /world/ game scope: never intercept or serve HSK Hub fallback for /world/
  if (/(^|\/)world(\/|$)/.test(url.pathname)) return;

  // Runtime Cache 2: Static Pinyin/HSK audio assets (Cache-First, never preloaded on install)
  if (url.pathname.includes('/assets/audio/')) {
    event.respondWith(
      caches.open(AUDIO_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const res = await fetch(request);
          if (res && res.status === 200) {
            cache
              .put(request, res.clone())
              .then(() => trimCacheLru(AUDIO_CACHE_NAME, MAX_AUDIO_ENTRIES))
              .catch(() => undefined);
          }
          return res;
        } catch (_) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => undefined);
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return Response.error();
      })
  );
});
