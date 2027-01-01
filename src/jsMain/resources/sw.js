// Makes the app work offline. The app's own files are fetched from the network when there is
// one, so a new release shows up on the next visit, and come from the cache when there is none.
// Requests to other sites, such as the samples list on GitHub, are left alone.
const CACHE = 'flipcards-v1';
// Fetched when the service worker is installed, so the first visit is enough to go offline.
const CORE = ['./', 'styles.css', 'flipcards.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
// On a connection that is there but does not answer, the cached copy is shown after this long.
const NETWORK_TIMEOUT_MS = 3000;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      // 'reload' skips the browser's own HTTP cache, which may still hold the previous release.
      .then(cache => cache.addAll(CORE.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name !== CACHE).map(name => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(networkFirst(event));
});

async function networkFirst(event) {
  const request = event.request;
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const fresh = fetch(request).then(response => {
    if (response.ok) event.waitUntil(cache.put(request, response.clone()));
    return response;
  });
  if (!cached) return fresh;
  const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS, cached));
  // An error page from the server is no better than no answer: the cached copy wins.
  return Promise.race([fresh.then(response => (response.ok ? response : cached)), timeout]).catch(() => cached);
}
