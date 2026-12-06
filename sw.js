/* Service worker: simpan fail aplikasi untuk guna luar talian.
   Data (Google Apps Script) TIDAK disimpan - sentiasa terkini.
   Tukar nombor VERSI setiap kali kemas kini fail di GitHub. */
const VERSI = 'sains-matriks-v2';
const FAIL = ['./', './index.html', './style.css', './app.js', './config.js', './data-t1.js', './data-t2.js', './gambar.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname.indexOf('script.google') >= 0 || url.hostname.indexOf('googleusercontent') >= 0) return; // data sentiasa dari rangkaian
  if (url.origin === location.origin) {
    // Rangkaian dahulu (supaya kemas kini cepat sampai), cache jika luar talian
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSI).then(c => c.put(e.request, copy)); return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
  } else if (url.hostname.indexOf('fonts.') >= 0) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSI).then(c => c.put(e.request, copy)); return res;
    })));
  }
});
