import React from 'react';

export const ContentStrategyHeroGraphic: React.FC = () => {
  return (
    <div className="thought-visual">
      <style>{`
        .thought-visual {
          width: 100%;
          max-width: 620px;
          aspect-ratio: 16 / 11;
          margin: 0 auto;
          position: relative;
          isolation: isolate;
        }

        .thought-visual svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .tv-orbit {
          transform-origin: 290px 195px;
          animation: tv-rotate 36s linear infinite;
        }

        .tv-orbit-reverse {
          transform-origin: 290px 195px;
          animation: tv-rotate 48s linear infinite reverse;
        }

        .tv-dash {
          stroke-dasharray: 6 10;
          animation: tv-flow-outward 3.2s linear infinite;
        }

        .tv-core-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: tv-pulse 4s ease-in-out infinite;
        }

        .tv-float-top {
          animation: tv-float-a 6s ease-in-out infinite;
        }

        .tv-float-bottom {
          animation: tv-float-b 6.5s ease-in-out infinite;
          animation-delay: 1s;
        }

        .tv-card-hover {
          transition: transform 0.3s ease, filter 0.3s ease;
          cursor: default;
        }

        .tv-card-hover:hover {
          filter: drop-shadow(0 6px 16px rgba(103, 200, 74, 0.25));
        }

        @keyframes tv-rotate {
          to { transform: rotate(360deg); }
        }

        @keyframes tv-flow-outward {
          to { stroke-dashoffset: -160; }
        }

        @keyframes tv-pulse {
          0%, 100% { opacity: 0.85; transform: scale(0.98); }
          50% { opacity: 1; transform: scale(1.02); }
        }

        @keyframes tv-float-a {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes tv-float-b {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .thought-visual *,
          .thought-visual *::before,
          .thought-visual *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 580 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Thought Leadership Content and Strategic Audience Authority Framework"
        style={{ fontFamily: 'var(--font-heading, "Plus Jakarta Sans", -apple-system, sans-serif)' }}
      >
        <defs>
          <radialGradient id="tv-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#144166" />
            <stop offset="65%" stopColor="#08233C" />
            <stop offset="100%" stopColor="#000C22" />
          </radialGradient>

          <radialGradient id="tv-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#00D2D4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000C22" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="tv-card-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D2742" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#05182C" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="tv-grad-green" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8AE66B" />
            <stop offset="100%" stopColor="#3E8F2A" />
          </linearGradient>

          <linearGradient id="tv-grad-cyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5E8" />
            <stop offset="100%" stopColor="#009EA3" />
          </linearGradient>

          <filter id="tv-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="tv-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Ambient Radiant Field */}
        <circle cx="290" cy="195" r="190" fill="url(#tv-aura)" />

        {/* Technical Coordinate Matrix */}
        <g stroke="#3A5874" strokeWidth="0.5" opacity="0.14">
          <line x1="40" y1="48" x2="540" y2="48" />
          <line x1="40" y1="142" x2="540" y2="142" />
          <line x1="40" y1="195" x2="540" y2="195" />
          <line x1="40" y1="248" x2="540" y2="248" />
          <line x1="40" y1="342" x2="540" y2="342" />
          <line x1="52" y1="30" x2="52" y2="360" />
          <line x1="188" y1="30" x2="188" y2="360" />
          <line x1="290" y1="30" x2="290" y2="360" />
          <line x1="392" y1="30" x2="392" y2="360" />
          <line x1="528" y1="30" x2="528" y2="360" />
        </g>

        {/* Concentric Ambient Orbits */}
        <g className="tv-orbit">
          <ellipse cx="290" cy="195" rx="148" ry="96" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 9" opacity="0.28" />
          <circle cx="438" cy="195" r="3" fill="#67C84A" />
          <circle cx="142" cy="195" r="2.5" fill="#00D2D4" />
        </g>

        <g className="tv-orbit-reverse">
          <ellipse cx="290" cy="195" rx="118" ry="118" stroke="#00D2D4" strokeWidth="1" strokeDasharray="2 8" opacity="0.22" />
          <circle cx="290" cy="77" r="2.5" fill="#00D2D4" />
          <circle cx="290" cy="313" r="3" fill="#67C84A" />
        </g>

        {/* Conduits: Symmetrical curved pathways from center to 4 cards */}
        <g strokeWidth="1.4">
          {/* Static Guide Tracks */}
          <path d="M236 160 Q205 125 188 95" stroke="#67C84A" strokeOpacity="0.32" fill="none" />
          <path d="M344 160 Q375 125 392 95" stroke="#00D2D4" strokeOpacity="0.32" fill="none" />
          <path d="M236 230 Q205 265 188 295" stroke="#00D2D4" strokeOpacity="0.32" fill="none" />
          <path d="M344 230 Q375 265 392 295" stroke="#67C84A" strokeOpacity="0.32" fill="none" />

          {/* Animated Outward Dashed Conduits */}
          <path d="M236 160 Q205 125 188 95" className="tv-dash" stroke="#67C84A" fill="none" />
          <path d="M344 160 Q375 125 392 95" className="tv-dash" stroke="#00D2D4" fill="none" />
          <path d="M236 230 Q205 265 188 295" className="tv-dash" stroke="#00D2D4" fill="none" />
          <path d="M344 230 Q375 265 392 295" className="tv-dash" stroke="#67C84A" fill="none" />
        </g>

        {/* Conduit Terminal Junction Nodes */}
        <circle cx="188" cy="95" r="4" fill="#67C84A" filter="url(#tv-glow)" />
        <circle cx="392" cy="95" r="4" fill="#00D2D4" filter="url(#tv-glow)" />
        <circle cx="188" cy="295" r="4" fill="#00D2D4" filter="url(#tv-glow)" />
        <circle cx="392" cy="295" r="4" fill="#67C84A" filter="url(#tv-glow)" />

        {/* ==================== 4 PERIPHERAL PILLAR CARDS ==================== */}

        {/* 1. Top-Left Card: Research & Insights */}
        <g className="tv-float-top tv-card-hover" filter="url(#tv-soft-shadow)">
          <rect
            x="52"
            y="48"
            width="136"
            height="94"
            rx="12"
            fill="url(#tv-card-bg)"
            stroke="#67C84A"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect
            x="64"
            y="60"
            width="26"
            height="26"
            rx="7"
            fill="rgba(103, 200, 74, 0.12)"
            stroke="#67C84A"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          {/* Mini Document Icon */}
          <path d="M72 68H82M72 72H80M72 76H77" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" />
          <text x="98" y="77" fill="#67C84A" fontSize="8.5" fontWeight="700" letterSpacing="1">
            RESEARCH
          </text>
          <text x="64" y="104" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Industry insights
          </text>
          <text x="64" y="122" fill="#94A3B8" fontSize="9" fontWeight="500">
            Data-backed reports
          </text>
          <circle cx="174" cy="62" r="2.5" fill="#67C84A" opacity="0.8" />
        </g>

        {/* 2. Top-Right Card: Executive Voice */}
        <g className="tv-float-top tv-card-hover" filter="url(#tv-soft-shadow)">
          <rect
            x="392"
            y="48"
            width="136"
            height="94"
            rx="12"
            fill="url(#tv-card-bg)"
            stroke="#00D2D4"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect
            x="404"
            y="60"
            width="26"
            height="26"
            rx="7"
            fill="rgba(0, 210, 212, 0.12)"
            stroke="#00D2D4"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          {/* Mini Star / Badge Icon */}
          <path d="M417 66L419 71L424 71L420 74L422 79L417 76L412 79L414 74L410 71L415 71Z" stroke="#00D2D4" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
          <text x="438" y="77" fill="#00D2D4" fontSize="8.5" fontWeight="700" letterSpacing="1">
            EXECUTIVE
          </text>
          <text x="404" y="104" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            C-suite voice
          </text>
          <text x="404" y="122" fill="#94A3B8" fontSize="9" fontWeight="500">
            Keynote commentary
          </text>
          <circle cx="514" cy="62" r="2.5" fill="#00D2D4" opacity="0.8" />
        </g>

        {/* 3. Bottom-Left Card: Audience Engagement */}
        <g className="tv-float-bottom tv-card-hover" filter="url(#tv-soft-shadow)">
          <rect
            x="52"
            y="248"
            width="136"
            height="94"
            rx="12"
            fill="url(#tv-card-bg)"
            stroke="#00D2D4"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect
            x="64"
            y="260"
            width="26"
            height="26"
            rx="7"
            fill="rgba(0, 210, 212, 0.12)"
            stroke="#00D2D4"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          {/* Mini Community / Users Icon */}
          <circle cx="77" cy="270" r="3.5" stroke="#00D2D4" strokeWidth="1.3" />
          <path d="M71 278C71 275 74 274 77 274C80 274 83 275 83 278" stroke="#00D2D4" strokeWidth="1.3" strokeLinecap="round" />
          <text x="98" y="277" fill="#00D2D4" fontSize="8.5" fontWeight="700" letterSpacing="1">
            ENGAGEMENT
          </text>
          <text x="64" y="304" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Audience trust
          </text>
          <text x="64" y="322" fill="#94A3B8" fontSize="9" fontWeight="500">
            Peer community reach
          </text>
          <circle cx="174" cy="262" r="2.5" fill="#00D2D4" opacity="0.8" />
        </g>

        {/* 4. Bottom-Right Card: Market Authority */}
        <g className="tv-float-bottom tv-card-hover" filter="url(#tv-soft-shadow)">
          <rect
            x="392"
            y="248"
            width="136"
            height="94"
            rx="12"
            fill="url(#tv-card-bg)"
            stroke="#67C84A"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <rect
            x="404"
            y="260"
            width="26"
            height="26"
            rx="7"
            fill="rgba(103, 200, 74, 0.12)"
            stroke="#67C84A"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          {/* Mini Growth Trend Icon */}
          <path d="M412 277L416 272L420 274L424 268" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="438" y="277" fill="#67C84A" fontSize="8.5" fontWeight="700" letterSpacing="1">
            AUTHORITY
          </text>
          <text x="404" y="304" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
            Market influence
          </text>
          <text x="404" y="322" fill="#94A3B8" fontSize="9" fontWeight="500">
            Citation & search growth
          </text>
          <circle cx="514" cy="262" r="2.5" fill="#67C84A" opacity="0.8" />
        </g>

        {/* ==================== CENTRAL AUTHORITY CORE HUB ==================== */}
        <g className="tv-core-pulse">
          {/* Outer Luminous Rings */}
          <circle cx="290" cy="195" r="76" fill="#67C84A" opacity="0.08" filter="url(#tv-glow)" />
          <circle cx="290" cy="195" r="68" stroke="#67C84A" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 7" />
          <circle cx="290" cy="195" r="60" fill="url(#tv-core)" stroke="url(#tv-grad-green)" strokeWidth="1.6" filter="url(#tv-soft-shadow)" />
          <circle cx="290" cy="195" r="54" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />

          {/* Stylized Idea Beacon Symbol */}
          <g transform="translate(276, 153)">
            <path
              d="M14 2C7 2 2 7 2 13C2 17 5 20 8 22V25H20V22C23 20 26 17 26 13C26 7 21 2 14 2Z"
              stroke="#67C84A"
              strokeWidth="1.6"
              fill="rgba(103, 200, 74, 0.12)"
              strokeLinejoin="round"
            />
            <path d="M10 28H18M12 31H16" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="14" cy="13" r="3" fill="#00D2D4" />
          </g>

          {/* Core Hub Labels: Perfectly centered & safely padded inside r=60 core */}
          <text
            x="290"
            y="196"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="800"
            letterSpacing="1.2"
          >
            Authority hub
          </text>
          <text
            x="290"
            y="210"
            textAnchor="middle"
            fill="#67C84A"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="1.2"
          >
            Ideas to influence
          </text>
          <rect
            x="245"
            y="218"
            width="90"
            height="18"
            rx="9"
            fill="rgba(0, 210, 212, 0.14)"
            stroke="#00D2D4"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
          <text
            x="290"
            y="230.5"
            textAnchor="middle"
            fill="#00D2D4"
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="0.4"
          >
            98.4% verified
          </text>
        </g>

        {/* ==================== BOTTOM STATUS SIGNATURE DOCK ==================== */}
        <g>
          {/* Dock Capsule: Centered, clean, spacious */}
          <rect
            x="146"
            y="356"
            width="288"
            height="28"
            rx="14"
            fill="#07192C"
            stroke="rgba(103, 200, 74, 0.35)"
            strokeWidth="1.2"
          />
          {/* Left Live Pulse Indicator */}
          <circle cx="166" cy="370" r="3.5" fill="#67C84A" filter="url(#tv-glow)" />
          {/* Signature Text: strictly NO spaces around slashes */}
          <text
            x="290"
            y="374"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1.5"
          >
            Knowledge/perspective/trust
          </text>
          {/* Right Telemetry Beacon */}
          <circle cx="414" cy="370" r="3.5" fill="#00D2D4" filter="url(#tv-glow)" />
        </g>

        {/* Precision Corner Calibration Brackets */}
        <g stroke="#67C84A" strokeWidth="1" opacity="0.35">
          <path d="M24 44V24H44" />
          <path d="M536 24H556V44" />
          <path d="M24 356V376H44" />
          <path d="M536 376H556V356" />
        </g>
      </svg>
    </div>
  );
};
