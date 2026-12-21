import { useEffect, useState } from "react";

export const HERO_BANNERS = [
  {
    id: "community-navigation",
    src: "/banners/banner-1-community-navigation.webp",
    alt: "Your Campus, Your Community — CampusRide student ride sharing",
    overlay:
      "linear-gradient(90deg, rgba(15, 34, 84, 0.92) 0%, rgba(29, 78, 216, 0.78) 38%, rgba(37, 99, 235, 0.24) 56%, rgba(37, 99, 235, 0) 70%)",
    mobileOverlay:
      "linear-gradient(135deg, rgba(15, 34, 84, 0.92) 0%, rgba(29, 78, 216, 0.78) 55%, rgba(37, 99, 235, 0.36) 100%)",
    objectPosition: "right 42%",
  },
  {
    id: "student-walking",
    src: "/banners/banner-2-student-walking.webp",
    alt: "Classes Over? Ride Home — CampusRide student commute",
    overlay:
      "linear-gradient(90deg, rgba(15, 34, 84, 0.92) 0%, rgba(30, 64, 175, 0.80) 38%, rgba(37, 99, 235, 0.26) 55%, rgba(37, 99, 235, 0) 68%)",
    mobileOverlay:
      "linear-gradient(135deg, rgba(15, 34, 84, 0.92) 0%, rgba(30, 64, 175, 0.78) 55%, rgba(37, 99, 235, 0.38) 100%)",
    objectPosition: "right 34%",
  },
  {
    id: "bike-sharing",
    src: "/banners/banner-3-bike-sharing.webp",
    alt: "Two Wheels, One Destination — CampusRide bike sharing",
    overlay:
      "linear-gradient(90deg, rgba(15, 34, 84, 0.92) 0%, rgba(30, 64, 175, 0.80) 38%, rgba(37, 99, 235, 0.24) 54%, rgba(37, 99, 235, 0) 68%)",
    mobileOverlay:
      "linear-gradient(135deg, rgba(15, 34, 84, 0.92) 0%, rgba(30, 64, 175, 0.78) 55%, rgba(37, 99, 235, 0.38) 100%)",
    objectPosition: "right 36%",
  },
  {
    id: "car-sharing",
    src: "/banners/banner-4-car-sharing.webp",
    alt: "Same Route, Better Together — CampusRide car sharing",
    overlay:
      "linear-gradient(90deg, rgba(15, 34, 84, 0.92) 0%, rgba(29, 78, 216, 0.78) 36%, rgba(37, 99, 235, 0.20) 50%, rgba(37, 99, 235, 0) 62%)",
    mobileOverlay:
      "linear-gradient(135deg, rgba(15, 34, 84, 0.92) 0%, rgba(29, 78, 216, 0.76) 52%, rgba(37, 99, 235, 0.32) 100%)",
    objectPosition: "right 34%",
  },
  {
    id: "auto-sharing",
    src: "/banners/banner-5-auto-sharing.webp",
    alt: "Share the Ride, Split the Fare — CampusRide auto sharing",
    overlay:
      "linear-gradient(90deg, rgba(15, 34, 84, 0.92) 0%, rgba(30, 64, 175, 0.80) 38%, rgba(37, 99, 235, 0.24) 54%, rgba(37, 99, 235, 0) 68%)",
    mobileOverlay:
      "linear-gradient(135deg, rgba(15, 34, 84, 0.92) 0%, rgba(30, 64, 175, 0.78) 55%, rgba(37, 99, 235, 0.38) 100%)",
    objectPosition: "right 38%",
  },
];

const ROTATE_INTERVAL_MS = 5000;

export default function HeroBannerCarousel({ children }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIds, setFailedIds] = useState({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Respect user's reduced-motion preference
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload remaining banners in background after first paint to prevent blank frames
  useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = window.setTimeout(() => {
      HERO_BANNERS.slice(1).forEach((banner) => {
        const img = new Image();
        img.src = banner.src;
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  // Auto-rotate every 5 seconds unless reduced motion is enabled
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, activeIndex]);

  const activeBanner = HERO_BANNERS[activeIndex] || HERO_BANNERS[0];
  const isActiveFailed = Boolean(failedIds[activeBanner.id]);

  return (
    <section
      className="hero hero-carousel"
      aria-label="CampusRide promotional highlights"
      style={{
        "--hero-scrim": isActiveFailed
          ? "linear-gradient(135deg, rgba(30, 64, 175, 0.95) 0%, rgba(37, 99, 235, 0.9) 100%)"
          : activeBanner.overlay,
        "--hero-scrim-mobile": isActiveFailed
          ? "linear-gradient(135deg, rgba(30, 64, 175, 0.95) 0%, rgba(37, 99, 235, 0.9) 100%)"
          : activeBanner.mobileOverlay,
      }}
    >
      {/* Background Slides Layer */}
      <div className="hero-bg-layer" aria-hidden="true">
        {HERO_BANNERS.map((banner, idx) => {
          const isFailed = Boolean(failedIds[banner.id]);
          const isActive = idx === activeIndex && !isFailed;
          return (
            <img
              key={banner.id}
              src={banner.src}
              alt=""
              width={2172}
              height={724}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "auto"}
              decoding="async"
              onError={() =>
                setFailedIds((prev) =>
                  prev[banner.id] ? prev : { ...prev, [banner.id]: true }
                )
              }
              className={`hero-bg-slide ${isActive ? "is-active" : ""}`}
              style={{ objectPosition: banner.objectPosition }}
            />
          );
        })}
      </div>

      {/* Adaptive Left-Side Contrast Scrim */}
      <div className="hero-scrim-layer" aria-hidden="true" />

      {/* Stationary Foreground Content + Subtle Carousel Indicators */}
      <div className="hero-content">
        {children}

        <div className="hero-carousel-dots" role="tablist" aria-label="Banner slides">
          {HERO_BANNERS.map((banner, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={banner.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show banner ${idx + 1}: ${banner.alt}`}
                className={`hero-carousel-dot ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
