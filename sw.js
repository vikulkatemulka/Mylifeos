// MY LIFE OS sw.js v10.0 — только пропуск в сеть, без кэша страниц.
// Сайт всегда берётся из сети — старые версии больше не подсовываются.
const CACHE = 'my-life-os-v10.0-passthrough';

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e && e.waitUntil && e.waitUntil(Promise.resolve());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    } catch (err) {}
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  // ничего не перехватываем: запрос идёт прямо в сеть
});
