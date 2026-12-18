import { CAMPUS_RIDE_LOGO } from "../assets/logo";
import "./MaintenancePage.css";

const FLOATING_PARTICLES = [
  { left: "8%", top: "18%", size: 8, delay: "0s", duration: "9s" },
  { left: "18%", top: "74%", size: 6, delay: "1.5s", duration: "11s" },
  { left: "28%", top: "28%", size: 5, delay: "0.8s", duration: "10s" },
  { left: "72%", top: "22%", size: 7, delay: "2.1s", duration: "12s" },
  { left: "84%", top: "68%", size: 9, delay: "0.4s", duration: "9.5s" },
  { left: "90%", top: "36%", size: 5, delay: "1.9s", duration: "11.5s" },
  { left: "48%", top: "12%", size: 6, delay: "2.6s", duration: "10.5s" },
  { left: "58%", top: "86%", size: 7, delay: "1.1s", duration: "12.5s" },
];

export default function MaintenancePage() {
  return (
    <div className="cr-maint-shell" role="main" aria-labelledby="cr-maint-title">
      {/* Subtle Floating Background Particles */}
      <div className="cr-maint-particles" aria-hidden="true">
        {FLOATING_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="cr-maint-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <section className="cr-maint-card">
        {/* Original CampusRide Brand */}
        <header className="cr-maint-brand">
          <img
            src={CAMPUS_RIDE_LOGO}
            alt="CampusRide"
            className="cr-maint-logo"
            width="52"
            height="52"
          />
          <span className="cr-maint-brand-name">CampusRide</span>
        </header>

        {/* Paused Journey Car Illustration */}
        <div className="cr-maint-illustration" aria-hidden="true">
          <svg
            className="cr-maint-svg"
            viewBox="0 0 360 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="crMaintRoad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(186, 230, 253, 0.1)" />
                <stop offset="50%" stopColor="rgba(186, 230, 253, 0.55)" />
                <stop offset="100%" stopColor="rgba(186, 230, 253, 0.1)" />
              </linearGradient>
              <linearGradient id="crMaintCarBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dbeafe" />
              </linearGradient>
              <linearGradient id="crMaintCarGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>

            {/* Route Path */}
            <path
              d="M28 118 H332"
              stroke="url(#crMaintRoad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M44 118 H132"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="2"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
            <path
              d="M228 118 H316"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="2"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />

            {/* Route Start & Destination Pins */}
            <circle cx="32" cy="118" r="5" fill="#38bdf8" />
            <circle cx="328" cy="118" r="5" fill="rgba(186, 230, 253, 0.45)" />

            {/* Soft Car Ground Shadow */}
            <ellipse cx="180" cy="122" rx="64" ry="6" fill="rgba(3, 14, 38, 0.45)" />

            {/* Animated Resting Car */}
            <g className="cr-maint-car-group">
              {/* Car Body */}
              <path
                d="M116 96 C116 88 121 82 130 80 L144 62 C148 56 156 52 166 52 H198 C208 52 216 56 221 63 L234 80 C242 82 246 88 246 96 V105 C246 109 243 112 238 112 H124 C119 112 116 109 116 105 Z"
                fill="url(#crMaintCarBody)"
              />
              {/* Side Accent Stripe */}
              <path
                d="M120 94 H242"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              {/* Cabin Windows */}
              <path
                d="M149 65 C152 60 158 58 165 58 H177 V79 H139 Z"
                fill="url(#crMaintCarGlass)"
              />
              <path
                d="M184 58 H198 C205 58 211 60 215 65 L224 79 H184 Z"
                fill="url(#crMaintCarGlass)"
              />
              {/* Gentle Headlight Glow */}
              <circle cx="241" cy="92" r="4" fill="#fde047" opacity="0.9" />
              <ellipse cx="256" cy="92" rx="14" ry="5" fill="rgba(253, 224, 71, 0.18)" />
              {/* Wheels */}
              <circle cx="144" cy="112" r="12" fill="#0f172a" stroke="#e0f2fe" strokeWidth="2.5" />
              <circle cx="144" cy="112" r="4.5" fill="#93c5fd" />
              <circle cx="218" cy="112" r="12" fill="#0f172a" stroke="#e0f2fe" strokeWidth="2.5" />
              <circle cx="218" cy="112" r="4.5" fill="#93c5fd" />
            </g>

            {/* Under Maintenance / Construction Indicator Badge */}
            <g transform="translate(162, 12)">
              <g className="cr-maint-pause-badge">
                <circle cx="18" cy="18" r="16" fill="#0f295c" stroke="#fbbf24" strokeWidth="2" />
                <path
                  d="M21.5 11.5a4.2 4.2 0 0 0-5.4 5.4l-5.2 5.2a1.4 1.4 0 0 0 2 2l5.2-5.2a4.2 4.2 0 0 0 5.4-5.4l-2.3 2.3-2-2 2.3-2.3Z"
                  fill="#fde047"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Under Maintenance / Construction Copy */}
        <div className="cr-maint-copy">
          <div className="cr-maint-status-pill">Under Maintenance</div>
          <h1 id="cr-maint-title" className="cr-maint-heading">
            CampusRide is currently under maintenance.
          </h1>
          <p className="cr-maint-body">
            We&apos;re working behind the scenes on platform upgrades and improvements to make your campus commute even better.
          </p>
          <p className="cr-maint-body cr-maint-hope">
            Thank you for your patience — we&apos;ll be back online shortly! 💙
          </p>
        </div>

        <footer className="cr-maint-footer">
          CampusRide — Ride Together, Go Further.
        </footer>
      </section>
    </div>
  );
}
