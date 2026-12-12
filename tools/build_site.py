"""Build site/ for Netlify: the app + PWA (manifest, service worker, icons) + sync function."""
import os, re, shutil, hashlib, json
SRC, OUT = 'app', 'site'
PUB = OUT + '/public'
keep = {'node_modules', 'package.json', 'package-lock.json', '.netlify'}
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f in keep: continue
    p = os.path.join(OUT, f); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
os.makedirs(PUB, exist_ok=True)
for d in ['css', 'js', 'data', 'icons']: shutil.copytree(f'{SRC}/{d}', f'{PUB}/{d}')
shutil.copy(f'{SRC}/manifest.webmanifest', f'{PUB}/manifest.webmanifest')
html = open(f'{SRC}/index.html').read()
html = html.replace('<meta name="theme-color" content="#4f46e5">', '''<meta name="theme-color" content="#4f46e5">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="NET Prep">''', 1)
html = html.replace('</body>', '''<script>if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));</script>
</body>''', 1)
open(f'{PUB}/index.html', 'w').write(html)
# service worker with versioned precache list
refs = re.findall(r'(?:src|href)="((?:css|js|data)/[^"]+)"', html)
files = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'] + refs
h = hashlib.sha1()
for r in refs: h.update(open(os.path.join(PUB, r.split('?')[0]), 'rb').read())
ver = h.hexdigest()[:10]
open(f'{PUB}/sw.js', 'w').write(f'''const CACHE = 'netprep-{ver}';
const PRE = {json.dumps(files)};
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRE)).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener('fetch', e => {{
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/')) return;
  if (req.mode === 'navigate') {{
    e.respondWith(fetch(req).then(r => {{ const cp = r.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return r; }}).catch(() => caches.match('index.html')));
    return;
  }}
  if (url.origin === location.origin || /fonts\\.(googleapis|gstatic)\\.com$/.test(url.hostname)) {{
    // network-first: always the newest files when online; cached copy only when offline
    e.respondWith(fetch(req).then(r => {{ if (r && (r.ok || r.type === 'opaque')) {{ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }} return r; }})
      .catch(() => caches.match(req, {{ ignoreSearch: url.origin === location.origin }})));
  }}
}});
''')
os.makedirs(f'{OUT}/netlify/functions', exist_ok=True)
open(f'{OUT}/netlify/functions/sync.mjs', 'w').write('''import { getStore } from "@netlify/blobs";
// Stores one JSON progress blob per private sync code.
export default async (req) => {
  const url = new URL(req.url);
  const key = (url.searchParams.get("k") || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const H = { "content-type": "application/json", "cache-control": "no-store" };
  if (key.length < 12 || key.length > 64) return new Response(JSON.stringify({ error: "bad code" }), { status: 400, headers: H });
  const store = getStore("progress");
  if (req.method === "GET") {
    const v = await store.get(key);
    return new Response(v || "null", { headers: H });
  }
  if (req.method === "PUT" || req.method === "POST") {
    const body = await req.text();
    if (body.length > 3000000) return new Response(JSON.stringify({ error: "too large" }), { status: 413, headers: H });
    try { const j = JSON.parse(body); if (!j || typeof j !== "object") throw 0; } catch (e) { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers: H }); }
    await store.set(key, body);
    return new Response(JSON.stringify({ ok: true }), { headers: H });
  }
  return new Response(JSON.stringify({ error: "method" }), { status: 405, headers: H });
};
export const config = { path: "/api/sync" };
''')
open(f'{OUT}/netlify.toml', 'w').write('''[build]
  publish = "public"
  functions = "netlify/functions"

[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "no-cache"
[[headers]]
  for = "/index.html"
  [headers.values]
    Cache-Control = "no-cache"
[[headers]]
  for = "/manifest.webmanifest"
  [headers.values]
    Content-Type = "application/manifest+json"
''')
if not os.path.exists(f'{OUT}/package.json'):
    open(f'{OUT}/package.json', 'w').write(json.dumps({"name": "net-commerce-prep", "private": True, "type": "module", "dependencies": {"@netlify/blobs": "^8.1.0"}}, indent=2))
print('site built, sw version', ver, 'precache', len(files))
