import React from 'react';

export const MarketingAutomationHeroGraphic: React.FC = () => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className="marketing-automation-graphic"
      style={{
        width: '100%',
        maxWidth: '720px',
        margin: '0 auto',
        aspectRatio: '720 / 500',
        position: 'relative',
        isolation: 'isolate'
      }}
    >
      <style>{`
        .marketing-automation-graphic svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
          background: transparent;
        }

        .auto-circuit {
          stroke-dasharray: 6 8;
          animation: autoFlow 7s linear infinite;
        }

        .auto-circuit-reverse {
          stroke-dasharray: 5 7;
          animation: autoFlowReverse 9s linear infinite;
        }

        .auto-card {
          transform-box: fill-box;
          transform-origin: center;
          animation: autoFloat 4.8s ease-in-out infinite;
        }

        .auto-card-tr { animation-delay: -1.2s; }
        .auto-card-br { animation-delay: -2.4s; }
        .auto-card-bl { animation-delay: -3.6s; }

        .auto-hub {
          transform-box: fill-box;
          transform-origin: center;
          animation: autoHubPulse 4s ease-in-out infinite;
        }

        .auto-spin {
          transform-box: fill-box;
          transform-origin: center;
          animation: autoRotate 32s linear infinite;
        }

        .auto-node-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: autoNodeGlow 2.5s ease-in-out infinite;
        }

        @keyframes autoFlow {
          to { stroke-dashoffset: -140; }
        }

        @keyframes autoFlowReverse {
          to { stroke-dashoffset: 120; }
        }

        @keyframes autoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        @keyframes autoHubPulse {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.35));
          }
          50% {
            transform: scale(1.025);
            filter: drop-shadow(0 0 24px rgba(103, 200, 74, 0.6));
          }
        }

        @keyframes autoRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes autoNodeGlow {
          0%, 100% { opacity: 0.45; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.3); }
        }

        @media (prefers-reduced-motion: reduce) {
          .marketing-automation-graphic * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 720 500"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Lifecycle Marketing Automation Engine showing event triggers, smart segmentation, nurture workflows, and conversion loops"
      >
        <defs>
          {/* Card Gradient */}
          <linearGradient id="autoCardGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#081E38" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#031124" stopOpacity="0.98" />
          </linearGradient>

          {/* Central Hub Gradient */}
          <radialGradient id="autoHubGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#104270" />
            <stop offset="65%" stopColor="#082245" />
            <stop offset="100%" stopColor="#020E21" />
          </radialGradient>

          {/* Brand Conduit Gradients */}
          <linearGradient id="autoGreenCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <linearGradient id="autoCyanGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Ambient Glows & Shadows */}
          <radialGradient id="autoAura">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#67C84A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <filter id="autoShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="7" stdDeviation="9" floodColor="#000814" floodOpacity="0.55" />
          </filter>

          <filter id="autoGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Technical Dot Grid */}
          <pattern id="autoGridPattern" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#00D2D4" opacity="0.12" />
          </pattern>
        </defs>

        {/* Ambient Grid Backdrop */}
        <rect width="720" height="500" rx="16" fill="url(#autoGridPattern)" />
        <circle cx="360" cy="250" r="190" fill="url(#autoAura)" />

        {/* Outer Orbital Telemetry Ring */}
        <g className="auto-spin">
          <circle
            cx="360"
            cy="250"
            r="165"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="1.2"
            strokeDasharray="4 14"
            opacity="0.32"
          />
          <circle cx="525" cy="250" r="3.5" fill="#67C84A" />
          <circle cx="195" cy="250" r="3.5" fill="#00D2D4" />
          <circle cx="360" cy="85" r="3" fill="#38BDF8" />
          <circle cx="360" cy="415" r="3" fill="#67C84A" />
        </g>

        {/* Secondary Accent Orbit */}
        <ellipse
          cx="360"
          cy="250"
          rx="250"
          ry="175"
          fill="none"
          stroke="#164A70"
          strokeWidth="1"
          strokeDasharray="3 9"
          opacity="0.4"
        />

        {/* ======================================================== */}
        {/* ANIMATED CONNECTION CONDUITS                             */}
        {/* Symmetrical outward distribution from Automation Hub     */}
        {/* ======================================================== */}
        <g fill="none">
          {/* Center Hub to Node 01 (Trigger, top-left) */}
          <path
            d="M 360 220 C 300 220, 285 118, 225 118"
            stroke="url(#autoGreenCyan)"
            strokeWidth="2.2"
            className="auto-circuit"
          />
          {/* Center Hub to Node 02 (Segmentation, top-right) */}
          <path
            d="M 360 220 C 420 220, 435 118, 495 118"
            stroke="url(#autoCyanGreen)"
            strokeWidth="2.2"
            className="auto-circuit"
          />
          {/* Center Hub to Node 03 (Nurture Workflow, bottom-right) */}
          <path
            d="M 360 280 C 420 280, 435 363, 495 363"
            stroke="url(#autoGreenCyan)"
            strokeWidth="2.2"
            className="auto-circuit"
          />
          {/* Center Hub to Node 04 (Closed-Loop Impact, bottom-left) */}
          <path
            d="M 360 280 C 300 280, 285 363, 225 363"
            stroke="url(#autoCyanGreen)"
            strokeWidth="2.2"
            className="auto-circuit"
          />
        </g>

        {/* Traveling Energy Pulses */}
        <g>
          {/* Pulse to Node 01 */}
          <circle r="4" fill="#67C84A" filter="url(#autoGlow)">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M 360 220 C 300 220, 285 118, 225 118"
            />
          </circle>
          {/* Pulse to Node 02 */}
          <circle r="4" fill="#00D2D4" filter="url(#autoGlow)">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M 360 220 C 420 220, 435 118, 495 118"
            />
          </circle>
          {/* Pulse to Node 03 */}
          <circle r="4" fill="#67C84A" filter="url(#autoGlow)">
            <animateMotion
              dur="4.5s"
              repeatCount="indefinite"
              path="M 360 280 C 420 280, 435 363, 495 363"
            />
          </circle>
          {/* Pulse to Node 04 */}
          <circle r="4" fill="#00D2D4" filter="url(#autoGlow)">
            <animateMotion
              dur="4.5s"
              repeatCount="indefinite"
              path="M 360 280 C 300 280, 285 363, 225 363"
            />
          </circle>
        </g>

        {/* Animated Junction Nodes */}
        {[
          [290, 142],
          [430, 142],
          [430, 342],
          [290, 342]
        ].map(([x, y], i) => (
          <g key={i} className="auto-node-pulse">
            <circle cx={x} cy={y} r="8" fill="#00D2D4" opacity="0.2" />
            <circle cx={x} cy={y} r="3" fill="#8CFBFF" />
          </g>
        ))}

        {/* ======================================================== */}
        {/* TOP CONSOLE TELEMETRY HEADER                             */}
        {/* ======================================================== */}
        <g filter="url(#autoShadow)">
          <rect
            x="215"
            y="18"
            width="290"
            height="34"
            rx="17"
            fill="url(#autoCardGrad)"
            stroke="#1684D2"
            strokeWidth="1.3"
          />
          <circle cx="236" cy="35" r="3.5" fill="#67C84A" />
          <circle cx="236" cy="35" r="7" fill="#67C84A" opacity="0.25" />
          <text
            x="250"
            y="39"
            fill="#E2F0FD"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1.2"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            LIFECYCLE ORCHESTRATION ENGINE
          </text>


        </g>

        {/* ======================================================== */}
        {/* STAGE 01: EVENT TRIGGER (TOP-LEFT)                       */}
        {/* ======================================================== */}
        <g className="auto-card auto-card-tl" filter="url(#autoShadow)">
          <rect
            x="25"
            y="66"
            width="205"
            height="102"
            rx="16"
            fill="url(#autoCardGrad)"
            stroke="#1684D2"
            strokeWidth="1.4"
          />

          {/* Header Icon + Stage Title */}
          <rect x="38" y="78" width="30" height="30" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.2" />
          <path d="M54 84 L48 93 H53 L52 101 L59 91 H54 Z" fill="#67C84A" />

          <text
            x="78"
            y="90"
            fill="#67C84A"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            01 · TRIGGER
          </text>
          <text
            x="78"
            y="104"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="700"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            Behavioral event
          </text>

          {/* Single Clear Status Badge */}
          <g transform="translate(38, 118)">
            <rect x="0" y="0" width="179" height="28" rx="7" fill="#041830" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
            <circle cx="12" cy="14" r="3.5" fill="#67C84A" />
            <text x="22" y="18" fill="#D9E7F4" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, 'Inter', sans-serif)">
              Demo form captured
            </text>
            <rect x="137" y="25" width="36" height="16" rx="4" fill="rgba(103, 200, 74, 0.2)" />
            <text x="155" y="35.5" fill="#67C84A" fontSize="8" fontWeight="800" textAnchor="middle">+50 pts</text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* STAGE 02: SMART SEGMENTATION (TOP-RIGHT)                 */}
        {/* ======================================================== */}
        <g className="auto-card auto-card-tr" filter="url(#autoShadow)">
          <rect
            x="490"
            y="66"
            width="205"
            height="102"
            rx="16"
            fill="url(#autoCardGrad)"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />

          {/* Header Icon + Stage Title */}
          <rect x="503" y="78" width="30" height="30" rx="8" fill="rgba(0, 210, 212, 0.14)" stroke="#00D2D4" strokeWidth="1.2" />
          <path d="M513 93 H523 M518 87 V99" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />

          <text
            x="543"
            y="90"
            fill="#00D2D4"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            02 · SEGMENT
          </text>
          <text
            x="543"
            y="104"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="700"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            AI qualification
          </text>

          {/* Single Clear Status Badge */}
          <g transform="translate(503, 118)">
            <rect x="0" y="0" width="179" height="28" rx="7" fill="#041830" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1" />
            <circle cx="12" cy="14" r="3.5" fill="#67C84A" />
            <text x="22" y="18" fill="#E2EDF8" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">
              Tier-1 enterprise MQL
            </text>

          </g>
        </g>

        {/* ======================================================== */}
        {/* CENTER ENGINE: HEXALEARN AUTOMATION HUB                  */}
        {/* ======================================================== */}
        <g className="auto-hub" filter="url(#autoShadow)">
          {/* Outer glow rings */}
          <circle cx="360" cy="250" r="102" fill="none" stroke="#00D2D4" strokeWidth="1.2" opacity="0.25" strokeDasharray="3 6" />
          <circle cx="360" cy="250" r="88" fill="none" stroke="url(#autoGreenCyan)" strokeWidth="2.2" opacity="0.65" />

          {/* Central dark sphere */}
          <circle
            cx="360"
            cy="250"
            r="76"
            fill="url(#autoHubGrad)"
            stroke="url(#autoCyanGreen)"
            strokeWidth="3.2"
          />

          {/* Favicon Backlight Aura */}
          <circle cx="360" cy="222" r="26" fill="rgba(0, 222, 235, 0.16)" filter="url(#autoGlow)" />

          {/* Official 3D HexaLearn Favicon Logo */}
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="335"
            y="194"
            width="50"
            height="50"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: 'drop-shadow(0 0 14px rgba(0, 222, 235, 0.65))' }}
          />

          {/* HexaLearn Brand Name & Label */}
          <text
            x="360"
            y="256"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="800"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            letterSpacing="0.5"
          >
            HexaLearn
          </text>

          <text
            x="360"
            y="272"
            textAnchor="middle"
            fill="#67C84A"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            letterSpacing="0.8"
          >
            Automation core
          </text>
        </g>

        {/* ======================================================== */}
        {/* STAGE 03: AUTOMATED NURTURE (BOTTOM-RIGHT)               */}
        {/* ======================================================== */}
        <g className="auto-card auto-card-br" filter="url(#autoShadow)">
          <rect
            x="490"
            y="312"
            width="205"
            height="102"
            rx="16"
            fill="url(#autoCardGrad)"
            stroke="#67C84A"
            strokeWidth="1.4"
          />

          {/* Header Icon + Stage Title */}
          <rect x="503" y="324" width="30" height="30" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.2" />
          <path d="M512 334 H524 V344 H512 Z M512 336 L518 340 L524 336" fill="none" stroke="#67C84A" strokeWidth="1.6" />

          <text
            x="543"
            y="336"
            fill="#67C84A"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            03 · NURTURE
          </text>
          <text
            x="543"
            y="350"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="700"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            Multi-touch drip
          </text>

          {/* Visual 3-Step Milestone Track */}
          <g transform="translate(503, 365)">
            <line x1="16" y1="12" x2="160" y2="12" stroke="rgba(255, 255, 255, 0.18)" strokeWidth="2" strokeDasharray="3 3" />

            {/* Step 1 */}
            <circle cx="16" cy="12" r="5" fill="#67C84A" />
            <text x="16" y="27" fill="#D9E7F4" fontSize="8.5" fontWeight="700" textAnchor="middle">Day 0</text>

            {/* Step 2 */}
            <circle cx="88" cy="12" r="5" fill="#00D2D4" />
            <text x="88" y="27" fill="#A8BFD6" fontSize="8.5" fontWeight="600" textAnchor="middle">Day 2</text>

            {/* Step 3 */}
            <circle cx="160" cy="12" r="5" fill="#67C84A" />
            <text x="160" y="27" fill="#67C84A" fontSize="8.5" fontWeight="800" textAnchor="middle">Day 4</text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* STAGE 04: CONVERSION GROWTH (BOTTOM-LEFT)                */}
        {/* ======================================================== */}
        <g className="auto-card auto-card-bl" filter="url(#autoShadow)">
          <rect
            x="25"
            y="312"
            width="205"
            height="102"
            rx="16"
            fill="url(#autoCardGrad)"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />

          {/* Header Icon + Stage Title */}
          <rect x="38" y="324" width="30" height="30" rx="8" fill="rgba(0, 210, 212, 0.14)" stroke="#00D2D4" strokeWidth="1.2" />
          <path d="M47 334 A5 5 0 1 1 52 339 M47 334 V330 M47 334 H51" fill="none" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" />

          <text
            x="78"
            y="336"
            fill="#00D2D4"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            04 · IMPACT
          </text>
          <text
            x="78"
            y="350"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="700"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            Closed-loop growth
          </text>

          {/* Big Bold Metric + Sparkline */}
          <g transform="translate(38, 365)">
            <text x="0" y="20" fill="#67C84A" fontSize="20" fontWeight="800" fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)">
              +34.8%
            </text>
            <text x="0" y="31" fill="#95ABC2" fontSize="9" fontWeight="600" fontFamily="var(--font-sans, 'Inter', sans-serif)">
              Lead velocity
            </text>

            {/* Clean upward trend sparkline */}
            <path
              d="M106 22 L122 16 L138 19 L154 11 L170 7"
              fill="none"
              stroke="#67C84A"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="170" cy="7" r="3" fill="#67C84A" />
          </g>
        </g>

        {/* ======================================================== */}
        {/* BOTTOM ATTRIBUTION BADGE                                 */}
        {/* ======================================================== */}
        <g filter="url(#autoShadow)">
          <rect
            x="230"
            y="446"
            width="260"
            height="28"
            rx="14"
            fill="url(#autoCardGrad)"
            stroke="rgba(103, 200, 74, 0.45)"
            strokeWidth="1.2"
          />
          <circle cx="248" cy="460" r="3" fill="#67C84A" />
          <circle cx="248" cy="460" r="6" fill="#67C84A" opacity="0.3" />
          <text
            x="260"
            y="463.5"
            fill="#A7F3D0"
            fontSize="9"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            CLOSED-LOOP REVENUE ATTRIBUTION
          </text>
        </g>
      </svg>
    </div>
  );
};
