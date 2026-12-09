const scope = new URL(self.registration.scope);
const prefix = 'cubiio3-pwa:' + scope.href + ':';
const cacheName = prefix + '760fb6d67e711d9b6586e9610608b65cbde0d77030ab0454e4ffac5c06564155';
const shell = new URL('index.html', scope).href;
const assets = ["index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon.svg"].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(assets.map(url => new Request(url, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(
    names.filter(name => name.startsWith(prefix) && name !== cacheName)
      .map(name => caches.delete(name))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const asset = url.origin + url.pathname;
  const isShell = request.mode === 'navigate' && (asset === scope.href || asset === shell);
  if (!isShell && !assets.includes(asset)) return;
  const key = isShell ? shell : asset;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const response = await fetch(request, { cache: 'no-store' });
      if (response.ok && response.type === 'basic') {
        event.waitUntil(cache.put(key, response.clone()).catch(() => {}));
      }
      return response;
    } catch (error) {
      const cached = await cache.match(key);
      if (cached) return cached;
      throw error;
    }
  })());
});
