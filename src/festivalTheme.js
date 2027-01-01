// CampusRide — New Year 2027. Seasonal visuals only; no app logic is changed.
const FESTIVAL = "new-year-2027";
const STYLE_ID = "cr-new-year-2027-styles";
const BANNER_CLASS = "cr-ny-banner";
const EFFECT_ID = "cr-ny-effects";
const CSS = `
html[data-campusride-festival="new-year-2027"] {
  --cr-ny-gold: #c69b45;
  --cr-ny-accent: rgba(37, 99, 235, .12);
  --cr-ny-stroke: rgba(183, 139, 48, .45);
}
html[data-campusride-festival="new-year-2027"][data-theme="dark"],
html.dark[data-campusride-festival="new-year-2027"] {
  --cr-ny-gold: #ffda8a;
  --cr-ny-accent: rgba(96, 165, 250, .15);
  --cr-ny-stroke: rgba(255, 218, 138, .35);
}
html[data-campusride-festival="new-year-2027"] .topbar {
  border-bottom-color: var(--cr-ny-stroke);
  box-shadow: 0 5px 24px var(--cr-ny-accent);
}
html[data-campusride-festival="new-year-2027"] .mobile-bottom-nav {
  border-top-color: var(--cr-ny-stroke);
}
html[data-campusride-festival="new-year-2027"] .hero.hero-carousel {
  outline: 1px solid var(--cr-ny-stroke);
  outline-offset: -1px;
}
html[data-campusride-festival="new-year-2027"] .bottom-nav-item.active .bottom-nav-icon-pill,
html[data-campusride-festival="new-year-2027"] .nav-link.active {
  box-shadow: inset 0 0 0 1px var(--cr-ny-stroke);
}
html[data-campusride-festival="new-year-2027"] #root button:not(:disabled):active,
html[data-campusride-festival="new-year-2027"] #root [role="button"]:not([aria-disabled="true"]):active {
  scale: .96;
}
.cr-ny-banner {
  --ny-ink: #122754;
  --ny-muted: #415c84;
  --ny-gold: #8c5d11;
  --ny-gold-bright: #daa94d;
  --ny-border: #cbdcf4;
  --ny-blue: #c5d9ff;
  --ny-glow: rgba(255, 203, 111, .42);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(190px, .56fr);
  align-items: center;
  gap: 18px;
  min-height: 176px;
  padding: 24px 30px;
  margin: 0 0 18px;
  border: 1px solid var(--ny-border);
  border-radius: 22px;
  color: var(--ny-ink);
  background:
    radial-gradient(ellipse at 84% 4%, var(--ny-glow), transparent 44%),
    radial-gradient(ellipse at 100% 90%, var(--ny-blue), transparent 56%),
    linear-gradient(118deg, #fff 1%, #f7faff 50%, #e3edff 100%);
  box-shadow: 0 13px 36px rgba(30, 64, 175, .12), inset 0 1px 0 rgba(255,255,255,.8);
  animation: cr-ny-arrive 650ms cubic-bezier(.2,.8,.2,1) both;
}
html[data-theme="dark"] .cr-ny-banner, html.dark .cr-ny-banner {
  --ny-ink: #f4f7ff;
  --ny-muted: #c6d5ef;
  --ny-gold: #ffdc95;
  --ny-gold-bright: #e8b65e;
  --ny-border: #3c5277;
  --ny-blue: rgba(44, 91, 180, .38);
  --ny-glow: rgba(255, 196, 94, .19);
  background:
    radial-gradient(ellipse at 84% 4%, var(--ny-glow), transparent 48%),
    radial-gradient(ellipse at 100% 90%, var(--ny-blue), transparent 56%),
    linear-gradient(118deg, #101b31 0%, #14264a 57%, #182f59 100%);
  box-shadow: 0 13px 36px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.07);
}
.cr-ny-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  background: linear-gradient(108deg, transparent 20%, rgba(255,255,255,.22) 48%, transparent 65%);
  transform: translateX(-100%);
  animation: cr-ny-sweep 1.7s .35s cubic-bezier(.2,.7,.3,1) 1 both;
}
.cr-ny-banner::after {
  content: "";
  position: absolute;
  height: 2px;
  top: 0;
  left: 12%;
  right: 12%;
  background: linear-gradient(90deg, transparent, var(--ny-gold-bright), #fff0c7, var(--ny-gold-bright), transparent);
  border-radius: 100%;
  pointer-events: none;
  opacity: .8;
}
.cr-ny-copy { min-width: 0; position: relative; z-index: 2; }
.cr-ny-kicker {
  display: flex;
  gap: 8px;
  align-items: center;
  color: var(--ny-gold);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .15em;
  text-transform: uppercase;
  margin-bottom: 8px;
  animation: cr-ny-rise .65s .14s both;
}
.cr-ny-kicker::before {
  content: "";
  width: 9px;
  height: 9px;
  flex: 0 0 9px;
  background: currentColor;
  clip-path: polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%);
}
.cr-ny-title {
  font-family: var(--heading, system-ui);
  font-size: clamp(25px, 3.3vw, 39px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -.045em;
  margin: 0;
  color: var(--ny-ink);
  text-wrap: balance;
  animation: cr-ny-rise .7s .22s both;
}
.cr-ny-subtitle {
  margin: 9px 0 0;
  color: var(--ny-muted);
  font-size: 13.5px;
  line-height: 1.5;
  font-weight: 500;
  animation: cr-ny-rise .7s .31s both;
}
.cr-ny-art {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 126px;
  isolation: isolate;
  pointer-events: none;
}
.cr-ny-halo {
  position: absolute;
  width: 92%;
  height: 96%;
  border: 1px solid var(--ny-gold-bright);
  border-radius: 50%;
  opacity: .27;
  transform: rotate(-17deg);
}
.cr-ny-halo::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 8px;
  left: 11%;
  top: 13%;
  border-radius: 50%;
  background: var(--ny-gold-bright);
  box-shadow: 0 0 14px 3px var(--ny-gold-bright);
}
.cr-ny-halo-inner {
  width: 72%;
  height: 75%;
  opacity: .18;
  transform: rotate(18deg);
}
.cr-ny-year {
  position: relative;
  z-index: 2;
  display: block;
  font-family: var(--heading, system-ui);
  font-size: clamp(70px, 8.4vw, 112px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -.095em;
  padding-right: .09em;
  color: #9c721e;
  background: linear-gradient(115deg, #80550d 0%, #b78326 24%, #e9c677 45%, #9c6915 58%, #d8ac57 74%, #80550d 100%);
  background-size: 190% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 7px rgba(146,98,22,.12));
  animation: cr-ny-year-reveal 850ms .1s both, cr-ny-foil 3.4s 1s ease-in-out 3 alternate both;
}
html[data-theme="dark"] .cr-ny-year, html.dark .cr-ny-year {
  color: #ffdf9c;
  background-image: linear-gradient(115deg,#bc8538 0%,#f5cb7e 24%,#fff5d5 45%,#d8a04b 58%,#ffdc95 74%,#bc8538 100%);
}
.cr-ny-firework {
  position: absolute;
  width: var(--size, 76px);
  height: var(--size, 76px);
  border-radius: 50%;
  background: repeating-conic-gradient(from 8deg, var(--ny-gold-bright) 0deg 2.5deg, transparent 2.5deg 30deg);
  -webkit-mask-image: radial-gradient(circle, transparent 0 20%, #000 24% 45%, transparent 67%);
  mask-image: radial-gradient(circle, transparent 0 20%, #000 24% 45%, transparent 67%);
  opacity: 0;
  animation: cr-ny-firework 3.3s var(--delay, 0s) ease-out 3 both;
}
.cr-ny-firework.one { top: -15%; right: -1%; --size: 94px; --delay: .25s; }
.cr-ny-firework.two { bottom: -13%; left: -3%; --size: 62px; --delay: 1.15s; }
.cr-ny-firework.three { top: 1%; left: 8%; --size: 39px; --delay: 1.75s; }
.cr-ny-star {
  position: absolute;
  width: var(--size, 12px);
  height: var(--size, 12px);
  background: var(--ny-gold-bright);
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  opacity: .6;
  animation: cr-ny-twinkle 1.8s var(--delay, 0s) ease-in-out 5 alternate both;
}
.cr-ny-star.a { top: 14%; left: 5%; --size: 12px; }
.cr-ny-star.b { top: 0; right: 23%; --size: 8px; --delay: .6s; }
.cr-ny-star.c { bottom: 2%; right: 5%; --size: 14px; --delay: .9s; }
.cr-ny-star.d { bottom: 12%; left: 26%; --size: 6px; --delay: .3s; }
#cr-ny-effects {
  position: fixed; inset: 0; width: 100%; height: 100%;
  display: block; pointer-events: none; z-index: 2147483000;
}
@keyframes cr-ny-arrive { from { opacity:0; transform:translateY(12px) scale(.985); } to { opacity:1; transform:none; } }
@keyframes cr-ny-rise { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
@keyframes cr-ny-sweep { from { transform:translateX(-100%); } to { transform:translateX(100%); } }
@keyframes cr-ny-year-reveal { from { opacity:0; transform:translateY(12px) scale(.85); } to { opacity:1; transform:none; } }
@keyframes cr-ny-foil { from { background-position:0% 50%; } to { background-position:100% 50%; } }
@keyframes cr-ny-firework {
  0% { opacity:0; transform:scale(.15); }
  12% { opacity:.8; transform:scale(.65); }
  35% { opacity:.42; transform:scale(1); }
  65%,100% { opacity:0; transform:scale(1.32); }
}
@keyframes cr-ny-twinkle { from { opacity:.25; transform:scale(.65) rotate(-12deg); } to { opacity:.9; transform:scale(1.2) rotate(12deg); } }
@media (max-width: 768px) {
  .cr-ny-banner { grid-template-columns:minmax(0,1fr) minmax(98px, .54fr); min-height: 142px; padding: 17px 15px; gap: 6px; margin-bottom: 12px; border-radius: 17px; }
  .cr-ny-kicker { font-size: 9px; letter-spacing:.09em; gap: 5px; margin-bottom: 6px; }
  .cr-ny-title { font-size: clamp(20px,5.7vw,28px); }
  .cr-ny-subtitle { font-size: 11.5px; margin-top: 6px; }
  .cr-ny-art { min-height: 90px; }
  .cr-ny-year { font-size: clamp(40px,11.8vw,68px); }
  .cr-ny-firework.one { --size: 57px; }
  .cr-ny-firework.two { --size: 42px; }
  .cr-ny-firework.three { --size: 25px; }
}
@media (max-width: 340px) {
  .cr-ny-banner { padding: 13px 11px; grid-template-columns:minmax(0,1fr) 84px; }
  .cr-ny-title { font-size: 18px; }
  .cr-ny-year { font-size: 37px; }
}
@media(prefers-reduced-motion: reduce) {
  .cr-ny-banner, .cr-ny-banner::before, .cr-ny-kicker, .cr-ny-title, .cr-ny-subtitle, .cr-ny-year, .cr-ny-firework, .cr-ny-star { animation: none !important; }
  .cr-ny-firework { opacity: .22; }
  #cr-ny-effects { display:none; }
  html[data-campusride-festival="new-year-2027"] #root button:not(:disabled):active,
  html[data-campusride-festival="new-year-2027"] #root [role="button"]:not([aria-disabled="true"]):active { scale: 1; }
}
@media (forced-colors: active) {
  .cr-ny-year { background:none; -webkit-text-fill-color:currentColor; color:CanvasText; }
}
`;

