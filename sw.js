// Fresh page when online, saved copy when offline.
const C = 'nycg-app-1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Shared text sits in the address, so ask the host for the plain page only.
    e.respondWith(fetch('./').then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put('./', k)); } return r; }).catch(() => caches.match('./')));
  } else e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
