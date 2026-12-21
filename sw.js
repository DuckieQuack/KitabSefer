const CACHE_NAME = 'kitabsefer-v14';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './cloud-sync.js',
  './manifest.json',
  './privacy.html',
  './icon-512.png',
  './data/solar.js',
  './data/texts.json',
  './data/dietary.json',
  './data/stories.json',
  './data/calendars.json',
  './data/worship.json'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
