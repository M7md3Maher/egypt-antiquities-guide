// Egypt Explorer service worker: keeps the whole app on the device so it opens without a connection.
const CACHE = 'egypt-explorer-v1';
const PRECACHE = [
  "./",
  "./index.html",
  "./main.js",
  "./main.css",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./assets/24JRZPQD.jpg",
  "./assets/2L3TNOC4.woff2",
  "./assets/6ATCF24H.jpg",
  "./assets/6HBTCF3E.woff2",
  "./assets/6K5ACVAS.jpg",
  "./assets/7UAGB34N.woff2",
  "./assets/AY2AJTW3.jpg",
  "./assets/B5ESLULJ.jpg",
  "./assets/DCUCO6EG.woff2",
  "./assets/E34RMFMI.woff2",
  "./assets/EDUFJISK.woff2",
  "./assets/EKSAWRUI.jpg",
  "./assets/ESBUW7VZ.jpg",
  "./assets/ESVYJHOG.woff2",
  "./assets/GWBPHQBQ.woff2",
  "./assets/HTYM7RJ3.jpg",
  "./assets/JHWGA6KL.jpg",
  "./assets/KZYIEKM3.woff2",
  "./assets/MCTHU7WO.jpg",
  "./assets/MWGSB4B7.jpg",
  "./assets/OLA7RPJC.jpg",
  "./assets/PFWXPT7G.jpg",
  "./assets/PQNVRRKH.otf",
  "./assets/RK4X2PXO.woff2",
  "./assets/SZ2RDWQS.jpg",
  "./assets/VQS7QYHU.jpg",
  "./assets/WM77GZQE.ttf",
  "./assets/ZITNQAWX.woff2"
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PRECACHE);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    } catch (error) {
      const fallback = await cache.match('./index.html');
      if (fallback) return fallback;
      throw error;
    }
  })());
});
