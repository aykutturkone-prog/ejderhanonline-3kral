// Ejderhan uygulama kabuğu: yalnızca açılış sayfası (uygulama.html) ve ikonlar önbelleğe alınır; oyunun kendisi her zaman internetten yüklenir.
const C = 'ejderhan-kabuk-2';
const FILES = ['uygulama.html', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png'];
const SHELL = /\/(uygulama\.html|manifest\.webmanifest|ikon-[^/]+\.png)$/;
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !SHELL.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});
