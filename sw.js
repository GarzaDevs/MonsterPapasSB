const V = 'monster-v2';
const CORE = [
  './',
  'index.html',
  'aviso-de-privacidad.html',
  'css/styles.css',
  'js/app.js',
  'img/LOGO.webp',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/apple-touch-icon.png',
  'manifest.json'
];

// Install: cache core assets
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

// Activate: clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: network-first for HTML, cache-first for static assets
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Only handle same-origin GET requests
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;

  const isHTML = e.request.headers.get('accept')?.includes('text/html');
  const isStatic = /\.(css|js|png|jpg|jpeg|webp|svg|ico|woff2?|json)$/i.test(url.pathname);

  if (isHTML) {
    // Network-first for HTML (always fresh)
    e.respondWith(
      fetch(e.request)
        .then(r => {
          if (r.ok) {
            const clone = r.clone();
            caches.open(V).then(c => c.put(e.request, clone));
          }
          return r;
        })
        .catch(() => caches.match(e.request).then(m => m || caches.match('index.html')))
    );
  } else if (isStatic) {
    // Cache-first for static assets (fast, offline)
    e.respondWith(
      caches.match(e.request).then(cached => {
        const fetchPromise = fetch(e.request)
          .then(r => {
            if (r.ok) {
              const clone = r.clone();
              caches.open(V).then(c => c.put(e.request, clone));
            }
            return r;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })
    );
  } else {
    // Default: network with cache fallback
    e.respondWith(
      fetch(e.request)
        .then(r => {
          if (r.ok) {
            const clone = r.clone();
            caches.open(V).then(c => c.put(e.request, clone));
          }
          return r;
        })
        .catch(() => caches.match(e.request))
    );
  }
});