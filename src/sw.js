// Service Worker (نسخة الويب/PWA فقط). لا يتدخل في الطلبات الخارجية (مثل update.json من GitHub).
const CACHE = 'legal-guide-__BUILD__';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'native.css', 'native.js',
  'vendor/tailwind.css', 'vendor/fa.css', 'vendor/cairo.css', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
