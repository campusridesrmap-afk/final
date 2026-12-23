import { useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

const PULL_THRESHOLD = 64;
const MAX_PULL = 92;

export default function PullToRefresh({ onRefresh, disabled = false, children }) {
  const containerRef = useRef(null);
  const startYRef = useRef(null);
  const pullingRef = useRef(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  function getScrollTop() {
    const main = containerRef.current?.closest(".main-content");
    if (main) return main.scrollTop;
    return window.scrollY || document.documentElement.scrollTop || 0;
  }

  function isMobileViewport() {
    if (typeof window === "undefined") return false;
    return window.innerWidth <= 768;
  }

  function handleTouchStart(e) {
    if (disabled || refreshing || !isMobileViewport()) return;
    if (e.touches.length !== 1) return;
    if (getScrollTop() > 2) return;
    startYRef.current = e.touches[0].clientY;
    pullingRef.current = false;
  }

  function handleTouchMove(e) {
    if (startYRef.current === null || refreshing || disabled) return;
    if (getScrollTop() > 2) {
      startYRef.current = null;
      if (pullingRef.current) {
        pullingRef.current = false;
        setPullDistance(0);
      }
      return;
    }

    const deltaY = e.touches[0].clientY - startYRef.current;
    if (deltaY > 8) {
      pullingRef.current = true;
      const damped = Math.min(deltaY * 0.45, MAX_PULL);
      setPullDistance(damped);
    } else if (pullingRef.current && deltaY <= 0) {
      pullingRef.current = false;
      setPullDistance(0);
    }
  }

  async function handleTouchEnd() {
    if (startYRef.current === null) return;
    const shouldRefresh = pullingRef.current && pullDistance >= PULL_THRESHOLD;
    startYRef.current = null;
    pullingRef.current = false;

    if (!shouldRefresh || typeof onRefresh !== "function") {
      setPullDistance(0);
      return;
    }

    setRefreshing(true);
    setPullDistance(52);
    try {
      await Promise.all([
        Promise.resolve(onRefresh()),
        new Promise((resolve) => setTimeout(resolve, 420)),
      ]);
    } finally {
      setRefreshing(false);
      setPullDistance(0);
    }
  }

  const isVisible = pullDistance > 6 || refreshing;
  const progress = Math.min(pullDistance / PULL_THRESHOLD, 1);

  return (
    <div
      ref={containerRef}
      className="ptr-wrapper"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      <div
        className={`ptr-indicator ${isVisible ? "is-visible" : ""} ${
          refreshing ? "is-refreshing" : ""
        }`}
        style={{
          height: isVisible ? `${Math.round(pullDistance)}px` : "0px",
          opacity: isVisible ? Math.max(0.35, progress) : 0,
        }}
        aria-hidden={!refreshing}
      >
        <div className="ptr-pill">
          <RefreshCw
            size={15}
            className={refreshing ? "animate-spin" : ""}
            style={
              refreshing
                ? undefined
                : { transform: `rotate(${Math.round(progress * 270)}deg)` }
            }
          />
          <span>
            {refreshing
              ? "Refreshing..."
              : progress >= 1
              ? "Release to refresh"
              : "Pull to refresh"}
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
