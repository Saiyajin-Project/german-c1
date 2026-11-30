const CACHE = 'german-c1-v1';
const CORE = ['./', './index.html', './app.js', './manifest.webmanifest', './icons/icon-192.png', './data/units1.js', './data/units2.js', './data/units3.js', './data/units4.js', './data/deck_b1.js', './data/deck_b2.js', './data/library.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('german-c1-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('.mp3')) return;      // audio: the browser handles it (range requests)
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(x => { if (x.ok) { const c = x.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return x; }).catch(() => caches.open(CACHE).then(k => k.match(r, { ignoreSearch: true })).then(x => x || Response.error())));
});
