/**
 * CAMPUSRIDE — PRODUCTION FESTIVAL THEME SYSTEM
 * File: src/festivalTheme.js
 *
 * THEME: CLASSIC FESTIVE CHRISTMAS ("Red, Evergreen & Crisp Snowfall on CampusRide")
 *
 * Designed for a joyful, classic Christmas CampusRide experience:
 * - Preserves CampusRide's original logo, branding, layout, and ride functionality.
 * - Classic Christmas Red & Evergreen Pine palette blended harmoniously with CampusRide Blue.
 * - Gliding vector Santa Hat indicator on active desktop & mobile navigation tabs.
 * - Glowing vector Christmas Tree & gifts corner art + classic Red/Green/Gold lights in hero.
 * - Crisp, visible 6-point crystal snowflakes with smooth GPU-accelerated snowfall.
 * - Full Light & Dark mode support, prefers-reduced-motion, tab-inactivity battery saver,
 *   and 100% idempotent cleanup.
 *
 * MANUAL ACTIVATION:
 *   active: true  -> Activates Classic Christmas theme
 *   active: false -> Restores 100% original vanilla CampusRide
 */

// ============================================================================
// 1. FESTIVAL THEME CONFIGURATION (MANUAL ON / OFF ONLY)
// ============================================================================

const festivalTheme = {
  active: true, // Set to false to instantly deactivate and restore vanilla CampusRide
  name: "Christmas Edition",
  type: "christmas",
  year: "2026",
  colors: {
    // Classic Christmas Red, Evergreen & CampusRide Blue
    campusBlue: "#0284c7",
    christmasRed: "#dc2626",
    crimsonDeep: "#991b1b",
    evergreen: "#059669",
    pineDeep: "#064e3b",
    warmGold: "#f59e0b",
    starGold: "#fde047",
    snowWhite: "#ffffff",
    iceBlue: "#38bdf8",
    aura: "rgba(220, 38, 38, 0.18)",
    greenAura: "rgba(5, 150, 105, 0.20)",
    borderRed: "rgba(220, 38, 38, 0.36)",
    borderGreen: "rgba(5, 150, 105, 0.38)",

    // Dark Mode Palette
    darkRed: "#f87171",
    darkGreen: "#34d399",
    darkGold: "#fde68a",
    darkAura: "rgba(52, 211, 153, 0.22)",
    darkBorderGreen: "rgba(52, 211, 153, 0.36)",
  },
  decorations: {
    navMarker: true,
    heroBannerFestive: true,
    cardFestiveAccents: true,
    snowfall: true
  },
  animations: true
};

export default festivalTheme;

// ============================================================================
// 2. CONSTANTS & LIFECYCLE IDENTIFIERS
// ============================================================================

const STYLE_ID = "campusride-festival-theme-styles";
const OVERLAY_ID = "campusride-festival-decorations";
const CLEANUP_KEY = "__campusRideFestivalCleanup__";
const PAUSED_CLASS = "cr-xmas-paused";

// ============================================================================
// 3. CLASSIC CHRISTMAS SVG & HTML GENERATORS
// ============================================================================

/**
 * Crisp Vector Santa Hat SVG for Active Nav Tab Indicator
 */
function getSantaHatSVGString(size = 28) {
  const uid = `crSanta_${Math.random().toString(36).slice(2, 8)}`;
  return `
    <svg class="cr-xmas-nav-svg" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${uid}_red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ef4444"/>
          <stop offset="65%" stop-color="#dc2626"/>
          <stop offset="100%" stop-color="#991b1b"/>
        </linearGradient>
        <linearGradient id="${uid}_fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <g class="cr-xmas-hat-sway">
        <!-- Hat Body -->
        <path d="M5 20 C7 10 14 5 22 7 C25 8 27 12 26 15 C24 14 22 14 21 15 C19 16 20 19 21 20 Z" fill="url(#${uid}_red)" stroke="#7f1d1d" stroke-width="0.6"/>
        <!-- White Fluffy Brim -->
        <rect x="3.5" y="18.5" width="19.5" height="5.5" rx="2.75" fill="url(#${uid}_fur)" stroke="#cbd5e1" stroke-width="0.6"/>
        <!-- White Pom-Pom -->
        <circle cx="26.5" cy="14.5" r="3.1" fill="url(#${uid}_fur)" stroke="#cbd5e1" stroke-width="0.6"/>
      </g>
    </svg>
  `;
}

