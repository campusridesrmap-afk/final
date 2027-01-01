// CampusRide · New Year 2027 — isolated seasonal enhancement.
// Remove the contents of this file to restore the standard appearance.

const FESTIVAL = "new-year-2027";
const STYLE_ID = "cr-new-year-2027-styles";
const BANNER_CLASS = "cr-ny-banner";

const css = `
html[data-campusride-festival="new-year-2027"] .topbar {
  border-bottom-color: #d4b573;
}
html[data-campusride-festival="new-year-2027"] .hero.hero-carousel {
  outline: 1px solid rgba(218, 178, 91, .48);
  outline-offset: -1px;
}
.cr-ny-banner {
  --ny-ink: #122954;
  --ny-muted: #425a83;
  --ny-gold: #916315;
  --ny-edge: #d9e3f4;
  --ny-glow: rgba(230, 189, 99, .25);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  padding: 23px 28px;
  margin: 0 0 18px;
  border-radius: 20px;
  border: 1px solid var(--ny-edge);
  background:
    radial-gradient(ellipse at 94% 0%, var(--ny-glow), transparent 44%),
    linear-gradient(120deg, #fff 0%, #f2f7ff 61%, #e6efff 100%);
  box-shadow: 0 7px 24px rgba(30, 64, 175, .07);
  color: var(--ny-ink);
}
html[data-theme="dark"] .cr-ny-banner,
html.dark .cr-ny-banner {
  --ny-ink: #f2f6ff;
  --ny-muted: #bdcbe4;
  --ny-gold: #f5ce80;
  --ny-edge: #31476b;
  --ny-glow: rgba(237, 184, 80, .13);
  background:
    radial-gradient(ellipse at 94% 0%, var(--ny-glow), transparent 46%),
    linear-gradient(120deg, #111d34 0%, #15284c 64%, #162f58 100%);
  box-shadow: 0 7px 24px rgba(0, 0, 0, .16);
}
.cr-ny-copy { position: relative; z-index: 1; min-width: 0; }
.cr-ny-kicker {
  display: flex;
  gap: 7px;
  align-items: center;
  margin: 0 0 5px;
  color: var(--ny-gold);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.cr-ny-kicker::before {
  content: "";
  width: 8px;
  height: 8px;
  flex: 0 0 8px;
  background: currentColor;
  transform: rotate(45deg);
  border-radius: 1px;
}
.cr-ny-title {
  display: block;
  font-family: var(--heading, inherit);
  font-size: clamp(22px, 3.15vw, 32px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -.045em;
  color: var(--ny-ink);
  margin: 0;
}
.cr-ny-subtitle {
  margin: 7px 0 0;
  color: var(--ny-muted);
  font-size: 13px;
  line-height: 1.5;
}
.cr-ny-year {
  position: relative;
  display: grid;
  align-items: center;
  justify-items: center;
  min-width: 190px;
  min-height: 85px;
  padding: 6px 18px;
  isolation: isolate;
}
.cr-ny-year-number {
  position: relative;
  font-family: var(--heading, inherit);
  font-size: clamp(58px, 7vw, 81px);
  font-weight: 800;
  letter-spacing: -.09em;
  line-height: 1;
  color: #98701e;
  background: linear-gradient(130deg, #9a701b 0%, #c79739 48%, #98701e 84%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  padding: 4px 6px 6px 0;
}
html[data-theme="dark"] .cr-ny-year-number,
html.dark .cr-ny-year-number {
  color: #f3cd81;
  background-image: linear-gradient(130deg, #fff1c2, #e9b55d 56%, #f6d998);
}
.cr-ny-burst {
  position: absolute;
  z-index: -1;
  width: 86px;
  height: 86px;
  border-radius: 50%;
  pointer-events: none;
  background: repeating-conic-gradient(from 12deg, var(--ny-gold) 0deg 2deg, transparent 2deg 30deg);
  -webkit-mask-image: radial-gradient(circle, transparent 0 24%, #000 25% 42%, transparent 64%);
  mask-image: radial-gradient(circle, transparent 0 24%, #000 25% 42%, transparent 64%);
  opacity: .35;
}
.cr-ny-burst-one { top: -24px; right: -17px; }
.cr-ny-burst-two { width: 54px; height: 54px; bottom: -10px; left: -6px; transform: rotate(16deg); }
.cr-ny-sparkle {
  position: absolute;
  width: 5px;
  height: 5px;
  background: var(--ny-gold);
  transform: rotate(45deg);
  border-radius: 1px;
  opacity: .7;
  pointer-events: none;
  animation: cr-ny-shimmer 2.6s ease-in-out 3 alternate both;
}
.cr-ny-sparkle-one { top: 8%; left: 9%; }
.cr-ny-sparkle-two { bottom: 9%; right: 13%; animation-delay: .35s; }
@keyframes cr-ny-shimmer {
  from { opacity: .35; transform: rotate(45deg) scale(.8); }
  to { opacity: .85; transform: rotate(45deg) scale(1.2); }
}
@media (max-width: 768px) {
  .cr-ny-banner { padding: 16px 15px; gap: 8px; border-radius: 16px; margin-bottom: 12px; }
  .cr-ny-kicker { font-size: 9px; letter-spacing: .09em; gap: 5px; }
  .cr-ny-title { font-size: clamp(19px, 5.55vw, 25px); }
  .cr-ny-subtitle { font-size: 11.5px; margin-top: 5px; }
  .cr-ny-year { min-width: 0; min-height: 58px; padding: 0 3px; }
  .cr-ny-year-number { font-size: clamp(34px, 10vw, 57px); }
  .cr-ny-burst-one { width: 57px; height: 57px; right: -12px; top: -19px; }
  .cr-ny-burst-two { width: 35px; height: 35px; bottom: -7px; left: -5px; }
}
@media (max-width: 340px) {
  .cr-ny-banner { gap: 5px; padding: 13px 11px; }
  .cr-ny-year-number { font-size: 32px; }
  .cr-ny-title { font-size: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .cr-ny-sparkle { animation: none; }
}
`;

