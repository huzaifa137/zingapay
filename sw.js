/* ZingaPay service worker (Patch 9).
   Keeps the app shell on the phone so the app opens with no network and uses almost no data after the first visit.
   IMPORTANT: change VERSION in every patch that changes any shell file, otherwise phones keep the old copy. */
const VERSION = 'zingapay-shell-v9';
const FONTS = 'zingapay-runtime-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest',
  'css/style.css', 'css/components.css', 'css/responsive.css',
  'js/i18n.js', 'js/core.js', 'js/prefs.js', 'js/state.js', 'js/rewards.js', 'js/ui.js', 'js/wallets.js', 'js/activity.js',
  'js/admin.js', 'js/qr.js', 'js/reports.js', 'js/dashboard.js', 'js/navigation.js', 'js/support.js', 'js/scanner.js',
  'js/pwa.js', 'js/auth.js', 'js/payments.js', 'js/a11y.js', 'js/app.js',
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
