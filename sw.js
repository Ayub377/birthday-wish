const CACHE_VERSION = 'birthday-wish-v6';
const FONT_CACHE = 'birthday-wish-fonts-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=6',
  './script.js?v=6',
  './manifest.webmanifest',
  './icon.svg',
  './A%20Romantic%20Islamic%20Birthday%20Dua%20Card.png',
];

const OPTIONAL_ASSETS = [
  './nasheed.mp3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      // Cache optional custom audio if present, without failing install if absent
      await Promise.allSettled(
        OPTIONAL_ASSETS.map(async (url) => {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION && key !== FONT_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Cache Google Fonts stylesheets & font files for full offline Bengali/Arabic typography
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const fresh = await fetch(request);
          if (fresh.ok || fresh.type === 'opaque') {
            cache.put(request, fresh.clone());
          }
          return fresh;
        } catch {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Same-origin assets: Stale-While-Revalidate + offline fallback to index.html
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);

        const networkPromise = fetch(request)
          .then((fresh) => {
            if (fresh.ok) {
              cache.put(request, fresh.clone());
            }
            return fresh;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }

        const networkResponse = await networkPromise;
        if (networkResponse) return networkResponse;

        if (request.mode === 'navigate') {
          const fallback = await cache.match('./index.html');
          if (fallback) return fallback;
        }

        return Response.error();
      })
    );
  }
});
