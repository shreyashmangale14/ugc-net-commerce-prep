const CACHE = 'netprep-fb818f801e';
const PRE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "css/style.css?v=43", "css/glass.css?v=43", "data/p1_notes.js", "data/p1_notes_b.js", "data/p2_notes_a.js", "data/p2_notes_b.js", "data/pyq.js", "data/extra_core.js", "data/audio_p1a.js", "data/x_p1u1.js", "data/x_p1u2.js", "data/x_p1u3.js", "data/x_p1u4.js", "data/x_p1u5.js", "data/x_p1u6.js", "data/x_p1u7.js", "data/x_p1u8.js", "data/x_p1u9.js", "data/x_p1u10.js", "data/x_p2u1.js", "data/x_p2u2.js", "data/x_p2u3.js", "data/x_p2u4.js", "data/x_p2u5.js", "data/x_p2u6.js", "data/x_p2u7.js", "data/x_p2u8.js", "data/x_p2u9.js", "data/x_p2u10.js", "data/x2_p2u1.js", "data/x2_p2u2.js", "data/x2_p2u3.js", "data/x2_p2u4.js", "data/x2_p2u5.js", "data/x2_p2u6.js", "data/x2_p2u7.js", "data/x2_p2u8.js", "data/x2_p2u9.js", "data/x2_p2u10.js", "data/x3_patterns.js", "data/x4a_p2u3.js", "data/x4b_p2u3.js", "data/sec_map.js", "data/videos.js", "js/audio.js?v=43", "js/app.js?v=43"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/')) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // network-first: always the newest files when online; cached copy only when offline
    e.respondWith(fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: url.origin === location.origin })));
  }
});
