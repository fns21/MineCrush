// Cache do MineCrush: guarda os arquivos pesados do jogo no navegador.
// Ao publicar uma nova versão do jogo (minecrush.js/.wasm/.data), aumente VERSION.
const VERSION = 'minecrush-v4';
const FILES = ['minecrush.js', 'minecrush.wasm', 'minecrush.data'];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('minecrush-') && key !== VERSION) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const name = url.pathname.split('/').pop();
  if (event.request.method !== 'GET' || url.origin !== location.origin || !FILES.includes(name)) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(url.pathname);
    if (hit) return hit;
    const res = await fetch(event.request);
    if (res.ok && res.status === 200) cache.put(url.pathname, res.clone()).catch(() => {});
    return res;
  })());
});
