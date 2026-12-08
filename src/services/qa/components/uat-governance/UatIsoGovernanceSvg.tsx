import React from 'react';
import { getAssetUrl } from '../../../urlHelper';

interface UatIsoGovernanceSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

export const UatIsoGovernanceSvg: React.FC<UatIsoGovernanceSvgProps> = ({
  className = '',
  style
}) => {
  // Exact 160x160 square HexaLearn spiral favicon asset (optical center 79,79 -> crisp & dead-center)
  const faviconSrc = getAssetUrl('/hexalearn-spiral-emblem.png');

  return (
    <div
      className={`uat-iso-governance-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '580px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        overflow: 'visible',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="QA Governance & Compliance Lifecycle Orbit featuring HexaLearn shield emblem over a glowing pedestal connected to QA Governance & Compliance, End-to-End Traceability, Quality Assured, Release Visibility, and Smarter Reporting"
      role="img"
    >
      <style>{`
        .uat-iso-governance-svg-wrap {
          margin: 0 auto;
        }
        @media (min-width: 992px) {
          .uat-iso-governance-svg-wrap {
            margin: 0 0 0 auto;
          }
        }

        @keyframes uatShieldLevitate {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes uatNodeFloatA {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes uatNodeFloatB {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(4px);
          }
        }

        @keyframes uatThinOrbitStream {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -420;
          }
        }

        @keyframes uatAuraBreath {
          0%, 100% {
            opacity: 0.65;
          }
          50% {
            opacity: 0.95;
          }
        }

        .uat-shield-float {
          animation: uatShieldLevitate 5.5s ease-in-out infinite;
          will-change: transform;
        }

        .uat-card-float-a {
          animation: uatNodeFloatA 5.2s ease-in-out infinite;
          will-change: transform;
        }

        .uat-card-float-b {
          animation: uatNodeFloatB 5.8s ease-in-out infinite;
          will-change: transform;
        }

        .uat-thin-stream {
          animation: uatThinOrbitStream 8s linear infinite;
        }

        .uat-aura-pulse {
          animation: uatAuraBreath 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .uat-shield-float,
          .uat-card-float-a,
          .uat-card-float-b,
          .uat-thin-stream,
          .uat-aura-pulse {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="56 4 568 452"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible',
          userSelect: 'none'
        }}
        shapeRendering="geometricPrecision"
        textRendering="geometricPrecision"
      >
        <defs>
          {/* Ambient Glows */}
          <radialGradient id="uatCenterAura" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="uatPedestalFloorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#67C84A" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="uatFaviconHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#67C84A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#06193b" stopOpacity="0" />
          </radialGradient>

          {/* Thin Orbit Gradients */}
          <linearGradient id="uatThinOrbitGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="40%" stopColor="#00d2d4" />
            <stop offset="72%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="uatThinPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#86efac" />
          </linearGradient>

          {/* Pedestal Gradients */}
          <linearGradient id="uatPedestalBaseRim" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="38%" stopColor="#00d2d4" />
            <stop offset="72%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>

          <linearGradient id="uatPedestalBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#061938" />
            <stop offset="35%" stopColor="#173e78" />
            <stop offset="68%" stopColor="#0c364c" />
            <stop offset="100%" stopColor="#041524" />
          </linearGradient>

          <linearGradient id="uatPedestalTopPlate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>

          <linearGradient id="uatPedestalTopSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="50%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#86efac" />
          </linearGradient>

          {/* Shield Gradients */}
          <linearGradient id="uatShieldOuterRim" x1="12%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#0095ff" />
            <stop offset="35%" stopColor="#00d2d4" />
            <stop offset="70%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="uatShieldLeftBevel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>

          <linearGradient id="uatShieldRightBevel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          <linearGradient id="uatShieldInnerBody" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#0c2e6b" />
            <stop offset="50%" stopColor="#06193b" />
            <stop offset="100%" stopColor="#04222b" />
          </linearGradient>

          {/* Card Border Gradients */}
          <linearGradient id="uatCardStrokeBlueGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="50%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="uatCardStrokeGreenBlue" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="50%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          {/* Crisp Glow & Shadow Filters */}
          <filter id="uatSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="uatCrispCardShadow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000a1f" floodOpacity="0.55" />
          </filter>

          <filter id="uatOrbGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="uatOrbCyan" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </radialGradient>

          <radialGradient id="uatOrbGreen" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#16a34a" />
          </radialGradient>

          {/* Smooth Continuous Elliptical Track (cx=340, cy=196, rx=226, ry=134) */}
          <path
            id="uatFullEllipseTrack"
            d="M 114 196 A 226 134 0 1 1 566 196 A 226 134 0 1 1 114 196"
          />
        </defs>

        {/* ============================================================ */}
        {/* LAYER 1: AMBIENT RADIAL AURAS                                */}
        {/* ============================================================ */}
        <ellipse
          cx="340"
          cy="210"
          rx="265"
          ry="178"
          fill="url(#uatCenterAura)"
          className="uat-aura-pulse"
        />
        <ellipse
          cx="340"
          cy="402"
          rx="224"
          ry="40"
          fill="url(#uatPedestalFloorGlow)"
        />

        {/* ============================================================ */}
        {/* LAYER 2: 3D LAYERED CYBER PEDESTAL                           */}
        {/* ============================================================ */}
        <g transform="translate(340, 382)">
          {/* Outer Bottom Glowing Neon Ring */}
          <ellipse
            cx="0"
            cy="21"
            rx="168"
            ry="26"
            fill="#04122b"
            stroke="url(#uatPedestalBaseRim)"
            strokeWidth="2.8"
            filter="url(#uatSoftGlow)"
          />
          <ellipse
            cx="0"
            cy="18"
            rx="164"
            ry="24"
            fill="url(#uatPedestalBody)"
            stroke="rgba(125, 211, 252, 0.35)"
            strokeWidth="1"
          />

          {/* Middle Stepped Ring */}
          <path
            d="M -136 5 L -136 15 A 136 20 0 0 0 136 15 L 136 5 Z"
            fill="url(#uatPedestalBody)"
          />
          <ellipse
            cx="0"
            cy="13"
            rx="136"
            ry="20"
            fill="none"
            stroke="url(#uatPedestalBaseRim)"
            strokeWidth="2.4"
            filter="url(#uatSoftGlow)"
          />
          <ellipse
            cx="0"
            cy="5"
            rx="134"
            ry="19"
            fill="#0b2247"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.2"
          />

          {/* Top White / Brushed Metallic Platform Cylinder */}
          <path
            d="M -102 -17 L -102 0 A 102 16 0 0 0 102 0 L 102 -17 Z"
            fill="url(#uatPedestalTopSide)"
          />
          <ellipse
            cx="0"
            cy="-17"
            rx="102"
            ry="16"
            fill="url(#uatPedestalTopPlate)"
            stroke="#ffffff"
            strokeWidth="1.2"
          />
          <ellipse
            cx="0"
            cy="-17"
            rx="52"
            ry="8"
            fill="url(#uatPedestalBaseRim)"
            opacity="0.24"
          />
        </g>

        {/* ============================================================ */}
        {/* LAYER 3: SLEEK THIN UPPER ORBIT ELLIPSE (BEHIND SHIELD)      */}
        {/* ============================================================ */}
        {/* Thin static base oval back half */}
        <path
          d="M 134.9 253.7 A 226 134 0 1 1 545.1 253.7"
          stroke="url(#uatThinOrbitGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Animated traveling dash stream along upper oval */}
        <path
          d="M 134.9 253.7 A 226 134 0 1 1 545.1 253.7"
          stroke="url(#uatThinPulseGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="34 176"
          className="uat-thin-stream"
          filter="url(#uatSoftGlow)"
          opacity="0.95"
        />

        {/* ============================================================ */}
        {/* LAYER 4: CENTRAL 3D SHIELD + CENTERED CLEAR HEXALEARN FAVICON*/}
        {/* ============================================================ */}
        <g transform="translate(340, 354) scale(0.84) translate(-340, -354)">
        <g className="uat-shield-float">
          {/* Outer Subtle Glow */}
          <path
            d="M 340 106 C 390 129 434 133 450 133 C 452 225 437 305 340 360 C 243 305 228 225 230 133 C 246 133 290 129 340 106 Z"
            fill="none"
            stroke="url(#uatShieldOuterRim)"
            strokeWidth="6"
            opacity="0.22"
            filter="url(#uatSoftGlow)"
          />

          {/* Shield 3D Metallic Bevel Outer Shell (Left Blue / Right Green) */}
          <path
            d="M 340 106 C 390 129 434 133 450 133 C 452 225 437 305 340 360 L 340 106 Z"
            fill="url(#uatShieldRightBevel)"
          />
          <path
            d="M 340 106 C 290 129 246 133 230 133 C 228 225 243 305 340 360 L 340 106 Z"
            fill="url(#uatShieldLeftBevel)"
          />
          <path
            d="M 340 106 C 390 129 434 133 450 133 C 452 225 437 305 340 360 C 243 305 228 225 230 133 C 246 133 290 129 340 106 Z"
            stroke="url(#uatShieldOuterRim)"
            strokeWidth="2.4"
          />

          {/* Shield Inner Dark Navy Faceted Face */}
          <path
            d="M 340 121 C 383 140 420 144 434 144 C 435 222 422 290 340 341 C 258 290 245 222 246 144 C 260 144 297 140 340 121 Z"
            fill="url(#uatShieldInnerBody)"
            stroke="rgba(186, 230, 253, 0.34)"
            strokeWidth="1.3"
          />

          {/* Right Inner Depth Facet */}
          <path
            d="M 340 121 C 383 140 420 144 434 144 C 435 222 422 290 340 341 L 340 121 Z"
            fill="rgba(16, 185, 129, 0.07)"
          />

          {/* Top Specular Highlight */}
          <path
            d="M 255 156 C 274 146 307 140 340 127 C 373 140 406 146 425 156"
            stroke="rgba(255, 255, 255, 0.24)"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />

          {/* DEAD-CENTER CRYSTAL-CLEAR HEXALEARN FAVICON EMBLEM */}
          <g transform="translate(340, 228)">
            <circle cx="0" cy="0" r="56" fill="url(#uatFaviconHalo)" />
            <circle
              cx="0"
              cy="0"
              r="49"
              fill="rgba(255, 255, 255, 0.04)"
              stroke="rgba(125, 211, 252, 0.22)"
              strokeWidth="1"
            />
            <image
              href={faviconSrc}
              x="-44"
              y="-44"
              width="88"
              height="88"
              preserveAspectRatio="xMidYMid meet"
              style={{
                imageRendering: 'auto',
                filter: 'drop-shadow(0 2px 10px rgba(56, 189, 248, 0.25)) brightness(1.06) contrast(1.06)'
              }}
            />
          </g>
        </g>
        </g>

        {/* ============================================================ */}
        {/* LAYER 5: SLEEK THIN FRONT ORBIT ARC & GLOWING TRAVELING ORBS */}
        {/* ============================================================ */}
        {/* Front thin elliptical curve crossing cleanly over lower shield */}
        <path
          d="M 134.9 253.7 A 226 134 0 0 0 545.1 253.7"
          stroke="url(#uatThinOrbitGrad)"
          strokeWidth="1.9"
          strokeLinecap="round"
          opacity="0.88"
        />
        {/* Animated traveling dash stream along front oval */}
        <path
          d="M 134.9 253.7 A 226 134 0 0 0 545.1 253.7"
          stroke="url(#uatThinPulseGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="34 176"
          className="uat-thin-stream"
          filter="url(#uatSoftGlow)"
        />

        {/* Crisp Orbit Micro-Nodes */}
        <circle cx="236" cy="79" r="4.5" fill="url(#uatOrbCyan)" filter="url(#uatOrbGlow)" />
        <circle cx="444" cy="79" r="4.5" fill="url(#uatOrbGreen)" filter="url(#uatOrbGlow)" />
        <circle cx="232" cy="310" r="5" fill="url(#uatOrbCyan)" filter="url(#uatOrbGlow)" />
        <circle cx="448" cy="310" r="5" fill="url(#uatOrbGreen)" filter="url(#uatOrbGlow)" />

        {/* Live Animated Energy Orbs Orbiting the Thin Ellipse */}
        <circle r="3.8" fill="#ffffff" filter="url(#uatOrbGlow)">
          <animateMotion dur="9s" repeatCount="indefinite">
            <mpath href="#uatFullEllipseTrack" />
          </animateMotion>
        </circle>
        <circle r="3.4" fill="#67C84A" filter="url(#uatOrbGlow)">
          <animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite">
            <mpath href="#uatFullEllipseTrack" />
          </animateMotion>
        </circle>

        {/* ============================================================ */}
        {/* LAYER 6: FIVE DARK GLASS GOVERNANCE PILLAR CARDS             */}
        {/* ============================================================ */}

        {/* 1. TOP CENTER: QA Governance & Compliance */}
        <g transform="translate(260, 18)">
          <g className="uat-card-float-a" filter="url(#uatCrispCardShadow)">
            <rect
              x="0"
              y="0"
              width="160"
              height="82"
              rx="14"
              fill="#04132a"
              stroke="url(#uatCardStrokeBlueGreen)"
              strokeWidth="1.5"
            />
            <circle cx="80" cy="24" r="14.5" fill="#06223d" stroke="#00d2d4" strokeWidth="2" />
            <g transform="translate(71, 15.5)" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="9,1 1,5.5 17,5.5" fill="rgba(255,255,255,0.18)" />
              <line x1="4" y1="6.5" x2="4" y2="13" />
              <line x1="7.5" y1="6.5" x2="7.5" y2="13" />
              <line x1="10.5" y1="6.5" x2="10.5" y2="13" />
              <line x1="14" y1="6.5" x2="14" y2="13" />
              <line x1="2" y1="14.5" x2="16" y2="14.5" />
            </g>
            <text
              x="80"
              y="54"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              QA Governance &amp;
            </text>
            <text
              x="80"
              y="69"
              fill="#2dd4bf"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Compliance
            </text>
          </g>
        </g>

        {/* 2. TOP LEFT: Smarter Reporting */}
        <g transform="translate(64, 92)">
          <g className="uat-card-float-b" filter="url(#uatCrispCardShadow)">
            <rect
              x="0"
              y="0"
              width="132"
              height="84"
              rx="14"
              fill="#04132a"
              stroke="#0ea5e9"
              strokeOpacity="0.72"
              strokeWidth="1.5"
            />
            <circle cx="66" cy="24" r="14.5" fill="#072242" stroke="#38bdf8" strokeWidth="2" />
            <rect x="58" y="25" width="3.2" height="6" rx="1" fill="#ffffff" />
            <rect x="64.2" y="21.5" width="3.2" height="9.5" rx="1" fill="#ffffff" />
            <rect x="70.4" y="17.5" width="3.2" height="13.5" rx="1" fill="#38bdf8" />
            <text
              x="66"
              y="55"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Smarter
            </text>
            <text
              x="66"
              y="70"
              fill="#38bdf8"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Reporting
            </text>
          </g>
        </g>

        {/* 3. BOTTOM LEFT: Release Visibility */}
        <g transform="translate(68, 224)">
          <g className="uat-card-float-a" filter="url(#uatCrispCardShadow)">
            <rect
              x="0"
              y="0"
              width="132"
              height="84"
              rx="14"
              fill="#04132a"
              stroke="#00d2d4"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <circle cx="66" cy="24" r="14.5" fill="#062638" stroke="#00d2d4" strokeWidth="2" />
            <path
              d="M 55.5 24 C 58.5 19 62 17 66 17 C 70 17 73.5 19 76.5 24 C 73.5 29 70 31 66 31 C 62 31 58.5 29 55.5 24 Z"
              stroke="#ffffff"
              strokeWidth="1.7"
              fill="none"
            />
            <circle cx="66" cy="24" r="3" fill="#ffffff" />
            <text
              x="66"
              y="55"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Release
            </text>
            <text
              x="66"
              y="70"
              fill="#22d3ee"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Visibility
            </text>
          </g>
        </g>

        {/* 4. TOP RIGHT: End-to-End Traceability */}
        <g transform="translate(480, 92)">
          <g className="uat-card-float-b" filter="url(#uatCrispCardShadow)">
            <rect
              x="0"
              y="0"
              width="136"
              height="84"
              rx="14"
              fill="#04132a"
              stroke="#10b981"
              strokeOpacity="0.72"
              strokeWidth="1.5"
            />
            <circle cx="68" cy="24" r="14.5" fill="#062822" stroke="#10b981" strokeWidth="2" />
            <path
              d="M 68 15 L 75 18.2 L 75 23.8 C 75 28.4 68 31.8 68 31.8 C 68 31.8 61 28.4 61 23.8 L 61 18.2 Z"
              stroke="#ffffff"
              strokeWidth="1.6"
              fill="rgba(16, 185, 129, 0.16)"
            />
            <path
              d="M 64.5 23.8 L 67 26.2 L 71.8 21"
              stroke="#ffffff"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="68"
              y="55"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              End-to-End
            </text>
            <text
              x="68"
              y="70"
              fill="#34d399"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Traceability
            </text>
          </g>
        </g>

        {/* 5. BOTTOM RIGHT: Quality Assured */}
        <g transform="translate(480, 224)">
          <g className="uat-card-float-a" filter="url(#uatCrispCardShadow)">
            <rect
              x="0"
              y="0"
              width="132"
              height="84"
              rx="14"
              fill="#04132a"
              stroke="#10b981"
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <circle cx="66" cy="24" r="14.5" fill="#062822" stroke="#10b981" strokeWidth="2.2" />
            <path
              d="M 60.5 24 L 64.5 28 L 72 20"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="66"
              y="55"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Quality
            </text>
            <text
              x="66"
              y="70"
              fill="#10b981"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            >
              Assured
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default UatIsoGovernanceSvg;
