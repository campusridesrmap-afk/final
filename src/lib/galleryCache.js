const GALLERY_LOADED_KEY = "campusride_gallery_loaded_v1";
export const GALLERY_CACHE_NAME = "campusride-gallery-v1";

const memoryLoadedSet = new Set(readPersistedLoaded());

function readPersistedLoaded() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(GALLERY_LOADED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistLoaded() {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      GALLERY_LOADED_KEY,
      JSON.stringify(Array.from(memoryLoadedSet))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function isGalleryImageCached(src) {
  return memoryLoadedSet.has(src);
}

export function markGalleryImageCached(src) {
  if (!src || memoryLoadedSet.has(src)) return;
  memoryLoadedSet.add(src);
  persistLoaded();
}

export function warmGalleryCache(items) {
  if (typeof window === "undefined" || !("caches" in window) || !Array.isArray(items)) {
    return () => {};
  }

  let cancelled = false;

  const runWarmup = async () => {
    try {
      const cache = await caches.open(GALLERY_CACHE_NAME);
      for (const item of items) {
        if (cancelled || !item?.src) break;
        const existing = await cache.match(item.src);
        if (!existing) {
          const response = await fetch(item.src, { cache: "force-cache" });
          if (response && response.ok) {
            await cache.put(item.src, response);
            markGalleryImageCached(item.src);
          }
        } else {
          markGalleryImageCached(item.src);
        }
      }
    } catch {
      // Ignore cache warmup failures (e.g., offline or restricted storage)
    }
  };

  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(runWarmup, { timeout: 2000 });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(id);
    };
  }

  const timer = window.setTimeout(runWarmup, 600);
  return () => {
    cancelled = true;
    window.clearTimeout(timer);
  };
}

export function warmLogoCache() {
  return warmGalleryCache([
    { src: "/logo" },
    { src: "/gallery/campusride-official-logo.webp" },
    { src: "/cr.png" },
    { src: "/icon-192.png" },
  ]);
}

if (typeof window !== "undefined") {
  warmLogoCache();
}