function mountFestival() {
  if (document.getElementById(STYLE_ID)) return;
  const root = document.getElementById("root");
  if (!root) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = css;
  document.head.appendChild(style);
  document.documentElement.dataset.campusrideFestival = FESTIVAL;

  const createBanner = () => {
    const banner = document.createElement("section");
    banner.className = BANNER_CLASS;
    banner.setAttribute("aria-label", "Happy New Year 2027. Welcome back to campus.");
    banner.innerHTML = `
      <div class="cr-ny-copy">
        <div class="cr-ny-kicker">Happy New Year</div>
        <h2 class="cr-ny-title">Welcome back to campus!</h2>
        <p class="cr-ny-subtitle">New journeys. New memories. Safe rides.</p>
      </div>
      <div class="cr-ny-year" aria-hidden="true">
        <i class="cr-ny-burst cr-ny-burst-one"></i>
        <i class="cr-ny-burst cr-ny-burst-two"></i>
        <i class="cr-ny-sparkle cr-ny-sparkle-one"></i>
        <i class="cr-ny-sparkle cr-ny-sparkle-two"></i>
        <span class="cr-ny-year-number">2027</span>
      </div>
    `;
    return banner;
  };

  // The Find page is mounted/unmounted by React navigation. Keep the
  // seasonal card separate from the existing hero and its carousel.
  const ensureBanner = () => {
    const page = root.querySelector(".find-ride-page");
    if (!page || page.querySelector("." + BANNER_CLASS)) return;
    const hero = page.querySelector(":scope > .hero.hero-carousel");
    if (hero) page.insertBefore(createBanner(), hero);
  };

  ensureBanner();
  const observer = new MutationObserver(ensureBanner);
  observer.observe(root, { childList: true, subtree: true });

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      observer.disconnect();
      root.querySelectorAll("." + BANNER_CLASS).forEach((node) => node.remove());
      style.remove();
      delete document.documentElement.dataset.campusrideFestival;
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFestival, { once: true });
  } else {
    mountFestival();
  }
}
