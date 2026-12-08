import React from 'react';

export const CroHeroGraphic: React.FC = () => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className="cro-visual"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        aspectRatio: '16 / 11',
        margin: '0 auto'
      }}
    >
      <style>{`
        .cro-visual svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .cro-flow {
          stroke-dasharray: 6 8;
          animation: croFlow 2.8s linear infinite;
        }

        .cro-flow-fast {
          stroke-dasharray: 5 7;
          animation: croFlow 1.8s linear infinite;
        }

        .cro-flow-reverse {
          stroke-dasharray: 6 8;
          animation: croFlowReverse 3.2s linear infinite;
        }

        .cro-pulse {
          animation: croPulse 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .cro-pulse-delay {
          animation-delay: 0.8s;
        }

        .cro-pulse-delay-2 {
          animation-delay: 1.6s;
        }

        .cro-particle {
          animation: croParticle 4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .cro-particle-2 {
          animation-delay: 1.4s;
        }

        .cro-particle-3 {
          animation-delay: 2.5s;
        }

        .cro-draw {
          stroke-dasharray: 500;
          stroke-dashoffset: 500;
          animation: croDraw 2.6s ease forwards;
        }

        .cro-draw-delay {
          animation-delay: 0.5s;
        }

        .cro-glow {
          animation: croGlow 3s ease-in-out infinite;
        }

        .cro-bar {
          transform-box: fill-box;
          transform-origin: bottom;
          animation: croBarGrow 1.8s cubic-bezier(.2,.8,.2,1) both;
        }

        .cro-bar-2 {
          animation-delay: 0.2s;
        }

        .cro-bar-3 {
          animation-delay: 0.4s;
        }

        .cro-bar-4 {
          animation-delay: 0.6s;
        }

        .cro-orbit {
          transform-box: fill-box;
          transform-origin: center;
          animation: croOrbit 16s linear infinite;
        }

        .cro-interactive-card {
          transition: filter 0.25s ease, stroke 0.25s ease;
        }

        .cro-interactive-card:hover {
          filter: brightness(1.18);
        }

        @keyframes croFlow {
          to { stroke-dashoffset: -56; }
        }

        @keyframes croFlowReverse {
          to { stroke-dashoffset: 56; }
        }

        @keyframes croPulse {
          0%, 100% { opacity: .45; transform: scale(.92); }
          50% { opacity: 1; transform: scale(1.12); }
        }

        @keyframes croParticle {
          0% { transform: translateY(6px); opacity: 0; }
          25% { opacity: 1; }
          75% { opacity: 1; }
          100% { transform: translateY(-10px); opacity: 0; }
        }

        @keyframes croDraw {
          to { stroke-dashoffset: 0; }
        }

        @keyframes croGlow {
          0%, 100% { opacity: .4; }
          50% { opacity: 0.95; }
        }

        @keyframes croBarGrow {
          from { transform: scaleY(.08); opacity: .3; }
          to { transform: scaleY(1); opacity: 1; }
        }

        @keyframes croOrbit {
          to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .cro-visual *,
          .cro-visual *::before {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 580 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Conversion rate optimization journey showing visitor analysis, HexaLearn funnel engine, A/B testing winner, and conversion uplift"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="cro-line-green" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <linearGradient id="cro-line-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <linearGradient id="cro-funnel-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67C84A" stopOpacity=".16" />
            <stop offset="100%" stopColor="#00D2D4" stopOpacity=".04" />
          </linearGradient>

          <linearGradient id="cro-card-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0A2242" stopOpacity=".92" />
            <stop offset="100%" stopColor="#041428" stopOpacity=".96" />
          </linearGradient>

          <linearGradient id="cro-winner-card" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#082A3A" stopOpacity=".95" />
            <stop offset="100%" stopColor="#041C24" stopOpacity=".98" />
          </linearGradient>

          <linearGradient id="cro-dock-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#071E3A" stopOpacity=".92" />
            <stop offset="50%" stopColor="#0A274E" stopOpacity=".88" />
            <stop offset="100%" stopColor="#051930" stopOpacity=".94" />
          </linearGradient>

          <radialGradient id="cro-center-glow">
            <stop offset="0%" stopColor="#67C84A" stopOpacity=".22" />
            <stop offset="100%" stopColor="#67C84A" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cro-core-aura">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity=".3" />
            <stop offset="60%" stopColor="#67C84A" stopOpacity=".15" />
            <stop offset="100%" stopColor="#67C84A" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cro-winner-glow">
            <stop offset="0%" stopColor="#67C84A" stopOpacity=".28" />
            <stop offset="100%" stopColor="#67C84A" stopOpacity="0" />
          </radialGradient>

          {/* Filters */}
          <filter id="cro-soft-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="cro-drop-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000c22" floodOpacity="0.65" />
          </filter>

          <filter id="cro-winner-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#67C84A" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Ambient atmospheric backdrop */}
        <circle cx="290" cy="190" r="175" fill="url(#cro-center-glow)" />
        <circle
          cx="290"
          cy="190"
          r="155"
          stroke="#67C84A"
          strokeOpacity=".08"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <circle
          cx="290"
          cy="190"
          r="195"
          stroke="#38BDF8"
          strokeOpacity=".06"
          strokeWidth="1"
          strokeDasharray="2 12"
        />

        {/* Top Header Pill Badge */}
        <g transform="translate(185 10)">
          <rect
            width="250"
            height="28"
            rx="14"
            fill="#061C36"
            stroke="#67C84A"
            strokeOpacity=".45"
            strokeWidth="1.2"
          />
          <circle cx="16" cy="14" r="3.5" fill="#67C84A" className="cro-pulse" />
          <text
            x="30"
            y="17.5"
            fill="#9BE57F"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            A/B TESTING & CONVERSION ENGINE
          </text>
        </g>

        {/* ======================================================== */}
        {/* 1. LEFT: INCOMING VISITOR TRAFFIC COHORTS                */}
        {/* ======================================================== */}
        <g transform="translate(18, 55)" className="cro-interactive-card" filter="url(#cro-drop-shadow)">
          <rect
            width="125"
            height="56"
            rx="10"
            fill="url(#cro-card-dark)"
            stroke="#38BDF8"
            strokeOpacity=".4"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="18" r="8" fill="rgba(56, 189, 248, 0.15)" stroke="#38BDF8" strokeWidth="1.2" />
          {/* User Icon */}
          <circle cx="18" cy="15.5" r="3" fill="#38BDF8" />
          <path d="M12.5 22.5 C12.5 19.5 23.5 19.5 23.5 22.5" stroke="#38BDF8" strokeWidth="1.2" strokeLinecap="round" />

          <text
            x="33"
            y="17"
            fill="#38BDF8"
            fontSize="8"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            AUDIENCE FLOW
          </text>
          <text
            x="33"
            y="28"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            100k Visitors
          </text>

          {/* Subtags */}
          <text
            x="14"
            y="45"
            fill="#94A3B8"
            fontSize="7.5"
            letterSpacing="0.3"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
          >
            Organic • Paid • Direct
          </text>
        </g>

        {/* Visitor Conduit Streams flowing toward Funnel */}
        <g>
          {/* Path 1 */}
          <path
            d="M20 135 H85 Q110 135 125 148 L145 160"
            stroke="#38BDF8"
            strokeOpacity=".55"
            strokeWidth="1.6"
            className="cro-flow"
          />
          {/* Path 2 */}
          <path
            d="M20 185 H145"
            stroke="#38BDF8"
            strokeOpacity=".65"
            strokeWidth="1.8"
            className="cro-flow"
          />
          {/* Path 3 */}
          <path
            d="M20 235 H85 Q110 235 125 220 L145 208"
            stroke="#00D2D4"
            strokeOpacity=".55"
            strokeWidth="1.6"
            className="cro-flow"
          />

          {[135, 185, 235].map((y, i) => (
            <circle
              key={y}
              cx="20"
              cy={y}
              r="3.5"
              fill={i === 1 ? '#67C84A' : '#38BDF8'}
              className={`cro-pulse ${i === 1 ? 'cro-pulse-delay' : ''}`}
            />
          ))}
        </g>

        {/* ======================================================== */}
        {/* 2. CENTER-LEFT: HEXALEARN FUNNEL & CRO OPTIMIZATION CORE */}
        {/* ======================================================== */}
        <g>
          {/* Funnel Body Outline & Fill */}
          <path
            d="M145 125 L258 152 L258 228 L145 255 Z"
            fill="url(#cro-funnel-fill)"
            stroke="#67C84A"
            strokeOpacity=".35"
            strokeWidth="1.2"
          />

          {/* Funnel Boundary Guides */}
          <path
            d="M145 125 L258 152"
            stroke="#67C84A"
            strokeWidth="2"
            strokeOpacity=".8"
            className="cro-draw"
          />
          <path
            d="M145 255 L258 228"
            stroke="#67C84A"
            strokeWidth="2"
            strokeOpacity=".8"
            className="cro-draw"
          />

          {/* Entrance & Exit Dashed Ring Dividers */}
          <path
            d="M145 125 L145 255"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeOpacity=".55"
            strokeDasharray="4 6"
            className="cro-flow"
          />
          <path
            d="M258 152 V228"
            stroke="#67C84A"
            strokeWidth="2"
            strokeOpacity=".75"
            strokeDasharray="4 6"
            className="cro-flow"
          />

          {/* Internal Funnel Data Acceleration Streams */}
          <path
            d="M155 146 L248 168"
            stroke="#67C84A"
            strokeWidth="1.5"
            strokeOpacity=".85"
            className="cro-flow-fast"
          />
          <path
            d="M155 234 L248 212"
            stroke="#00D2D4"
            strokeWidth="1.5"
            strokeOpacity=".85"
            className="cro-flow-fast"
          />
          <path
            d="M155 190 H248"
            stroke="#38BDF8"
            strokeWidth="1.2"
            strokeOpacity=".6"
            className="cro-flow"
          />

          {/* Central HexaLearn Engine Core in Funnel */}
          <circle cx="202" cy="182" r="36" fill="url(#cro-core-aura)" />
          <circle
            cx="202"
            cy="182"
            r="30"
            stroke="#67C84A"
            strokeOpacity=".45"
            strokeWidth="1.2"
            strokeDasharray="3 5"
            className="cro-orbit"
          />
          <circle
            cx="202"
            cy="182"
            r="24"
            fill="#061B34"
            stroke="#67C84A"
            strokeWidth="1.8"
          />

          {/* Official 3D HexaLearn Favicon Emblem */}
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="184"
            y="164"
            width="36"
            height="36"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: 'drop-shadow(0 0 10px rgba(103, 200, 74, 0.7))' }}
          />

          {/* Core Engine Brand Label - Cleanly Positioned Inside Funnel */}
          <g transform="translate(202, 224)">
            <rect x="-42" y="-7" width="84" height="15" rx="7.5" fill="#04152A" stroke="#67C84A" strokeOpacity=".4" strokeWidth="1" />
            <text
              x="0"
              y="3.5"
              fill="#9BE57F"
              fontSize="7.5"
              fontWeight="800"
              textAnchor="middle"
              letterSpacing="0.8"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              HexaLearn CRO
            </text>
          </g>
        </g>

        {/* Conduit connecting Funnel exit to Experiment Split Hub */}
        <path
          d="M258 190 H304"
          stroke="url(#cro-line-green)"
          strokeWidth="2.4"
          className="cro-flow-fast"
        />

        {/* ======================================================== */}
        {/* 3. CENTER: EXPERIMENT BRANCHING & 50/50 SPLIT            */}
        {/* ======================================================== */}
        <g>
          {/* Split Hub Node */}
          <circle cx="304" cy="190" r="8" fill="#061C36" stroke="#67C84A" strokeWidth="2" />
          <circle cx="304" cy="190" r="3.5" fill="#67C84A" className="cro-pulse" />

          {/* 50/50 Split Pill Badge - Cleanly Positioned Between Funnel and Hub */}
          <g transform="translate(262, 164)">
            <rect width="44" height="16" rx="8" fill="#04162C" stroke="#38BDF8" strokeOpacity=".35" strokeWidth="1" />
            <text
              x="22"
              y="11"
              fill="#38BDF8"
              fontSize="7"
              fontWeight="800"
              textAnchor="middle"
              letterSpacing="0.5"
            >
              50/50
            </text>
          </g>

          {/* Branch to Variant A (Top) */}
          <path
            d="M304 190 C322 190 326 106 356 106"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeOpacity=".8"
            fill="none"
            className="cro-flow"
          />

          {/* Branch to Variant B (Bottom) */}
          <path
            d="M304 190 C322 190 326 239 356 239"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeOpacity=".9"
            fill="none"
            className="cro-flow-fast"
          />
        </g>

        {/* ======================================================== */}
        {/* 4. A/B TESTING CARDS (CONTROL VS WINNER)                 */}
        {/* ======================================================== */}
        {/* VARIANT A: CONTROL */}
        <g transform="translate(352 68)" className="cro-interactive-card" filter="url(#cro-drop-shadow)">
          <rect
            width="132"
            height="76"
            rx="12"
            fill="url(#cro-card-dark)"
            stroke="#38BDF8"
            strokeOpacity=".45"
            strokeWidth="1.2"
          />

          {/* Top row: Variant letter + Badge */}
          <circle cx="20" cy="20" r="11" fill="rgba(56, 189, 248, 0.16)" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="20" y="24" fill="#38BDF8" fontSize="11" fontWeight="800" textAnchor="middle">
            A
          </text>

          <rect x="36" y="11" width="88" height="18" rx="5" fill="#04162C" stroke="#38BDF8" strokeOpacity=".3" strokeWidth="1" />
          <text x="80" y="23" fill="#94A3B8" fontSize="7.5" fontWeight="700" textAnchor="middle" letterSpacing="0.4">
            Control (orig)
          </text>

          {/* Middle Metric */}
          <text
            x="14"
            y="48"
            fill="#E2E8F0"
            fontSize="15"
            fontWeight="800"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            2.4% <tspan fill="#94A3B8" fontSize="9" fontWeight="500">CVR</tspan>
          </text>

          {/* Bottom Tag */}
          <rect x="14" y="55" width="58" height="13" rx="3.5" fill="rgba(148, 163, 184, 0.12)" />
          <text x="43" y="64" fill="#94A3B8" fontSize="7" fontWeight="600" textAnchor="middle">
            Baseline UX
          </text>
        </g>

        {/* Central VS Badge - Perfectly Centered Between Variant A and B */}
        <g transform="translate(417 172)">
          <circle cx="0" cy="0" r="12" fill="#061B35" stroke="#64748B" strokeOpacity=".4" strokeWidth="1.2" />
          <text
            x="0"
            y="3.5"
            fill="#94A3B8"
            fontSize="8.5"
            fontWeight="800"
            textAnchor="middle"
            letterSpacing="0.8"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            VS
          </text>
        </g>

        {/* VARIANT B: HEXALEARN WINNER */}
        <g transform="translate(352 200)" className="cro-interactive-card" filter="url(#cro-winner-shadow)">
          {/* Radiant Aura */}
          <rect
            x="-4"
            y="-4"
            width="140"
            height="86"
            rx="15"
            fill="none"
            stroke="#67C84A"
            strokeOpacity=".2"
            strokeWidth="3"
            className="cro-pulse"
          />

          <rect
            width="132"
            height="78"
            rx="12"
            fill="url(#cro-winner-card)"
            stroke="#67C84A"
            strokeWidth="1.8"
          />

          {/* Top row: Variant letter + Champion Winner Badge */}
          <circle cx="20" cy="20" r="11" fill="rgba(103, 200, 74, 0.22)" stroke="#67C84A" strokeWidth="1.4" />
          <text x="20" y="24" fill="#67C84A" fontSize="11" fontWeight="800" textAnchor="middle">
            B
          </text>

          {/* Winner Pill */}
          <rect x="36" y="11" width="76" height="18" rx="5" fill="#67C84A" />
          <text x="74" y="23" fill="#001830" fontSize="8" fontWeight="800" textAnchor="middle" letterSpacing="0.6">
            ★ Winner
          </text>

          {/* Middle Metric */}
          <text
            x="14"
            y="50"
            fill="#67C84A"
            fontSize="16"
            fontWeight="800"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            5.8% <tspan fill="#A3E635" fontSize="9" fontWeight="600">CVR</tspan>
          </text>

          {/* High-Impact Conversion Lift Pill */}
          <rect x="14" y="57" width="68" height="14" rx="4" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeOpacity=".5" strokeWidth="0.8" />
          <text x="48" y="67" fill="#67C84A" fontSize="8" fontWeight="800" textAnchor="middle" letterSpacing="0.4">
            ↑ +141% lift
          </text>
        </g>

        {/* ======================================================== */}
        {/* 5. FAR RIGHT: CONVERSION HUB & GOAL FULFILLMENT          */}
        {/* ======================================================== */}
        {/* Flow from Variant B Winner into bottom of Conversion Hub */}
        <path
          d="M478 239 H500 Q522 239 522 214 L522 189"
          stroke="#67C84A"
          strokeWidth="2.4"
          strokeOpacity=".9"
          fill="none"
          className="cro-flow-fast"
        />
        <circle cx="522" cy="189" r="3.5" fill="#67C84A" className="cro-pulse" />

        {/* Conversion Nexus Node */}
        <g transform="translate(522 165)" className="cro-interactive-card">
          <circle r="30" fill="url(#cro-winner-glow)" />
          <circle r="24" stroke="#67C84A" strokeOpacity=".35" strokeWidth="1.2" strokeDasharray="3 4" className="cro-orbit" />
          <circle r="18" fill="#062038" stroke="#67C84A" strokeWidth="2" />

          {/* Checkmark icon */}
          <path
            d="M-5 0 L-1 4 L7 -5"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Labels Cleanly Positioned Above the Node */}
          <text
            x="0"
            y="-38"
            fill="#67C84A"
            fontSize="9"
            fontWeight="800"
            textAnchor="middle"
            letterSpacing="1"
            fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
          >
            Convert
          </text>
          <text
            x="0"
            y="-27"
            fill="#D9E7F4"
            fontSize="7.5"
            fontWeight="600"
            textAnchor="middle"
            letterSpacing="0.4"
          >
            High intent
          </text>
        </g>

        {/* ======================================================== */}
        {/* 6. BOTTOM: REAL-TIME CONVERSION VELOCITY CONSOLE DOCK    */}
        {/* ======================================================== */}
        <g transform="translate(18, 302)" filter="url(#cro-drop-shadow)">
          {/* Glassmorphic Dock Container */}
          <rect
            width="544"
            height="86"
            rx="14"
            fill="url(#cro-dock-grad)"
            stroke="#67C84A"
            strokeOpacity=".32"
            strokeWidth="1.2"
          />

          {/* Accent Top Lip */}
          <line x1="20" y1="1" x2="524" y2="1" stroke="url(#cro-line-green)" strokeWidth="1.4" opacity="0.6" />

          {/* Section A: Conversion Velocity Chart (NO OVERLAP) */}
          <g transform="translate(20, 14)">
            <text
              x="0"
              y="8"
              fill="#94A3B8"
              fontSize="8"
              fontWeight="800"
              letterSpacing="1"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              Conversion velocity
            </text>

            {/* Stepped Bars with Plenty of Vertical Headroom */}
            <g transform="translate(0, 62)">
              {/* Bar 1 */}
              <rect x="0" y="-14" width="13" height="14" rx="2.5" fill="#38BDF8" fillOpacity=".35" className="cro-bar" />
              {/* Bar 2 */}
              <rect x="18" y="-22" width="13" height="22" rx="2.5" fill="#38BDF8" fillOpacity=".5" className="cro-bar cro-bar-2" />
              {/* Bar 3 */}
              <rect x="36" y="-31" width="13" height="31" rx="2.5" fill="#00D2D4" fillOpacity=".7" className="cro-bar cro-bar-3" />
              {/* Bar 4: Winner Peak */}
              <rect x="54" y="-40" width="13" height="40" rx="2.5" fill="#67C84A" fillOpacity=".95" className="cro-bar cro-bar-4" />

              {/* Upward Growth Trendline */}
              <path
                d="M6.5 -16 L24.5 -24 L42.5 -33 L60.5 -42"
                stroke="#67C84A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="60.5" cy="-42" r="3" fill="#67C84A" className="cro-pulse" />
            </g>

            {/* Peak Uplift Callout to the Right of Bars */}
            <g transform="translate(78, 26)">
              <text
                x="0"
                y="12"
                fill="#67C84A"
                fontSize="13"
                fontWeight="800"
                fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
              >
                +141%
              </text>
              <text
                x="0"
                y="24"
                fill="#94A3B8"
                fontSize="7.5"
                fontWeight="600"
                fontFamily="var(--font-sans, 'Inter', sans-serif)"
              >
                Peak lift
              </text>
            </g>
          </g>

          {/* Divider Line 1 */}
          <line x1="162" y1="14" x2="162" y2="72" stroke="#64748B" strokeOpacity=".25" strokeWidth="1" strokeDasharray="3 4" />

          {/* Section B: Primary Metric - Average Uplift */}
          <g transform="translate(180, 14)">
            <text
              x="0"
              y="8"
              fill="#94A3B8"
              fontSize="8"
              fontWeight="800"
              letterSpacing="1"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              Average conversion uplift
            </text>
            <text
              x="0"
              y="36"
              fill="#67C84A"
              fontSize="24"
              fontWeight="800"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              +48.6%
            </text>
            <text
              x="0"
              y="52"
              fill="#D9E7F4"
              fontSize="8"
              fontWeight="500"
              fontFamily="var(--font-sans, 'Inter', sans-serif)"
            >
              Measured across tested funnels
            </text>
          </g>

          {/* Divider Line 2 */}
          <line x1="362" y1="14" x2="362" y2="72" stroke="#64748B" strokeOpacity=".25" strokeWidth="1" strokeDasharray="3 4" />

          {/* Section C: Secondary Metric - Statistical Confidence */}
          <g transform="translate(380, 14)">
            <text
              x="0"
              y="8"
              fill="#94A3B8"
              fontSize="8"
              fontWeight="800"
              letterSpacing="1"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              Statistical significance
            </text>
            <text
              x="0"
              y="36"
              fill="#38BDF8"
              fontSize="24"
              fontWeight="800"
              fontFamily="var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
            >
              99.4%
            </text>

            <g transform="translate(0, 44)">
              <circle cx="4" cy="6" r="3" fill="#67C84A" className="cro-pulse" />
              <text
                x="12"
                y="9"
                fill="#67C84A"
                fontSize="8"
                fontWeight="700"
                fontFamily="var(--font-sans, 'Inter', sans-serif)"
              >
                Zero sample pollution
              </text>
            </g>
          </g>
        </g>

        {/* Ambient floating tech sparks */}
        <circle cx="135" cy="85" r="2" fill="#38BDF8" className="cro-particle" />
        <circle cx="280" cy="75" r="2.5" fill="#67C84A" className="cro-particle cro-particle-2" />
        <circle cx="330" cy="165" r="2" fill="#00D2D4" className="cro-particle cro-particle-3" />
        <circle cx="555" cy="85" r="2" fill="#67C84A" className="cro-particle cro-particle-2" />
        <circle cx="505" cy="275" r="2.5" fill="#38BDF8" className="cro-particle" />
      </svg>
    </div>
  );
};
