// Micah Madness offline support.
// Pages: network first (so updates arrive), falling back to the cached copy offline.
// Everything else (hashed game files, icons, fonts): cache first, filled as it's used.
const CACHE = 'micah-v7';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './manifest.webmanifest', './icons/icon-192.png?v=4'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;
  if (url.pathname.startsWith('/.netlify/') || url.pathname.startsWith('/api/')) return; // cloud save calls always go to the network

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./', copy));
          return res;
        })
        .catch(() => caches.match('./').then((r) => r || Response.error())),
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          // 206 partial replies (audio range requests) can't be cached.
          if ((res.ok && res.status !== 206) || res.type === 'opaque') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy).then(() => pruneOld(c, url))).catch(() => {});
          }
          return res;
        }),
    ),
  );
});

// Every update ships game files with new hashed names (index-AbC12345.js). Once a new copy is
// cached, drop older copies of the same file so the cache doesn't grow with every update.
const HASHED = /^(.*)-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/;
function pruneOld(cache, url) {
  if (!url.pathname.includes('/assets/')) return;
  const m = url.pathname.match(HASHED);
  if (!m) return;
  cache.keys().then((reqs) => {
    for (const r of reqs) {
      const p = new URL(r.url).pathname;
      if (p === url.pathname) continue;
      const o = p.match(HASHED);
      if (o && o[1] === m[1] && o[2] === m[2]) cache.delete(r);
    }
  });
}
