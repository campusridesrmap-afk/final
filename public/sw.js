/**
 * CampusRide Service Worker
 *
 * Meets Progressive Web App (PWA) installability criteria and preserves
 * Media & Gallery + official logo/icon assets in cache for instant repeat loads.
 */

const CACHE_NAME = "campusride-v1";
const GALLERY_CACHE = "campusride-gallery-v1";
const OFFLINE_CACHE = "campusride-offline-v3";
const OFFLINE_PAGE = "/offline.html";
const LOGO_ASSETS = [
  "/logo",
  "/gallery/campusride-official-logo.webp",
  "/cr.png",
  "/icon-192.png",
  "/icon-512.png",
  "/favicon.png",
  "/favicon.ico",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(GALLERY_CACHE)
        .then((cache) => cache.addAll(LOGO_ASSETS).catch(() => cache.add("/logo").catch(() => {}))),
      caches.open(OFFLINE_CACHE)
        .then((cache) => cache.add(new Request(OFFLINE_PAGE, { cache: "reload" }))),
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME && key !== GALLERY_CACHE && key !== OFFLINE_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch event listener is mandatory for Chrome's native beforeinstallprompt
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Only failed document navigations receive the branded offline page.
  // Do not return HTML for failed API, image, or script requests.
  if (request.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(OFFLINE_CACHE);
        return (await cache.match(OFFLINE_PAGE)) || Response.error();
      })
    );
    return;
  }

  const isCachedMediaOrLogo =
    url.origin === self.location.origin &&
    (url.pathname.startsWith("/gallery/") ||
      url.pathname.startsWith("/banners/") ||
      LOGO_ASSETS.includes(url.pathname));

  if (isCachedMediaOrLogo) {
    event.respondWith(
      caches.open(GALLERY_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) {
          return cached;
        }
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok) {
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      })
    );
    return;
  }

  // Preserve existing network/cache behavior for all other requests.
  event.respondWith(
    fetch(request).catch(() => {
      return caches.match(request);
    })
  );
});
