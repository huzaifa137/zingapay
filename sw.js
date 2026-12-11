/* ZingaPay service worker (Patch 8).
   Keeps the app shell on the phone so the app opens with no network and uses almost no data after the first visit.
   IMPORTANT: change VERSION in every patch that changes any shell file, otherwise phones keep the old copy. */
const VERSION = 'zingapay-shell-v8';
const FONTS = 'zingapay-runtime-v1';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'i18n.js', 'manifest.webmanifest',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/icon-maskable-512.png', 'assets/icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  /* Page loads: cached shell first, so the app opens offline. */
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(r => r || fetch(req)).catch(() => caches.match('index.html')));
    return;
  }

  /* Everything else: cache first, then network. Things that are not in the shell yet (the QR decoder, web fonts)
     are kept the first time they load. Only successful responses are kept. */
  e.respondWith(caches.match(req, { ignoreSearch: sameOrigin }).then(hit => {
    if (hit) return hit;
    return fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(sameOrigin ? VERSION : FONTS).then(c => c.put(req, copy));
      }
      return res;
    });
  }));
});
