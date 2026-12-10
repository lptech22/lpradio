// sw.js - LP Radio v1.0.0
// Service worker sederhana: halaman utama disimpan sebagai cadangan offline.
// Strategi network-first. API dan halaman admin tidak pernah disimpan.

const CACHE = 'lpradio-v1.0.0';
const PAGES = ['/', '/style.css', '/manifest.webmanifest'];

const norm = (p) => (p === '/index.html' ? '/' : p);

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(PAGES.map((p) => c.add(p).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('lpradio-') && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = norm(url.pathname);
  if (!PAGES.includes(path)) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(path, copy));
        }
        return res;
      })
      .catch(() => caches.match(path))
  );
});
