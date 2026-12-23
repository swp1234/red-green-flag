const CACHE_NAME = 'red-green-flag-v5-bridge225-viral1';
const ASSETS = [
  '/red-green-flag/',
  '/red-green-flag/index.html',
  '/red-green-flag/css/style.css',
  '/red-green-flag/js/app.js',
  '/red-green-flag/js/i18n.js',
  '/red-green-flag/js/locales/ko.json',
  '/red-green-flag/js/locales/en.json',
  '/red-green-flag/js/locales/ja.json',
  '/red-green-flag/js/locales/zh.json',
  '/red-green-flag/js/locales/hi.json',
  '/red-green-flag/js/locales/ru.json',
  '/red-green-flag/js/locales/es.json',
  '/red-green-flag/js/locales/pt.json',
  '/red-green-flag/js/locales/id.json',
  '/red-green-flag/js/locales/tr.json',
  '/red-green-flag/js/locales/de.json',
  '/red-green-flag/js/locales/fr.json',
  '/red-green-flag/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
