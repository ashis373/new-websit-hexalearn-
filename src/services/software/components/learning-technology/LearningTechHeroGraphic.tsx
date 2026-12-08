import React from 'react';

interface LearningTechHeroGraphicProps {
  className?: string;
}

export const LearningTechHeroGraphic: React.FC<LearningTechHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`learning-tech-hero-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '620px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes ltStreamFlow {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes ltBeaconPulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.35); }
        }
        @keyframes ltWaveShimmer {
          0%, 100% { opacity: 0.9; }
          50% { opacity: 0.6; }
        }
        .lt-signal-beam {
          stroke-dasharray: 4 8;
          animation: ltStreamFlow 1.8s linear infinite;
        }
        .lt-fast-beam {
          stroke-dasharray: 3 6;
          animation: ltStreamFlow 1.2s linear infinite;
        }
        .lt-beacon-dot {
          animation: ltBeaconPulse 2s ease-in-out infinite;
          transform-origin: center;
        }
        /* Stable, jerk-free hover transitions */
        .lt-interactive-card {
          cursor: pointer;
        }
        .lt-interactive-card .lt-card-frame {
          transition: stroke 0.22s ease, fill 0.22s ease;
        }
        .lt-interactive-card:hover .lt-card-frame {
          stroke: #67C84A !important;
          stroke-width: 1.5px !important;
        }
      `}</style>

      <svg
        viewBox="0 0 540 370"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 24px 50px rgba(0, 12, 34, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Learning Technology and Real-Time xAPI Telemetry Engine"
      >
        <defs>
          {/* Main Canvas Dark Gradient */}
          <linearGradient id="ltCanvasBg" x1="0" y1="0" x2="540" y2="370" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00091a" />
            <stop offset="50%" stopColor="#001438" />
            <stop offset="100%" stopColor="#000714" />
          </linearGradient>

          {/* Window Chrome Header Gradient */}
          <linearGradient id="ltHeaderBg" x1="0" y1="0" x2="540" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#001844" />
            <stop offset="100%" stopColor="#000e26" />
          </linearGradient>

          {/* Card Fill Gradient */}
          <linearGradient id="ltCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.06)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          {/* Progress / Chart Trendline Gradient */}
          <linearGradient id="ltTrendGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Chart Fill Gradient */}
          <linearGradient id="ltTrendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.28)" />
            <stop offset="100%" stopColor="rgba(0, 210, 212, 0)" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="ltGlowPulse" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Base Canvas Background */}
        <rect width="540" height="370" rx="20" fill="url(#ltCanvasBg)" />

        {/* Ambient Radial Colored Glows */}
        <circle cx="270" cy="180" r="140" fill="#00D2D4" opacity="0.08" filter="blur(55px)" />
        <circle cx="440" cy="80" r="100" fill="#3E8F2A" opacity="0.10" filter="blur(50px)" />
        <circle cx="90" cy="300" r="110" fill="#67C84A" opacity="0.08" filter="blur(45px)" />

        {/* Subtle Background Architectural Tech Grid */}
        <g opacity="0.07" stroke="#38bdf8" strokeWidth="0.8">
          <line x1="0" y1="90" x2="540" y2="90" strokeDasharray="3 6" />
          <line x1="0" y1="180" x2="540" y2="180" strokeDasharray="3 6" />
          <line x1="0" y1="270" x2="540" y2="270" strokeDasharray="3 6" />
          <line x1="180" y1="36" x2="180" y2="370" strokeDasharray="3 6" />
          <line x1="360" y1="36" x2="360" y2="370" strokeDasharray="3 6" />
        </g>

        {/* 2. Top Window Chrome */}
        <rect width="540" height="36" fill="url(#ltHeaderBg)" />
        <line x1="0" y1="36" x2="540" y2="36" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

        {/* Window Control Dots */}
        <circle cx="20" cy="18" r="4" fill="#EF4444" opacity="0.85" />
        <circle cx="33" cy="18" r="4" fill="#F59E0B" opacity="0.85" />
        <circle cx="46" cy="18" r="4" fill="#10B981" opacity="0.85" />

        {/* Window Title */}
        <text
          x="62"
          y="22"
          fill="#94a3b8"
          fontSize="10"
          fontFamily="var(--font-sans, Inter, sans-serif)"
          fontWeight="600"
          letterSpacing="0.02em"
        >
          HexaLearn Learning Technology • Telemetry Engine
        </text>

        {/* Live Streaming Pill */}
        <g transform="translate(416, 8)">
          <rect
            width="112"
            height="20"
            rx="10"
            fill="rgba(62, 143, 42, 0.16)"
            stroke="rgba(62, 143, 42, 0.35)"
            strokeWidth="1"
          />
          <circle cx="11" cy="10" r="3" fill="#67C84A" className="lt-beacon-dot" />
          <text
            x="20"
            y="14"
            fill="#67C84A"
            fontSize="8.5"
            fontFamily="var(--font-heading, Inter, sans-serif)"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            xAPI STREAMING
          </text>
        </g>

        {/* ======================================================== */}
        {/* 3. TIER 1: INTERACTIVE LEARNING PORTAL & COURSE MOCKUP    */}
        {/* ======================================================== */}
        <g transform="translate(18, 50)">
          {/* Main Course Viewport Card */}
          <rect
            className="lt-card-frame"
            width="504"
            height="100"
            rx="12"
            fill="rgba(0, 18, 56, 0.75)"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
          />

          {/* Left Mini Media / Course Thumbnail Mockup */}
          <g transform="translate(14, 14)">
            <rect width="92" height="72" rx="8" fill="rgba(0, 12, 34, 0.85)" stroke="rgba(255, 255, 255, 0.1)" />
            {/* Play Button Icon */}
            <circle cx="46" cy="36" r="16" fill="rgba(62, 143, 42, 0.25)" stroke="#67C84A" strokeWidth="1.2" />
            <polygon points="42,30 54,36 42,42" fill="#67C84A" />
            {/* Micro Progress Bar on Video */}
            <rect x="10" y="60" width="72" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.15)" />
            <rect x="10" y="60" width="54" height="3" rx="1.5" fill="#00D2D4" />
          </g>

          {/* Center Course Info & Standards */}
          <g transform="translate(120, 16)">
            {/* Standards Chip */}
            <rect width="138" height="18" rx="5" fill="rgba(0, 210, 212, 0.15)" stroke="rgba(0, 210, 212, 0.3)" />
            <text x="8" y="13" fill="#00D2D4" fontSize="8.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              SCORM/xAPI/cmi5 Standards
            </text>

            {/* Course Title */}
            <text x="0" y="38" fill="#ffffff" fontSize="12.5" fontWeight="800" fontFamily="var(--font-heading, Inter, sans-serif)">
              Interactive Learning &amp; Simulation Engine
            </text>

            {/* Description */}
            <text x="0" y="55" fill="#94a3b8" fontSize="9.5" fontWeight="500">
              Real-time learner state machine &bull; Sub-35ms statement dispatch
            </text>

            {/* Accessibility Tag */}
            <g transform="translate(0, 64)">
              <rect width="154" height="16" rx="4" fill="rgba(56, 189, 248, 0.12)" stroke="rgba(56, 189, 248, 0.25)" />
              <text x="6" y="12" fill="#38BDF8" fontSize="8" fontWeight="700">
                WCAG, ADA, and 508 compliance
              </text>
            </g>
          </g>

          {/* Right Learner Mastery Donut Gauge */}
          <g transform="translate(426, 14)">
            <rect width="64" height="72" rx="8" fill="rgba(0, 12, 34, 0.5)" stroke="rgba(255, 255, 255, 0.08)" />
            {/* Circular Gauge Ring */}
            <circle cx="32" cy="30" r="18" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="3" fill="none" />
            <circle
              cx="32"
              cy="30"
              r="18"
              stroke="#67C84A"
              strokeWidth="3.2"
              strokeDasharray="113"
              strokeDashoffset="14"
              strokeLinecap="round"
              fill="none"
              transform="rotate(-90 32 30)"
            />
            <text x="32" y="34" fill="#ffffff" fontSize="10" fontWeight="800" textAnchor="middle" fontFamily="var(--font-heading, Inter, sans-serif)">
              96%
            </text>
            <text x="32" y="58" fill="#67C84A" fontSize="7.5" fontWeight="700" textAnchor="middle">
              COMPLETED
            </text>
          </g>
        </g>

        {/* Animated Connector Signal Beams (Tier 1 -> Tier 2) */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5">
          <path d="M110 150 L110 166" fill="none" />
          <path d="M110 150 L110 166" fill="none" stroke="#67C84A" strokeWidth="1.8" className="lt-signal-beam" />

          <path d="M270 150 L270 166" fill="none" />
          <path d="M270 150 L270 166" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="lt-signal-beam" />

          <path d="M430 150 L430 166" fill="none" />
          <path d="M430 150 L430 166" fill="none" stroke="#38BDF8" strokeWidth="1.8" className="lt-signal-beam" />
        </g>

        {/* ======================================================== */}
        {/* 4. TIER 2: REAL-TIME xAPI LRS STREAM & TELEMETRY CHART   */}
        {/* ======================================================== */}
        <g transform="translate(18, 166)">
          {/* Main Telemetry Shell */}
          <rect
            className="lt-card-frame"
            width="504"
            height="104"
            rx="12"
            fill="rgba(0, 14, 40, 0.92)"
            stroke="rgba(0, 210, 212, 0.25)"
            strokeWidth="1"
          />

          {/* Left Live Statement Feed */}
          <g transform="translate(14, 12)">
            <text x="0" y="10" fill="#94a3b8" fontSize="9" fontWeight="700" letterSpacing="0.06em">
              LIVE xAPI STATEMENT DISPATCH (LRS INGEST)
            </text>

            {/* Statement 1 */}
            <g transform="translate(0, 20)">
              <rect width="248" height="19" rx="4" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.06)" />
              <circle cx="8" cy="9.5" r="2.5" fill="#67C84A" />
              <text x="16" y="13" fill="#cbd5e1" fontSize="8.5" fontWeight="600" fontFamily="monospace">
                learner.completed(Module_04) &bull; 98%
              </text>
              <text x="238" y="13" textAnchor="end" fill="#67C84A" fontSize="7.5" fontWeight="700">VERIFIED</text>
            </g>

            {/* Statement 2 */}
            <g transform="translate(0, 42)">
              <rect width="248" height="19" rx="4" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.06)" />
              <circle cx="8" cy="9.5" r="2.5" fill="#00D2D4" />
              <text x="16" y="13" fill="#cbd5e1" fontSize="8.5" fontWeight="600" fontFamily="monospace">
                learner.passed(Adaptive_Quiz) &bull; 100%
              </text>
              <text x="238" y="13" textAnchor="end" fill="#00D2D4" fontSize="7.5" fontWeight="700">RECORDED</text>
            </g>

            {/* Statement 3 */}
            <g transform="translate(0, 64)">
              <rect width="248" height="19" rx="4" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.06)" />
              <circle cx="8" cy="9.5" r="2.5" fill="#38BDF8" />
              <text x="16" y="13" fill="#cbd5e1" fontSize="8.5" fontWeight="600" fontFamily="monospace">
                lrs.synced(HR_Systems_SSO) &bull; OK
              </text>
              <text x="238" y="13" textAnchor="end" fill="#38BDF8" fontSize="7.5" fontWeight="700">SYNCED</text>
            </g>
          </g>

          {/* Right Telemetry Mastery Curve Chart */}
          <g transform="translate(280, 12)">
            {/* Chart Frame */}
            <rect width="210" height="80" rx="8" fill="rgba(0, 8, 24, 0.65)" stroke="rgba(255, 255, 255, 0.08)" />

            {/* Chart Header */}
            <text x="10" y="14" fill="#94a3b8" fontSize="8.5" fontWeight="600">
              Competency Growth Curve
            </text>
            <text x="200" y="14" textAnchor="end" fill="#67C84A" fontSize="8" fontWeight="700">
              &bull; 28ms LATENCY
            </text>

            {/* Chart Area Fill */}
            <path
              d="M10 60 L35 52 L65 55 L95 40 L125 44 L155 30 L195 22 L195 68 L10 68 Z"
              fill="url(#ltTrendFill)"
            />

            {/* Trendline */}
            <path
              d="M10 60 L35 52 L65 55 L95 40 L125 44 L155 30 L195 22"
              fill="none"
              stroke="url(#ltTrendGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Chart Dots */}
            <circle cx="95" cy="40" r="2.8" fill="#00D2D4" />
            <circle cx="195" cy="22" r="3.2" fill="#67C84A" filter="url(#ltGlowPulse)" />

            {/* Metric Tag */}
            <text x="10" y="74" fill="#cbd5e1" fontSize="8" fontWeight="600">
              Zero Data Loss &bull; 100% Ingest Accuracy
            </text>
          </g>
        </g>

        {/* Animated Connector Signal Beams (Tier 2 -> Tier 3) */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5">
          <path d="M110 270 L110 286" fill="none" />
          <path d="M110 270 L110 286" fill="none" stroke="#67C84A" strokeWidth="1.8" className="lt-signal-beam" />

          <path d="M270 270 L270 286" fill="none" />
          <path d="M270 270 L270 286" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="lt-signal-beam" />

          <path d="M430 270 L430 286" fill="none" />
          <path d="M430 270 L430 286" fill="none" stroke="#38BDF8" strokeWidth="1.8" className="lt-signal-beam" />
        </g>

        {/* ======================================================== */}
        {/* 5. TIER 3: CONNECTED ECOSYSTEM NODES (LMS, LRS, HR)       */}
        {/* ======================================================== */}
        <g transform="translate(18, 286)">
          {/* Node 1: LMS Delivery & Portals */}
          <g className="lt-interactive-card" transform="translate(0, 0)">
            <rect
              className="lt-card-frame"
              width="158"
              height="68"
              rx="10"
              fill="url(#ltCardBg)"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="1"
            />
            {/* Monitor / LMS Icon */}
            <circle cx="22" cy="22" r="11" fill="rgba(62, 143, 42, 0.2)" />
            <path
              d="M16 17h12v9H16zM22 26v4M18 30h8"
              stroke="#67C84A"
              strokeWidth="1.2"
              fill="none"
            />
            <text x="42" y="23" dominantBaseline="central" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              LMS &amp; Portals
            </text>
            <text x="14" y="44" fill="#94a3b8" fontSize="8.5" fontWeight="500">
              Canvas, Moodle, &amp; Custom
            </text>
            <text x="14" y="58" fill="#67C84A" fontSize="8.5" fontWeight="700">
              &bull; Auto-Sync Active
            </text>
          </g>

          {/* Node 2: Learning Record Store (LRS) */}
          <g className="lt-interactive-card" transform="translate(173, 0)">
            <rect
              className="lt-card-frame"
              width="158"
              height="68"
              rx="10"
              fill="url(#ltCardBg)"
              stroke="rgba(0, 210, 212, 0.3)"
              strokeWidth="1"
            />
            {/* Database / LRS Icon */}
            <circle cx="22" cy="22" r="11" fill="rgba(0, 210, 212, 0.2)" />
            <path
              d="M16 18c0-1.2 2.7-2 6-2s6 .8 6 2v8c0 1.2-2.7 2-6 2s-6-.8-6-2V18zM16 22c0 1.2 2.7 2 6 2s6-.8 6-2"
              stroke="#00D2D4"
              strokeWidth="1.2"
              fill="none"
            />
            <text x="42" y="23" dominantBaseline="central" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              Real-Time LRS
            </text>
            <text x="14" y="44" fill="#94a3b8" fontSize="8.5" fontWeight="500">
              xAPI statement storage
            </text>
            <text x="14" y="58" fill="#00D2D4" fontSize="8.5" fontWeight="700">
              &bull; High-Throughput Bus
            </text>
          </g>

          {/* Node 3: HR Systems & Enterprise Identity */}
          <g className="lt-interactive-card" transform="translate(346, 0)">
            <rect
              className="lt-card-frame"
              width="158"
              height="68"
              rx="10"
              fill="url(#ltCardBg)"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="1"
            />
            {/* Key / Shield Icon */}
            <circle cx="22" cy="22" r="11" fill="rgba(56, 189, 248, 0.2)" />
            <path
              d="M22 14l5 2v4c0 3-2 5.5-5 7-3-1.5-5-4-5-7v-4l5-2z"
              stroke="#38BDF8"
              strokeWidth="1.2"
              fill="none"
            />
            <text x="42" y="23" dominantBaseline="central" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              HR Systems &amp; SSO
            </text>
            <text x="14" y="44" fill="#94a3b8" fontSize="8.5" fontWeight="500">
              SAML 2.0 &amp; credential sync
            </text>
            <text x="14" y="58" fill="#38BDF8" fontSize="8.5" fontWeight="700">
              &bull; Enterprise Automated
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
