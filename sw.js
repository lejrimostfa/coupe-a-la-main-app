// Service worker of Coupe à la main: the app opens without a network once it was opened once.
// The page is served network first (a new version is taken as soon as there is a network), the rest cache first.
const CACHE = 'coupe-mxpbfkdj';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'manifest-en.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const page = r.mode === 'navigate';
  const keep = (res) => { if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(CACHE).then((k) => k.put(page ? 'index.html' : r, c)); } return res; };
  e.respondWith(page
    ? fetch(r).then(keep).catch(() => caches.match('index.html'))
    : caches.match(r).then((hit) => hit || fetch(r).then(keep)));
});
