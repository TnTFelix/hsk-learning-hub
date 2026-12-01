/* Service Worker for HSK Learning & Practice Hub (Network-First for latest PC/mobile updates) */
const CACHE_NAME = 'hsk-hub-shell-v14';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css?v=14',
  './data/hsk-data.js?v=14',
  './data/pinyin-data.js?v=14',
  './data/knowledge-data.js?v=14',
  './core/srs-engine.js?v=14',
  './core/curriculum-engine.js?v=14',
  './services/audio-service.js?v=14',
  './services/ai-service.js?v=14',
  './modules/platform-ui.js?v=14',
  './app.js?v=14',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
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
