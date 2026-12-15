const REVIEWS_CACHE_KEY = "campusride_app_reviews_v1";

export function getCachedAppReviews() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REVIEWS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function cacheAppReviews(reviews) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      REVIEWS_CACHE_KEY,
      JSON.stringify(Array.isArray(reviews) ? reviews : [])
    );
  } catch {
    // Ignore storage quota errors
  }
}
