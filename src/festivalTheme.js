// CampusRide — New Year 2027. Seasonal visuals only; no app logic is changed.
const FESTIVAL = "new-year-2027";
// Jan 1–3 inclusive, based on SRM-AP local time (IST).
const FESTIVAL_END = Date.parse("2027-01-04T00:00:00+05:30");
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
/* Signature New Year finish — sculpted gold, luminous aurora and cinematic depth. */
.cr-ny-banner {
  --ny-ribbon: rgba(52,107,215,.27);
  --ny-ribbon-gold: rgba(185,129,35,.37);
  --ny-light: rgba(255,255,255,.8);
  grid-template-columns:minmax(0,1.12fr) minmax(230px,.88fr);
  min-height:202px;
  padding:28px 34px;
  gap:22px;
  border-radius:24px;
  border-color:#d1dff2;
  background:radial-gradient(ellipse at 80% 36%,rgba(255,229,169,.76),transparent 27%),
    radial-gradient(ellipse at 100% 95%,#b9d1ff,transparent 55%),
    radial-gradient(ellipse at 23% -20%,#fff5de,transparent 46%),
    linear-gradient(115deg,#fffdf8 0%,#f4f8ff 48%,#dce9ff 100%);
  box-shadow:0 18px 42px rgba(26,66,145,.13),0 2px 5px rgba(17,40,89,.05),inset 0 1px 0 #fff;
}
html[data-theme="dark"] .cr-ny-banner,html.dark .cr-ny-banner {
  --ny-ribbon:rgba(103,158,255,.38);
  --ny-ribbon-gold:rgba(234,187,91,.34);
  --ny-light:rgba(218,232,255,.15);
  background:radial-gradient(ellipse at 80% 36%,rgba(226,175,73,.22),transparent 30%),
    radial-gradient(ellipse at 100% 95%,#234778,transparent 56%),
    radial-gradient(ellipse at 22% -20%,#263c66,transparent 47%),
    linear-gradient(120deg,#111b31 0%,#14284b 56%,#172f56 100%);
  border-color:#43587a;
  box-shadow:0 18px 42px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.1);
}
.cr-ny-banner::before {
  z-index:0;opacity:.65;
  background:linear-gradient(108deg,transparent 15%,var(--ny-light) 47%,transparent 68%);
  animation:cr-ny-sweep 2.1s .3s cubic-bezier(.2,.7,.3,1) 2 both;
}
.cr-ny-depth {position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;}
.cr-ny-aurora {
  position:absolute;width:65%;height:185%;top:-55%;right:-10%;border-radius:50%;
  transform:rotate(-27deg);
  background:conic-gradient(from 200deg,transparent 0deg,var(--ny-ribbon) 65deg,transparent 120deg,var(--ny-ribbon-gold) 215deg,transparent 295deg);
  filter:blur(25px);opacity:.65;
  animation:cr-ny-aurora 8s ease-in-out 2 alternate both;
}
.cr-ny-ribbon {
  position:absolute;border:1px solid var(--ny-ribbon);border-radius:50%;width:82%;height:95%;right:-28%;bottom:-35%;
  transform:rotate(-24deg);box-shadow:0 0 18px var(--ny-ribbon),inset 0 0 9px var(--ny-ribbon);
}
.cr-ny-ribbon.second {right:-16%;bottom:-49%;width:98%;height:115%;border-color:var(--ny-ribbon-gold);box-shadow:none;}
.cr-ny-ribbon.third {right:-37%;top:-51%;width:90%;height:104%;border-color:var(--ny-ribbon-gold);box-shadow:none;}
.cr-ny-copy {z-index:2;}
.cr-ny-kicker {font-size:11px;letter-spacing:.18em;margin-bottom:9px;}
.cr-ny-title {font-size:clamp(27px,3.55vw,43px);line-height:1.1;text-wrap:balance;}
.cr-ny-subtitle {font-size:14px;margin-top:10px;}
.cr-ny-art {min-height:144px;z-index:1;}
.cr-ny-halo {width:94%;height:89%;border-color:var(--ny-ribbon-gold);opacity:.75;box-shadow:0 0 16px var(--ny-ribbon);}
.cr-ny-halo-inner {width:77%;height:65%;opacity:.45;box-shadow:none;}
.cr-ny-halo::after {animation:cr-ny-orbit-glint 2.8s .3s ease-in-out 3 alternate both;}
.cr-ny-year {
  font-size:clamp(77px,9.4vw,125px);letter-spacing:-.085em;font-weight:800;
  background-image:linear-gradient(115deg,#805310 0%,#ad7724 17%,#f5d88d 38%,#b57e26 49%,#f8df9f 66%,#8b5e13 88%);
  filter:drop-shadow(0 1px 0 #865e25) drop-shadow(0 6px 8px rgba(105,74,24,.2));
  animation:cr-ny-year-reveal 1s .15s both,cr-ny-foil 3.6s 1.15s ease-in-out 3 alternate both;
}
html[data-theme="dark"] .cr-ny-year,html.dark .cr-ny-year {
  background-image:linear-gradient(115deg,#bb8335 0%,#d9a34c 17%,#fff0bc 38%,#e7b55f 49%,#fff5d3 66%,#bd8737 88%);
  filter:drop-shadow(0 1px 0 #946325) drop-shadow(0 6px 12px rgba(250,204,110,.22));
}
.cr-ny-replay {
  position:absolute;z-index:3;top:10px;right:10px;display:grid;place-items:center;width:34px;height:34px;padding:0;
  border:1px solid var(--ny-ribbon-gold);border-radius:50%;background:var(--ny-light);color:var(--ny-gold);cursor:pointer;font-size:17px;line-height:1;
  transition:background .2s ease,box-shadow .2s ease;
}
.cr-ny-replay:hover {box-shadow:0 0 14px var(--ny-ribbon-gold);}
.cr-ny-replay:focus-visible {outline:2px solid var(--ny-gold);outline-offset:3px;}
.cr-ny-banner.cr-ny-replaying .cr-ny-firework {animation:cr-ny-firework .95s var(--delay,0s) ease-out 1 both;}
html[data-campusride-festival="new-year-2027"] .topbar {
  box-shadow:0 6px 28px var(--cr-ny-accent),inset 0 -1px 0 rgba(230,189,95,.13);
}
html[data-campusride-festival="new-year-2027"] .bottom-nav-item.active .bottom-nav-icon-pill {
  animation:cr-ny-nav-pop .42s cubic-bezier(.2,.75,.25,1) both;
}
@keyframes cr-ny-aurora {from{transform:rotate(-27deg) translate(-3%,0) scale(.94);}to{transform:rotate(-12deg) translate(4%,6%) scale(1.12);}}
@keyframes cr-ny-orbit-glint {from{opacity:.45;transform:scale(.65);}to{opacity:1;transform:scale(1.2);}}
@keyframes cr-ny-nav-pop {0%{scale:.92;}55%{scale:1.08;}100%{scale:1;}}
@media(max-width:768px) {
  .cr-ny-banner {grid-template-columns:minmax(0,1fr);gap:2px;min-height:0;padding:10px 17px 18px;text-align:center;border-radius:20px;}
  .cr-ny-art {order:-1;min-height:100px;max-width:260px;width:100%;margin:0 auto;}
  .cr-ny-year {font-size:clamp(67px,21vw,96px);padding-bottom:4px;}
  .cr-ny-halo {height:77%;width:90%;}
  .cr-ny-halo-inner {height:62%;width:72%;}
  .cr-ny-kicker {justify-content:center;font-size:10px;letter-spacing:.15em;margin-bottom:5px;}
  .cr-ny-title {font-size:clamp(21px,6.15vw,29px);}
  .cr-ny-subtitle {font-size:11.5px;margin-top:6px;}
  .cr-ny-aurora {width:125%;height:140%;top:-55%;right:-27%;}
  .cr-ny-ribbon {width:125%;right:-52%;bottom:-24%;}
  .cr-ny-ribbon.second {width:150%;right:-36%;bottom:-43%;}
  .cr-ny-ribbon.third {width:125%;right:-50%;top:-28%;}
  .cr-ny-replay {width:31px;height:31px;top:9px;right:9px;font-size:15px;}
}
@media(max-width:340px) {
  .cr-ny-banner {padding:9px 10px 15px;}
  .cr-ny-art {min-height:90px;max-width:215px;}
  .cr-ny-title {font-size:20px;}
  .cr-ny-year {font-size:67px;}
}
@media(prefers-reduced-motion:reduce) {
  .cr-ny-banner::before,.cr-ny-year,.cr-ny-aurora,.cr-ny-halo::after,.cr-ny-banner.cr-ny-replaying .cr-ny-firework,
  html[data-campusride-festival="new-year-2027"] .bottom-nav-item.active .bottom-nav-icon-pill {animation:none!important;}
  .cr-ny-replay {display:none;}
}
@media(forced-colors:active) {
  .cr-ny-year,html[data-theme="dark"] .cr-ny-year,html.dark .cr-ny-year {background:none;-webkit-text-fill-color:currentColor;color:CanvasText;filter:none;}
}

/* During the celebration, the existing ride hero stays visible on desktop only.
   Removing the festival stylesheet restores the original mobile hero untouched. */
@media (max-width: 768px) {
  html[data-campusride-festival="new-year-2027"] .find-ride-page > .hero.hero-carousel {
    display: none !important;
  }
}
`;

function mountFestival() {
  if (Date.now() >= FESTIVAL_END || document.getElementById(STYLE_ID)) return;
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
  canvas.style.visibility = "hidden";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let frame = 0;
  let lastFrame = 0;
  let idleTimer = 0;
  let replayBanner = null;
  let currentBanner = null;
  let lastReplayTap = 0;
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

  const clearSurface = () => {
    // Clear the complete physical canvas, including its fractional-DPR edges.
    if (ctx) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
    canvas.style.visibility = "hidden";
  };
  const stopEffects = () => {
    window.clearTimeout(idleTimer);
    idleTimer = 0;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
    particles = [];
    rings = [];
    clearSurface();
    if (replayBanner) replayBanner.classList.remove("cr-ny-replaying");
    replayBanner = null;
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
    // A backgrounded or throttled frame must age the particles, not freeze them.
    const dt = lastFrame ? Math.max(0, Math.min((now - lastFrame) / 16.67, 60)) : 1;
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
      const fade = Math.pow(1 - p.age / p.life, .85);
      if (p.trail) {
        ctx.beginPath();
        ctx.globalAlpha = fade * .67;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(.7, p.size * .42);
        ctx.moveTo(p.x - p.vx * 3.1, p.y - p.vy * 3.1);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .62);
      ctx.restore();
    }
    for (const r of rings) {
      r.age += dt;
      if (r.age < 0 || r.age >= r.life) continue;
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
    else {
      lastFrame = 0;
      window.clearTimeout(idleTimer);
      idleTimer = 0;
      clearSurface();
    }
  }

  function burst(x, y, count, large = false) {
    if (!ctx || reducedMotion.matches || document.hidden) return;
    canvas.style.visibility = "visible";
    // Safety watchdog: even if the browser pauses requestAnimationFrame, no old
    // particles can remain visible after their maximum lifetime.
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      idleTimer = 0;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      particles = [];
      rings = [];
      clearSurface();
    }, 1800);
    const colors = palette();
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2 + Math.random() * .32;
      const velocity = (large ? 2.1 : .6) + Math.random() * (large ? 3.9 : 2.1);
      particles.push({
        x, y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity,
        trail: large || i % 2 === 0, gravity: large ? .065 : .04, rotation: Math.random() * 6.28,
        spin: (Math.random() - .5) * .2, age: 0,
        life: (large ? 30 : 15) + Math.random() * (large ? 22 : 12),
        size: (large ? 3.2 : 1.8) + Math.random() * (large ? 2.8 : 1.3),
        color: colors[i % colors.length]
      });
    }
    particles = particles.slice(-160);
    rings.push({ x, y, radius: large ? 53 : 24, age: 0, life: large ? 26 : 19, color: colors[0] });
    if (!large) rings.push({ x, y, radius: 15, age: -2, life: 16, color: colors[2] });
    rings = rings.slice(-12);
    if (!frame) frame = window.requestAnimationFrame(draw);
  }

  const later = (fn, delay) => {
    const id = window.setTimeout(() => { timers.delete(id); fn(); }, delay);
    timers.add(id);
  };
  const playWelcome = (banner, replay = false) => {
    if ((!replay && welcomePlayed) || reducedMotion.matches || document.hidden) return;
    if (replay) {
      const now = Date.now();
      if (now - lastReplayTap < 250) return;
      lastReplayTap = now;
      // Restart from a clean scene: no queued bursts from the preceding replay.
      stopEffects();
      replayBanner = banner;
      banner.classList.remove("cr-ny-replaying");
      void banner.offsetWidth;
      banner.classList.add("cr-ny-replaying");
      later(() => {
        banner.classList.remove("cr-ny-replaying");
        if (replayBanner === banner) replayBanner = null;
      }, 3000);
    }
    welcomePlayed = true;
    [0,180,370,610,820].forEach((delay,i) => later(() => {
      if (!banner.isConnected) return;
      const b = banner.getBoundingClientRect();
      if (b.bottom < 0 || b.top > height) return;
      const mobile = width <= 768;
      const xs = mobile ? [.20,.80,.49,.10,.88] : [.72,.94,.81,.61,.96];
      const ys = mobile ? [.24,.24,.12,.43,.51] : [.28,.53,.12,.65,.16];
      burst(b.left + b.width * xs[i], b.top + b.height * ys[i], 28, true);
    },260 + delay));
  };

  const createBanner = () => {
    const banner = document.createElement("section");
    banner.className = BANNER_CLASS;
    banner.setAttribute("aria-label", "Happy New Year 2027. Welcome back to campus.");
    banner.innerHTML = `
      <div class="cr-ny-depth" aria-hidden="true"><i class="cr-ny-aurora"></i><i class="cr-ny-ribbon"></i><i class="cr-ny-ribbon second"></i><i class="cr-ny-ribbon third"></i></div>
      <button type="button" class="cr-ny-replay" aria-label="Replay New Year celebration" title="Replay celebration"><span aria-hidden="true">▶</span></button>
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
    banner.querySelector(".cr-ny-replay").addEventListener("click", () => playWelcome(banner, true));
    return banner;
  };
  const ensureBanner = () => {
    if (currentBanner && !currentBanner.isConnected) {
      stopEffects();
      currentBanner = null;
    }
    const page = root.querySelector(".find-ride-page");
    if (!page || page.querySelector("." + BANNER_CLASS)) return;
    const hero = page.querySelector(":scope > .hero.hero-carousel");
    if (!hero) return;
    const banner = createBanner();
    page.insertBefore(banner, hero);
    currentBanner = banner;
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
    if (start.control.classList.contains("cr-ny-replay")) return; // click handles this explicitly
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
  const onVisibility = () => {
    if (Date.now() >= FESTIVAL_END) teardown();
    else if (document.hidden) stopEffects();
  };
  const onMotionChange = () => { if (reducedMotion.matches) stopEffects(); };
  const onPageHide = () => stopEffects();
  const eventOptions = { capture: true, passive: true };
  root.addEventListener("pointerdown", onPointerDown, eventOptions);
  root.addEventListener("pointerup", onPointerUp, eventOptions);
  root.addEventListener("pointercancel", onPointerCancel, eventOptions);
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pagehide", onPageHide);
  document.addEventListener("visibilitychange", onVisibility);
  reducedMotion.addEventListener?.("change", onMotionChange);
  ensureBanner();
  const observer = new MutationObserver(ensureBanner);
  observer.observe(root, { childList: true, subtree: true });

  let expiryTimer = 0;
  let disposed = false;
  const teardown = () => {
    if (disposed) return;
    disposed = true;
    window.clearTimeout(expiryTimer);
    observer.disconnect();
    stopEffects();
    root.removeEventListener("pointerdown", onPointerDown, eventOptions);
    root.removeEventListener("pointerup", onPointerUp, eventOptions);
    root.removeEventListener("pointercancel", onPointerCancel, eventOptions);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pagehide", onPageHide);
    window.removeEventListener("pageshow", checkExpiry);
    document.removeEventListener("visibilitychange", onVisibility);
    reducedMotion.removeEventListener?.("change", onMotionChange);
    root.querySelectorAll("." + BANNER_CLASS).forEach(node => node.remove());
    canvas.remove();
    style.remove();
    delete document.documentElement.dataset.campusrideFestival;
  };
  function checkExpiry() {
    if (disposed) return;
    window.clearTimeout(expiryTimer);
    const remaining = FESTIVAL_END - Date.now();
    if (remaining <= 0) teardown();
    else expiryTimer = window.setTimeout(checkExpiry, Math.min(remaining, 2147483647));
  }
  // Also restore on an already-open tab or one resumed from the browser cache.
  window.addEventListener("pageshow", checkExpiry);
  checkExpiry();

  if (import.meta.hot) import.meta.hot.dispose(teardown);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFestival, { once: true });
  } else {
    mountFestival();
  }
}