/**
 * Classic Vector Christmas Tree & Gifts Art (Bottom-Right of Hero)
 */
const CHRISTMAS_TREE_ART_SVG = `
  <svg viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="crTree_top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
      <linearGradient id="crTree_mid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10b981"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
      <linearGradient id="crTree_bot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#059669"/>
        <stop offset="100%" stop-color="#064e3b"/>
      </linearGradient>
    </defs>

    <!-- Soft Ground Snow -->
    <ellipse cx="70" cy="150" rx="56" ry="7" fill="rgba(255, 255, 255, 0.22)"/>

    <!-- Trunk -->
    <rect x="63" y="128" width="14" height="20" rx="2" fill="#78350f"/>

    <!-- Layered Evergreen Tree -->
    <polygon points="70,58 20,132 120,132" fill="url(#crTree_bot)"/>
    <polygon points="70,38 28,100 112,100" fill="url(#crTree_mid)"/>
    <polygon points="70,18 38,68 102,68" fill="url(#crTree_top)"/>

    <!-- Subtle Snow Tips -->
    <path d="M70 18 L57 38 Q64 42 70 38 Q76 42 83 38 Z" fill="rgba(255,255,255,0.45)"/>

    <!-- Golden Tree Topper Star -->
    <path d="M70 4 L73 11.5 L81 12.2 L74.8 17.4 L76.7 25.2 L70 21 L63.3 25.2 L65.2 17.4 L59 12.2 L67 11.5 Z" fill="#fde047" stroke="#f59e0b" stroke-width="0.6"/>

    <!-- Tree Ornaments (Red & Gold) -->
    <circle cx="62" cy="54" r="3.6" fill="#ef4444"/>
    <circle cx="79" cy="60" r="3.2" fill="#fde047"/>
    <circle cx="54" cy="84" r="4" fill="#fde047"/>
    <circle cx="72" cy="80" r="3.8" fill="#ef4444"/>
    <circle cx="88" cy="88" r="3.5" fill="#ffffff"/>
    <circle cx="44" cy="116" r="4.2" fill="#ef4444"/>
    <circle cx="64" cy="112" r="3.8" fill="#fde047"/>
    <circle cx="82" cy="118" r="4" fill="#ef4444"/>
    <circle cx="98" cy="114" r="3.6" fill="#fde047"/>

    <!-- Gift Boxes Under Tree -->
    <g transform="translate(26, 134)">
      <rect width="20" height="15" rx="2" fill="#dc2626"/>
      <rect x="8" width="4" height="15" fill="#fde047"/>
      <rect y="5.5" width="20" height="3.5" fill="#fde047"/>
    </g>
    <g transform="translate(92, 136)">
      <rect width="18" height="13" rx="2" fill="#0284c7"/>
      <rect x="7" width="4" height="13" fill="#ffffff"/>
      <rect y="5" width="18" height="3" fill="#ffffff"/>
    </g>
  </svg>
`;

/**
 * Classic Red, Evergreen & Warm Gold Christmas Lights Garland
 */
function getChristmasGarlandHTML() {
  const bulbs = [
    { left: 6, color: "#ef4444", delay: 0.0 },
    { left: 16, color: "#fde047", delay: 0.6 },
    { left: 26, color: "#22c55e", delay: 1.2 },
    { left: 36, color: "#ef4444", delay: 0.3 },
    { left: 46, color: "#fde047", delay: 1.5 },
    { left: 56, color: "#22c55e", delay: 0.9 },
    { left: 66, color: "#ef4444", delay: 1.4 },
    { left: 76, color: "#fde047", delay: 0.4 },
    { left: 86, color: "#22c55e", delay: 1.1 },
    { left: 94, color: "#ef4444", delay: 0.7 },
  ];

  let wireD = "M0,3";
  for (let i = 0; i < 10; i++) {
    const xMid = i * 40 + 20;
    const xEnd = (i + 1) * 40;
    wireD += ` Q${xMid},17 ${xEnd},3`;
  }

  const bulbsHtml = bulbs
    .map(
      (b) => `
      <span class="cr-xmas-bulb-wrap" style="left:${b.left}%;">
        <span class="cr-xmas-bulb-cap"></span>
        <span class="cr-xmas-bulb" style="animation-delay:${b.delay}s;--cr-xmas-bulb-c:${b.color}"></span>
      </span>
    `
    )
    .join("");

  return `
    <div class="cr-xmas-garland-container">
      <svg class="cr-xmas-wave-svg" viewBox="0 0 400 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="${wireD}" fill="none" stroke="rgba(16, 185, 129, 0.55)" stroke-width="1.6" vector-effect="non-scaling-stroke"/>
      </svg>
      ${bulbsHtml}
    </div>
  `;
}