function mountFestival() {
  if (document.getElementById(STYLE_ID)) return;
  const root = document.getElementById("root");
  if (!root) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
  document.documentElement.dataset.campusrideFestival = FESTIVAL;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  canvas.id = EFFECT_ID;
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let frame = 0;
  let lastFrame = 0;
  let width = 0;
  let height = 0;
  let particles = [];
  let rings = [];
  let welcomePlayed = false;
  let tap = null;
  const timers = new Set();
  const animations = new Set();
  const palette = () => document.documentElement.dataset.theme === "dark" ||
    document.documentElement.classList.contains("dark")
    ? ["#ffe2a0", "#eeb557", "#7ab9ff", "#fff4ce"]
    : ["#af7b23", "#dbab4f", "#2563eb", "#7aa9ee"];
  const resize = () => {
    if (!ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resize();

  const stopEffects = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    particles = [];
    rings = [];
    if (ctx) ctx.clearRect(0, 0, width, height);
    timers.forEach(id => window.clearTimeout(id));
    timers.clear();
    animations.forEach(animation => animation.cancel());
    animations.clear();
    tap = null;
  };

  function draw(now) {
    frame = 0;
    if (!ctx || reducedMotion.matches || document.hidden) {
      stopEffects();
      return;
    }
    const dt = lastFrame ? Math.min((now - lastFrame) / 16.67, 2) : 1;
    lastFrame = now;
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
      p.vx *= Math.pow(.986, dt);
      p.rotation += p.spin * dt;
      if (p.age >= p.life) continue;
      ctx.save();
      ctx.globalAlpha = Math.pow(1 - p.age / p.life, .85);
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .62);
      ctx.restore();
    }
    for (const r of rings) {
      r.age += dt;
      if (r.age >= r.life) continue;
      const progress = r.age / r.life;
      ctx.beginPath();
      ctx.globalAlpha = (1 - progress) * .47;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 1.8;
      ctx.arc(r.x, r.y, 3 + r.radius * (1 - Math.pow(1 - progress, 2)), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    particles = particles.filter(p => p.age < p.life);
    rings = rings.filter(r => r.age < r.life);
    if (particles.length || rings.length) frame = window.requestAnimationFrame(draw);
    else { lastFrame = 0; ctx.clearRect(0, 0, width, height); }
  }

  function burst(x, y, count, large = false) {
    if (!ctx || reducedMotion.matches || document.hidden) return;
    const colors = palette();
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2 + Math.random() * .32;
      const velocity = (large ? 2.1 : .6) + Math.random() * (large ? 3.9 : 2.1);
      particles.push({
        x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity,
        gravity: large ? .065 : .04, rotation: Math.random() * 6.28,
        spin: (Math.random() - .5) * .2, age: 0,
        life: (large ? 30 : 15) + Math.random() * (large ? 22 : 12),
        size: (large ? 3.2 : 1.8) + Math.random() * (large ? 2.8 : 1.3),
        color: colors[i % colors.length]
      });
    }
    particles = particles.slice(-160);
    rings.push({ x, y, radius: large ? 53 : 24, age: 0, life: large ? 26 : 19, color: colors[0] });
    rings = rings.slice(-12);
    if (!frame) frame = window.requestAnimationFrame(draw);
  }

  const later = (fn, delay) => {
    const id = window.setTimeout(() => { timers.delete(id); fn(); }, delay);
    timers.add(id);
  };
  const playWelcome = banner => {
    if (welcomePlayed || reducedMotion.matches || document.hidden) return;
    welcomePlayed = true;
    // Confine the opening celebration to the greeting card's right side.
    [0, 230, 510].forEach((delay, i) => later(() => {
      if (!banner.isConnected) return;
      const b = banner.getBoundingClientRect();
      if (b.bottom < 0 || b.top > height) return;
      burst(b.left + b.width * [.80, .94, .72][i], b.top + b.height * [.26, .54, .61][i], 24, true);
    }, 170 + delay));
  };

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
      <div class="cr-ny-art" aria-hidden="true">
        <div class="cr-ny-halo"></div><div class="cr-ny-halo cr-ny-halo-inner"></div>
        <i class="cr-ny-firework one"></i><i class="cr-ny-firework two"></i><i class="cr-ny-firework three"></i>
        <i class="cr-ny-star a"></i><i class="cr-ny-star b"></i><i class="cr-ny-star c"></i><i class="cr-ny-star d"></i>
        <span class="cr-ny-year">2027</span>
      </div>
    `;
    return banner;
  };
  const ensureBanner = () => {
    const page = root.querySelector(".find-ride-page");
    if (!page || page.querySelector("." + BANNER_CLASS)) return;
    const hero = page.querySelector(":scope > .hero.hero-carousel");
    if (!hero) return;
    const banner = createBanner();
    page.insertBefore(banner, hero);
    playWelcome(banner);
  };

  // Passive delegated feedback: never blocks clicks, navigation or scrolling.
  const targetFor = el => {
    if (!(el instanceof Element)) return null;
    const control = el.closest("button, a[href], [role='button'], ." + BANNER_CLASS);
    if (!control || !root.contains(control) ||
      control.matches(":disabled, [aria-disabled='true'], [inert]") ||
      control.closest("[inert]")) return null;
    return control;
  };
  const onPointerDown = event => {
    if (!event.isPrimary || event.button !== 0 || reducedMotion.matches) return;
    const control = targetFor(event.target);
    tap = control ? { control, id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  };
  const onPointerUp = event => {
    if (!tap || event.pointerId !== tap.id) return;
    const start = tap;
    tap = null;
    if (reducedMotion.matches || !start.control.isConnected ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 12 ||
      targetFor(event.target) !== start.control) return;
    const isBanner = start.control.classList.contains(BANNER_CLASS);
    burst(event.clientX, event.clientY, isBanner ? 22 : 7, isBanner);
    if (!isBanner && typeof start.control.animate === "function") {
      try {
        const animation = start.control.animate(
          [{ scale: ".96" }, { scale: "1.035", offset: .55 }, { scale: "1" }],
          { duration: 210, easing: "cubic-bezier(.22,.7,.25,1)" }
        );
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      } catch { /* Cosmetic effect only. */ }
    }
  };
  const onPointerCancel = event => { if (tap?.id === event.pointerId) tap = null; };
  const onVisibility = () => { if (document.hidden) stopEffects(); };
  const onMotionChange = () => { if (reducedMotion.matches) stopEffects(); };
  const eventOptions = { capture: true, passive: true };
  root.addEventListener("pointerdown", onPointerDown, eventOptions);
  root.addEventListener("pointerup", onPointerUp, eventOptions);
  root.addEventListener("pointercancel", onPointerCancel, eventOptions);
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  reducedMotion.addEventListener?.("change", onMotionChange);
  ensureBanner();
  const observer = new MutationObserver(ensureBanner);
  observer.observe(root, { childList: true, subtree: true });

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      observer.disconnect();
      stopEffects();
      root.removeEventListener("pointerdown", onPointerDown, eventOptions);
      root.removeEventListener("pointerup", onPointerUp, eventOptions);
      root.removeEventListener("pointercancel", onPointerCancel, eventOptions);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener?.("change", onMotionChange);
      root.querySelectorAll("." + BANNER_CLASS).forEach(node => node.remove());
      canvas.remove();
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
