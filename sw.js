// Offline support. Photos and icons are cached forever (they never change in place);
// the page and data files are fetched fresh when online, so new versions show up right away.
// Bump VERSION when photos are replaced under the same file name.
const VERSION = 'v1';
const SHELL = `shell-${VERSION}`, MEDIA = `media-${VERSION}`;
const SHELL_FILES = ['./', 'index.html', 'items.js', 'style.js', 'manifest.webmanifest', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    await (await caches.open(SHELL)).addAll(SHELL_FILES);
    // pre-cache every closet photo so the app works with no connection
    try {
      const src = await (await fetch('items.js', { cache: 'no-store' })).text();
      const imgs = [...src.matchAll(/"image":\s*"([^"]+)"/g)].map(m => m[1]);
      await (await caches.open(MEDIA)).addAll(imgs);
    } catch { /* photos will be cached as they're viewed */ }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (![SHELL, MEDIA].includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // weather API goes straight to the network
  const isMedia = /\.(webp|jpg|jpeg|png)$/i.test(url.pathname);
  e.respondWith(isMedia ? cacheFirst(e.request) : networkFirst(e.request));
});

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) (await caches.open(MEDIA)).put(req, res.clone());
  return res;
}

async function networkFirst(req) {
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(SHELL)).put(req, res.clone());
    return res;
  } catch {
    return (await caches.match(req)) || (await caches.match('index.html'));
  }
}