/**
 * Classic Christmas Hero Badge with Vector Holly & Santa Hat Accent
 */
function getChristmasHeroBadgeHTML() {
  return `
    <div class="cr-xmas-hero-badge" aria-label="CampusRide Merry Christmas Edition">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M4 16 C6 8 12 4 19 6 C21 7 22 10 21 12 C19.5 11.5 18 12 17.5 13 C17 14 17.5 15.5 18 16 Z" fill="#ef4444"/>
        <rect x="3" y="15" width="15.5" height="4" rx="2" fill="#ffffff"/>
        <circle cx="21" cy="12" r="2.2" fill="#ffffff"/>
      </svg>
      <span class="cr-xmas-badge-text">
        <strong class="cr-xmas-title">MERRY CHRISTMAS</strong>
        <span class="cr-xmas-sub">CAMPUSRIDE HOLIDAY</span>
      </span>
    </div>
  `;
}

/**
 * Visible, Crisp 6-Point Crystal Snowflakes + Soft Snow Flurries
 */
function getSnowfallHTML() {
  const flakes = [
    { l: 4, s: 15, dur: 11.5, del: -2.0, op: 0.78, drift: "18px", crystal: true },
    { l: 10, s: 7, dur: 14.2, del: -6.5, op: 0.55, drift: "-14px", crystal: false },
    { l: 16, s: 13, dur: 12.8, del: -1.2, op: 0.72, drift: "14px", crystal: true },
    { l: 23, s: 6, dur: 15.8, del: -9.0, op: 0.50, drift: "-12px", crystal: false },
    { l: 30, s: 16, dur: 10.8, del: -4.4, op: 0.75, drift: "20px", crystal: true },
    { l: 37, s: 8, dur: 14.8, del: -7.8, op: 0.52, drift: "-16px", crystal: false },
    { l: 44, s: 14, dur: 13.2, del: -3.1, op: 0.70, drift: "16px", crystal: true },
    { l: 52, s: 7, dur: 16.0, del: -10.5, op: 0.48, drift: "-12px", crystal: false },
    { l: 59, s: 15, dur: 11.4, del: -5.3, op: 0.76, drift: "18px", crystal: true },
    { l: 66, s: 8, dur: 14.5, del: -2.7, op: 0.54, drift: "-16px", crystal: false },
    { l: 73, s: 13, dur: 12.4, del: -8.4, op: 0.72, drift: "14px", crystal: true },
    { l: 80, s: 7, dur: 15.4, del: -4.0, op: 0.50, drift: "-10px", crystal: false },
    { l: 87, s: 16, dur: 11.0, del: -6.2, op: 0.74, drift: "16px", crystal: true },
    { l: 94, s: 12, dur: 13.0, del: -1.8, op: 0.68, drift: "-14px", crystal: true },
  ];

  const crystalSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" width="100%" height="100%" aria-hidden="true" focusable="false">
      <line x1="12" y1="2" x2="12" y2="22"/>
      <line x1="3.34" y1="7" x2="20.66" y2="17"/>
      <line x1="20.66" y1="7" x2="3.34" y2="17"/>
      <polyline points="9,4.5 12,7 15,4.5"/>
      <polyline points="9,19.5 12,17 15,19.5"/>
      <polyline points="4.5,10 7.5,9.5 6.5,6.5"/>
      <polyline points="19.5,14 16.5,14.5 17.5,17.5"/>
      <polyline points="17.5,6.5 16.5,9.5 19.5,10"/>
      <polyline points="6.5,17.5 7.5,14.5 4.5,14"/>
    </svg>
  `;

  return flakes
    .map(
      (f) => `
      <span class="cr-xmas-snowflake ${f.crystal ? "is-crystal" : "is-flurry"}"
            style="left:${f.l}%;width:${f.s}px;height:${f.s}px;animation-duration:${f.dur}s;animation-delay:${f.del}s;--cr-snow-op:${f.op};--cr-snow-drift:${f.drift};">
        ${f.crystal ? crystalSvg : ""}
      </span>
    `
    )
    .join("");
}

// ============================================================================
// 4. CLASSIC CHRISTMAS CSS ENGINE
// ============================================================================

function buildChristmasCSS(colors = {}) {
  const christmasRed = colors.christmasRed || "#dc2626";
  const evergreen = colors.evergreen || "#059669";
  const warmGold = colors.warmGold || "#f59e0b";
  const aura = colors.aura || "rgba(220, 38, 38, 0.18)";
  const greenAura = colors.greenAura || "rgba(5, 150, 105, 0.20)";
  const borderRed = colors.borderRed || "rgba(220, 38, 38, 0.36)";
  const borderGreen = colors.borderGreen || "rgba(5, 150, 105, 0.38)";

  const darkRed = colors.darkRed || "#f87171";
  const darkGreen = colors.darkGreen || "#34d399";
  const darkAura = colors.darkAura || "rgba(52, 211, 153, 0.22)";
  const darkBorderGreen = colors.darkBorderGreen || "rgba(52, 211, 153, 0.36)";

  return `
    /* ==========================================================================
       0. DESIGN TOKENS
       ========================================================================== */
    body.campusride-festival-active {
      --cr-xmas-red: ${christmasRed};
      --cr-xmas-green: ${evergreen};
      --cr-xmas-gold: ${warmGold};
      --cr-xmas-aura: ${aura};
      --cr-xmas-green-aura: ${greenAura};
      --cr-xmas-border-red: ${borderRed};
      --cr-xmas-border-green: ${borderGreen};
    }

    html.dark body.campusride-festival-active {
      --cr-xmas-red: ${darkRed};
      --cr-xmas-green: ${darkGreen};
      --cr-xmas-aura: ${darkAura};
      --cr-xmas-border-green: ${darkBorderGreen};
      --cr-xmas-border-red: rgba(248, 113, 113, 0.42);
    }

    /* ==========================================================================
       1. TOPBAR & GLIDING SANTA HAT INDICATOR
       ========================================================================== */
    body.campusride-festival-active .topbar {
      border-bottom: 1.5px solid var(--cr-xmas-border-green) !important;
      box-shadow: 0 4px 18px -4px var(--cr-xmas-green-aura) !important;
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }

    body.campusride-festival-active .main-nav {
      position: relative !important;
    }

    body.campusride-festival-active .brand-mark {
      box-shadow: 0 0 0 1.5px var(--cr-xmas-border-red), 0 0 14px var(--cr-xmas-aura) !important;
      transition: box-shadow 0.25s ease;
    }

    .cr-xmas-tab-hat {
      position: absolute;
      bottom: -14px;
      left: 0;
      width: 28px;
      height: 28px;
      pointer-events: none !important;
      z-index: 50;
      transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.2s ease;
      filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));
      will-change: transform, opacity;
    }

    /* ==========================================================================
       2. MOBILE BOTTOM NAV SANTA HAT INDICATOR
       ========================================================================== */
    body.campusride-festival-active .mobile-bottom-nav {
      border-top: 1.5px solid var(--cr-xmas-border-green) !important;
      box-shadow: 0 -4px 18px -2px var(--cr-xmas-green-aura) !important;
      overflow: visible !important;
    }

    .cr-xmas-mobile-hat {
      position: absolute;
      top: -15px;
      left: 0;
      width: 24px;
      height: 24px;
      pointer-events: none !important;
      z-index: 120;
      transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.2s ease;
      filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.35));
      will-change: transform, opacity;
    }

    .cr-xmas-nav-svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .cr-xmas-hat-sway {
      transform-box: fill-box;
      transform-origin: 50% 80%;
      animation: crXmasHatSway 3.4s ease-in-out infinite;
      will-change: transform;
    }

    @keyframes crXmasHatSway {
      0%, 100% { transform: rotate(0deg); }
      35% { transform: rotate(-6deg); }
      70% { transform: rotate(5deg); }
    }

    /* ==========================================================================
       3. HERO BANNER (CLASSIC RED, EVERGREEN & CAMPUSRIDE ROYAL BLUE)
       ========================================================================== */
    body.campusride-festival-active .hero {
      position: relative !important;
      overflow: hidden !important;
      background:
        radial-gradient(ellipse 55% 65% at 92% 15%, rgba(220, 38, 38, 0.34) 0%, transparent 65%),
        radial-gradient(circle at 12% 85%, rgba(5, 150, 105, 0.35) 0%, transparent 55%),
        linear-gradient(135deg, #042f2e 0%, #064e3b 32%, #072d62 72%, #7f1d1d 100%) !important;
      border: 1.5px solid rgba(52, 211, 153, 0.35) !important;
      box-shadow: 0 16px 36px -8px rgba(6, 78, 59, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;
    }

    body.campusride-festival-active .hero .eyebrow {
      color: #a7f3d0 !important;
      letter-spacing: 0.1em !important;
      text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
    }

    body.campusride-festival-active .hero h1 span {
      background: linear-gradient(135deg, #fef08a 0%, #fde047 50%, #f59e0b 100%) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      filter: drop-shadow(0 2px 10px rgba(245, 158, 11, 0.3));
    }

    body.campusride-festival-active .stat-pill {
      background: rgba(6, 78, 59, 0.56) !important;
      border: 1px solid rgba(167, 243, 208, 0.32) !important;
      backdrop-filter: blur(8px) !important;
      -webkit-backdrop-filter: blur(8px) !important;
      color: #ecfdf5 !important;
    }

    body.campusride-festival-active .stat-pill strong {
      color: #fde047 !important;
    }

    .cr-xmas-hero-fx {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none !important;
      overflow: hidden !important;
      z-index: 1;
    }

    /* Classic Garland Lights */
    .cr-xmas-garland-container {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 24px;
    }

    .cr-xmas-wave-svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 24px;
      display: block;
    }

    .cr-xmas-bulb-wrap {
      position: absolute;
      top: 6px;
      margin-left: -4px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .cr-xmas-bulb-cap {
      width: 4px;
      height: 2px;
      background: #064e3b;
      border-radius: 1px;
    }

    .cr-xmas-bulb {
      width: 8px;
      height: 10px;
      border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
      background: radial-gradient(circle at 35% 30%, #ffffff 0%, var(--cr-xmas-bulb-c, #fde047) 65%, rgba(0, 0, 0, 0.15) 100%);
      box-shadow: 0 0 10px 2px var(--cr-xmas-bulb-c, #fde047);
      animation: crXmasBulbGlow 2.4s ease-in-out infinite alternate;
      will-change: opacity, transform;
    }

    @keyframes crXmasBulbGlow {
      0% { opacity: 0.60; transform: scale(0.92); }
      100% { opacity: 1; transform: scale(1.08); }
    }

    /* Christmas Tree & Gifts Corner Art (Bottom-Right) */
    .cr-xmas-tree-corner {
      position: absolute;
      right: 12px;
      bottom: -2px;
      width: 112px;
      height: 128px;
      opacity: 0.88;
      pointer-events: none;
      filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.35));
    }

    .cr-xmas-tree-corner svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* Merry Christmas Hero Badge */
    .cr-xmas-hero-badge {
      position: absolute;
      top: 14px;
      right: 16px;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(127, 29, 29, 0.78);
      border: 1px solid rgba(253, 224, 71, 0.45);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
      z-index: 5;
      pointer-events: none;
      user-select: none;
    }

    .cr-xmas-badge-text {
      display: flex;
      flex-direction: column;
      line-height: 1.1;
    }

    .cr-xmas-badge-text .cr-xmas-title {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #fde047;
    }

    .cr-xmas-badge-text .cr-xmas-sub {
      font-size: 7.5px;
      font-weight: 600;
      letter-spacing: 0.05em;
      color: #fecaca;
      text-transform: uppercase;
    }

    /* ==========================================================================
       4. RIDE CARDS & INPUTS (CLASSIC RED & GREEN ACCENTS)
       ========================================================================== */
    body.campusride-festival-active .ride-card {
      border-top: 2.5px solid var(--cr-xmas-border-green) !important;
      transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease !important;
    }

    body.campusride-festival-active .ride-card:hover {
      box-shadow: 0 10px 24px -4px var(--cr-xmas-aura), 0 0 0 1px var(--cr-xmas-border-red) !important;
      border-top-color: var(--cr-xmas-red) !important;
    }

    body.campusride-festival-active .vehicle-pill {
      background: #ecfdf5 !important;
      border: 1px solid rgba(5, 150, 105, 0.35) !important;
      color: #065f46 !important;
      font-weight: 600 !important;
    }

    html.dark body.campusride-festival-active .vehicle-pill {
      background: rgba(16, 185, 129, 0.14) !important;
      border-color: rgba(52, 211, 153, 0.35) !important;
      color: #6ee7b7 !important;
    }

    body.campusride-festival-active .button-primary:hover:not(:disabled) {
      box-shadow: 0 6px 18px rgba(2, 132, 199, 0.42), 0 0 0 2px var(--cr-xmas-border-green) !important;
    }

    body.campusride-festival-active input:focus,
    body.campusride-festival-active select:focus,
    body.campusride-festival-active textarea:focus,
    body.campusride-festival-active .gender-select-trigger:focus-visible {
      border-color: var(--cr-xmas-green) !important;
      box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.18) !important;
    }

    body.campusride-festival-active .tab-btn.active {
      border-color: var(--cr-xmas-green) !important;
      box-shadow: 0 2px 10px -2px var(--cr-xmas-green-aura) !important;
    }

    /* ==========================================================================
       5. VISIBLE CRISP SNOWFALL OVERLAY
       ========================================================================== */
    #${OVERLAY_ID} {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none !important;
      user-select: none !important;
      overflow: hidden;
      z-index: 35;
    }

    .cr-xmas-snowflake {
      position: absolute;
      top: -24px;
      pointer-events: none !important;
      opacity: 0;
      animation: crXmasSnowfall linear infinite;
      will-change: transform, opacity;
    }

    .cr-xmas-snowflake.is-crystal {
      color: #0284c7;
      filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.9));
    }

    .cr-xmas-snowflake.is-flurry {
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56, 189, 248, 0.85) 0%, rgba(186, 230, 253, 0.55) 65%, transparent 100%);
    }

    html.dark .cr-xmas-snowflake.is-crystal {
      color: #f0f9ff;
      filter: drop-shadow(0 0 4px rgba(186, 230, 253, 0.75));
    }

    html.dark .cr-xmas-snowflake.is-flurry {
      background: radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(186, 230, 253, 0.6) 65%, transparent 100%);
    }

    @keyframes crXmasSnowfall {
      0% {
        opacity: 0;
        transform: translate3d(0, -10px, 0) rotate(0deg);
      }
      10% {
        opacity: var(--cr-snow-op, 0.7);
      }
      85% {
        opacity: var(--cr-snow-op, 0.7);
      }
      100% {
        opacity: 0;
        transform: translate3d(var(--cr-snow-drift, 16px), 102vh, 0) rotate(180deg);
      }
    }

    /* ==========================================================================
       6. TAB INACTIVITY PERFORMANCE GUARD
       ========================================================================== */
    html.${PAUSED_CLASS} .cr-xmas-hat-sway,
    html.${PAUSED_CLASS} .cr-xmas-bulb,
    html.${PAUSED_CLASS} .cr-xmas-snowflake {
      animation-play-state: paused !important;
    }

    /* ==========================================================================
       7. RESPONSIVE DESIGN (TABLETS & PHONES)
       ========================================================================== */
    @media (max-width: 768px) {
      .cr-xmas-tree-corner {
        width: 72px;
        height: 84px;
        right: 6px;
        bottom: 0;
        opacity: 0.45;
      }

      .cr-xmas-hero-badge {
        top: 10px;
        right: 10px;
        padding: 4px 9px;
      }

      .cr-xmas-badge-text .cr-xmas-title {
        font-size: 9px;
      }

      .cr-xmas-badge-text .cr-xmas-sub {
        font-size: 7px;
      }

      body.campusride-festival-active .hero .eyebrow {
        max-width: calc(100% - 145px);
        line-height: 1.3;
      }

      .cr-xmas-snowflake:nth-of-type(even) {
        display: none !important;
      }
    }

    @media (max-width: 480px) {
      .cr-xmas-bulb-wrap:nth-of-type(even) {
        display: none;
      }
    }

    /* ==========================================================================
       8. ACCESSIBILITY: REDUCED MOTION SUPPORT
       ========================================================================== */
    @media (prefers-reduced-motion: reduce) {
      .cr-xmas-hat-sway,
      .cr-xmas-bulb,
      .cr-xmas-snowflake {
        animation: none !important;
      }

      .cr-xmas-snowflake {
        display: none !important;
      }

      .cr-xmas-tab-hat,
      .cr-xmas-mobile-hat {
        transition: none !important;
      }
    }
  `;
}

function buildFestivalCSS(config = {}) {
  return buildChristmasCSS(config.colors || {});
}

// ============================================================================
// 5. DOM DECORATION ATTACHMENT & TEARDOWN ENGINE
// ============================================================================

let domObserver = null;
let attachRafId = 0;
let visibilityHandler = null;
let resizeHandler = null;

function updateMovingNavMarker() {
  // Desktop Topbar Nav
  const mainNav = document.querySelector(".main-nav");
  if (mainNav && window.getComputedStyle(mainNav).display !== "none") {
    const activeLink = mainNav.querySelector(".nav-link.active");
    let marker = mainNav.querySelector(".cr-xmas-tab-hat");
    if (!marker) {
      marker = document.createElement("div");
      marker.className = "cr-xmas-tab-hat";
      marker.setAttribute("aria-hidden", "true");
      marker.innerHTML = getSantaHatSVGString(28);
      mainNav.appendChild(marker);
    }

    if (activeLink) {
      const left = activeLink.offsetLeft + activeLink.offsetWidth / 2 - 14;
      marker.style.transform = `translateX(${left}px)`;
      marker.style.opacity = "1";
    } else {
      marker.style.opacity = "0";
    }
  }

  // Mobile Bottom Nav
  const mobileNav = document.querySelector(".mobile-bottom-nav");
  if (mobileNav && window.getComputedStyle(mobileNav).display !== "none") {
    const activeItem = mobileNav.querySelector(".bottom-nav-item.active");
    let mobileMarker = mobileNav.querySelector(".cr-xmas-mobile-hat");
    if (!mobileMarker) {
      mobileMarker = document.createElement("div");
      mobileMarker.className = "cr-xmas-mobile-hat";
      mobileMarker.setAttribute("aria-hidden", "true");
      mobileMarker.innerHTML = getSantaHatSVGString(24);
      mobileNav.appendChild(mobileMarker);
    }

    if (activeItem) {
      const left = activeItem.offsetLeft + activeItem.offsetWidth / 2 - 12;
      mobileMarker.style.transform = `translateX(${left}px)`;
      mobileMarker.style.opacity = "1";
    } else {
      mobileMarker.style.opacity = "0";
    }
  }
}

function attachHeroBannerChristmas() {
  const hero = document.querySelector(".find-ride-page .hero, .hero");
  if (!hero) return;

  const existingFx = hero.querySelector(".cr-xmas-hero-fx, .cr-aloha-hero-fx, .cr-dw-hero-fx");
  if (existingFx) {
    existingFx.remove();
  }
  hero.querySelectorAll(".cr-xmas-hero-badge, .cr-aloha-hero-badge, .cr-dw-hero-diya").forEach((el) => el.remove());

  const fx = document.createElement("div");
  fx.className = "cr-xmas-hero-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.innerHTML = `
    <div class="cr-xmas-tree-corner">${CHRISTMAS_TREE_ART_SVG}</div>
    ${getChristmasGarlandHTML()}
    ${getChristmasHeroBadgeHTML()}
  `;
  hero.appendChild(fx);
}

// ============================================================================
// 6. MASTER CLEANUP & APPLICATION
// ============================================================================

export function cleanupFestivalTheme() {
  if (typeof document === "undefined") return;

  if (domObserver) {
    domObserver.disconnect();
    domObserver = null;
  }

  if (attachRafId) {
    cancelAnimationFrame(attachRafId);
    attachRafId = 0;
  }

  if (visibilityHandler) {
    document.removeEventListener("visibilitychange", visibilityHandler);
    visibilityHandler = null;
  }
  document.documentElement.classList.remove(PAUSED_CLASS);

  if (resizeHandler) {
    window.removeEventListener("resize", resizeHandler);
    resizeHandler = null;
  }

  const styleEl = document.getElementById(STYLE_ID);
  if (styleEl) styleEl.remove();

  const overlayEl = document.getElementById(OVERLAY_ID);
  if (overlayEl) overlayEl.remove();

  document
    .querySelectorAll(".cr-xmas-tab-hat, .cr-xmas-tab-star, .cr-xmas-tab-ornament, .cr-aloha-tab-flower, .cr-dw-tab-diya")
    .forEach((el) => el.remove());
  document
    .querySelectorAll(".cr-xmas-mobile-hat, .cr-xmas-mobile-star, .cr-xmas-mobile-ornament, .cr-aloha-mobile-flower, .cr-dw-mobile-diya")
    .forEach((el) => el.remove());
  document
    .querySelectorAll(".cr-xmas-hero-fx, .cr-aloha-hero-fx, .cr-dw-hero-fx, .cr-xmas-hero-badge, .cr-aloha-hero-badge, .cr-dw-hero-diya")
    .forEach((el) => el.remove());

  document.body.classList.remove("campusride-festival-active");
  document.documentElement.removeAttribute("data-festival");
}

export function applyFestivalTheme(config) {
  if (typeof document === "undefined") return;

  cleanupFestivalTheme();

  if (!config || !config.active) return;

  const styleEl = document.createElement("style");
  styleEl.id = STYLE_ID;
  styleEl.textContent = buildFestivalCSS(config);
  document.head.appendChild(styleEl);

  document.body.classList.add("campusride-festival-active");
  document.documentElement.setAttribute("data-festival", config.type || "christmas");

  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = config.decorations?.snowfall !== false ? getSnowfallHTML() : "";
  document.body.appendChild(overlay);

  const attachAll = () => {
    if (config.decorations?.navMarker !== false) updateMovingNavMarker();
    if (config.decorations?.heroBannerFestive !== false) attachHeroBannerChristmas();
  };

  attachAll();

  const scheduleAttach = () => {
    if (attachRafId) return;
    attachRafId = requestAnimationFrame(() => {
      attachRafId = 0;
      attachAll();
    });
  };

  domObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "childList" || (m.type === "attributes" && m.attributeName === "class")) {
        scheduleAttach();
        break;
      }
    }
  });

  domObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"]
  });

  visibilityHandler = () => {
    document.documentElement.classList.toggle(PAUSED_CLASS, document.hidden);
  };
  document.addEventListener("visibilitychange", visibilityHandler);
  visibilityHandler();

  resizeHandler = () => {
    if (festivalTheme && festivalTheme.active) {
      scheduleAttach();
    }
  };
  window.addEventListener("resize", resizeHandler, { passive: true });
}

// ============================================================================
// 7. AUTO-BOOT & VITE HMR INTEGRATION
// ============================================================================

if (typeof window !== "undefined") {
  if (typeof window[CLEANUP_KEY] === "function") {
    try {
      window[CLEANUP_KEY]();
    } catch (_) {}
  }
  window[CLEANUP_KEY] = cleanupFestivalTheme;

  const runBoot = () => {
    if (festivalTheme && festivalTheme.active) {
      applyFestivalTheme(festivalTheme);
    } else {
      cleanupFestivalTheme();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runBoot, { once: true });
  } else {
    runBoot();
  }

  if (import.meta && import.meta.hot) {
    import.meta.hot.dispose(() => cleanupFestivalTheme());
    import.meta.hot.accept(() => runBoot());
  }
}
