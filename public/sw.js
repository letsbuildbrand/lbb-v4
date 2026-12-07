// Selective homepage video caching Service Worker (no navigation/HTML interception)
const VIDEO_CACHE = "lbb-videos-cache";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(
          keys.map((key) => {
            if (key.startsWith("workbox-precache") || key.startsWith("lbb-app-")) {
              return caches.delete(key);
            }
            return Promise.resolve();
          })
        );
      } catch (e) {
        // Ignore storage errors
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Only cache homepage .mp4 videos; never intercept HTML, navigation, JS, CSS, or APIs
  if (!url.pathname.startsWith("/videos/") || !url.pathname.endsWith(".mp4")) {
    return;
  }

  // Pass Range requests directly to network for proper 206 Partial Content support
  if (request.headers.has("range")) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const cache = await caches.open(VIDEO_CACHE);
        const cached = await cache.match(request);
        if (cached) return cached;

        const response = await fetch(request);
        if (response && response.status === 200) {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (e) {
        return fetch(request);
      }
    })()
  );
});
