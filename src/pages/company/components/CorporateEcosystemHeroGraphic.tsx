import React, { useState } from 'react';

interface CorporateEcosystemHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
  onSelectPractice?: (practice: string) => void;
}

/**
 * CorporateEcosystemHeroGraphic
 *
 * Frameless high-fidelity 3D holographic corporate technology ecosystem workstation:
 * - Completely borderless & transparent background to blend seamlessly into the hero.
 * - 3D Tiered Cylindrical Podium / Dais with glowing neon edge rings and ambient floor reflections.
 * - Center Holographic Cylinder Hub with mathematically centered HexaLearn spiral emblem,
 *   balanced "Corporate Technology Ecosystem" typography, and flowing dash energy ring.
 * - 5 Hexagonal Capability Badges radiating in an arch with active glowing rays:
 *   1. Learning Expertise (Graduation Cap 🎓)
 *   2. Software Engineering (Code </>)
 *   3. Multimedia (Play Video ▶)
 *   4. Digital Growth (Trending Graph 📈)
 *   5. Quality Assurance (Shield Check 🛡)
 * - 3 Evolution Process Cards with widened text containers (no overflow) and rock-solid chevrons (>>):
 *   1. Foundational Learning Studio
 *   2. Multi-Capability Software & Media Hub
 *   3. Full Enterprise Delivery (Sectors · Clients · Platforms)
 * - Bottom Milestone Lifecycle Rail with vibrant, clearly visible glowing icons and bold text:
 *   Learn | Build | Grow | Deliver | Scale
 */
export const CorporateEcosystemHeroGraphic: React.FC<CorporateEcosystemHeroGraphicProps> = ({
  className = '',
  style,
  onSelectPractice
}) => {
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  const handleBadgeClick = (name: string) => {
    if (onSelectPractice) {
      onSelectPractice(name);
    }
  };

  return (
    <div
      className={`corporate-ecosystem-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="HexaLearn Corporate Technology Ecosystem Architecture Graphic"
      role="img"
    >
      <style>{`
        .corporate-ecosystem-hero-graphic {
          aspect-ratio: 1.77 / 1;
          overflow: visible;
        }

        .corporate-ecosystem-hero-graphic svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        /* Pure filter hover for zero jank/jerking on SVG translate */
        .ce-badge-interactive {
          cursor: pointer;
          transition: filter 0.25s ease;
        }

        .ce-badge-interactive:hover {
          filter: drop-shadow(0 0 16px rgba(0, 210, 212, 0.95)) drop-shadow(0 0 24px rgba(103, 200, 74, 0.7));
        }

        .ce-hub-pulse {
          animation: ceHubBreathe 4s ease-in-out infinite;
        }

        .ce-ring-flow {
          animation: ceRingDash 20s linear infinite;
        }

        .ce-logo-glow {
          animation: ceLogoPulse 3.5s ease-in-out infinite alternate;
        }

        .ce-ray-active {
          stroke-dasharray: 6 4;
          animation: ceRayFlow 2s linear infinite;
        }

        .ce-node-glow {
          animation: ceNodePulse 2.4s ease-in-out infinite alternate;
        }

        .ce-wave-drift {
          animation: ceWaveFlow 12s linear infinite;
        }

        .ce-chevron-glow {
          animation: ceChevronPulse 2s ease-in-out infinite alternate;
        }

        .ce-card-hover {
          cursor: pointer;
          transition: filter 0.25s ease;
        }

        .ce-card-hover:hover {
          filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.9));
        }

        .ce-rail-item {
          cursor: default;
          transition: filter 0.25s ease;
        }

        .ce-rail-item:hover {
          filter: drop-shadow(0 0 10px #67C84A) drop-shadow(0 0 14px #00E5FF);
        }

        .ce-floor-breathe {
          animation: ceFloorPulse 5s ease-in-out infinite alternate;
        }

        @keyframes ceHubBreathe {
          0%, 100% {
            filter: drop-shadow(0 0 12px rgba(0, 210, 212, 0.65)) drop-shadow(0 0 24px rgba(103, 200, 74, 0.45));
          }
          50% {
            filter: drop-shadow(0 0 22px rgba(0, 210, 212, 0.95)) drop-shadow(0 0 36px rgba(103, 200, 74, 0.75));
          }
        }

        @keyframes ceRingDash {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: 160;
          }
        }

        @keyframes ceLogoPulse {
          0% {
            filter: drop-shadow(0 2px 8px rgba(0, 210, 212, 0.8)) drop-shadow(0 1px 4px rgba(103, 200, 74, 0.6));
          }
          100% {
            filter: drop-shadow(0 2px 14px rgba(0, 210, 212, 1)) drop-shadow(0 1px 8px rgba(103, 200, 74, 0.9));
          }
        }

        @keyframes ceRayFlow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -20;
          }
        }

        @keyframes ceNodePulse {
          0% {
            opacity: 0.8;
          }
          100% {
            opacity: 1;
            filter: drop-shadow(0 0 6px #00E5FF);
          }
        }

        @keyframes ceChevronPulse {
          0% {
            opacity: 0.55;
            filter: drop-shadow(0 0 2px #67C84A);
          }
          100% {
            opacity: 1;
            filter: drop-shadow(0 0 8px #00D2D4) drop-shadow(0 0 12px #67C84A);
          }
        }

        @keyframes ceWaveFlow {
          0% { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: 200; }
        }

        @keyframes ceFloorPulse {
          0% { opacity: 0.7; }
          100% { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .corporate-ecosystem-hero-graphic *,
          .corporate-ecosystem-hero-graphic *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 780 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Corporate Technology Ecosystem"
      >
        <defs>
          {/* Central Holographic Hub Cylinder Gradient */}
          <radialGradient id="ce-hub-sphere" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#042C54" />
            <stop offset="55%" stopColor="#021731" />
            <stop offset="100%" stopColor="#010D1D" />
          </radialGradient>

          {/* Dais Platform Metallic Gradients */}
          <linearGradient id="ce-dais-top" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#021E38" />
            <stop offset="50%" stopColor="#043258" />
            <stop offset="100%" stopColor="#021E38" />
          </linearGradient>

          <linearGradient id="ce-dais-wall-mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#043258" />
            <stop offset="100%" stopColor="#011428" />
          </linearGradient>

          <linearGradient id="ce-dais-wall-base" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#032545" />
            <stop offset="100%" stopColor="#000E1C" />
          </linearGradient>

          {/* Hexagon Dark Glass Background */}
          <linearGradient id="ce-hex-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031E3D" />
            <stop offset="100%" stopColor="#010E20" />
          </linearGradient>

          {/* Process Stage Card Background */}
          <linearGradient id="ce-card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#03203F" />
            <stop offset="100%" stopColor="#010E1F" />
          </linearGradient>

          {/* Bottom Rail Background */}
          <linearGradient id="ce-rail-bg" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(2, 22, 46, 0.85)" />
            <stop offset="50%" stopColor="rgba(3, 28, 56, 0.92)" />
            <stop offset="100%" stopColor="rgba(2, 22, 46, 0.85)" />
          </linearGradient>

          {/* Neon Drop Shadow Filters */}
          <filter id="ce-cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00D2D4" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="3" stdDeviation="10" floodColor="#000000" floodOpacity="0.8" />
          </filter>

          <filter id="ce-lime-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#67C84A" floodOpacity="0.8" />
            <feDropShadow dx="0" dy="0" stdDeviation="9" floodColor="#67C84A" floodOpacity="0.4" />
          </filter>

          <filter id="ce-platform-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="16" stdDeviation="22" floodColor="#000000" floodOpacity="0.85" />
            <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="rgba(0, 210, 212, 0.5)" />
          </filter>
        </defs>

        {/* Ambient Radial Lights */}
        <ellipse cx="390" cy="180" rx="260" ry="140" fill="rgba(0, 210, 212, 0.15)" filter="blur(55px)" />
        <ellipse cx="390" cy="310" rx="320" ry="110" fill="rgba(103, 200, 74, 0.14)" filter="blur(50px)" />

        {/* ========================================================================= */}
        {/* 01. FLOWING AMBIENT BACKGROUND PARTICLE WAVE RIBBONS                      */}
        {/* ========================================================================= */}
       
        {/* ========================================================================= */}
        {/* 02. 3D CONCENTRIC HOLOGRAPHIC TIERED PODIUM (STEPPED CYLINDRICAL DAIS)    */}
        {/* ========================================================================= */}
        <g filter="url(#ce-platform-shadow)">
          {/* ---------------- TIER 1: BOTTOM WIDE PLATFORM ---------------- */}
          {/* Bottom Stage Base Floor Glow - Radiant Green/Cyan Floor Horizon */}
          <ellipse cx="390" cy="358" rx="330" ry="36" fill="rgba(0, 210, 212, 0.4)" filter="blur(22px)" className="ce-floor-breathe" />
          <ellipse cx="390" cy="360" rx="260" ry="24" fill="rgba(103, 200, 74, 0.55)" filter="blur(18px)" className="ce-floor-breathe" />

          {/* Bottom Cylinder Wall */}
          <path
            d="M 75 315 C 75 342 216 358 390 358 C 564 358 705 342 705 315 V 338 C 705 365 564 380 390 380 C 216 380 75 365 75 338 Z"
            fill="url(#ce-dais-wall-base)"
          />
          {/* Bottom Wall Glowing Base Rim Line */}
          <path
            d="M 75 338 C 75 365 216 380 390 380 C 564 380 705 365 705 338"
            stroke="#00D2D4"
            strokeWidth="2.5"
            fill="none"
            filter="url(#ce-cyan-glow)"
          />

          {/* Bottom Dais Top Surface Ellipse */}
          <ellipse
            cx="390"
            cy="315"
            rx="315"
            ry="44"
            fill="url(#ce-dais-top)"
            stroke="#67C84A"
            strokeWidth="2.5"
            filter="url(#ce-lime-glow)"
          />
          {/* Inner Accent Ring on Bottom Dais */}
          <ellipse
            cx="390"
            cy="315"
            rx="296"
            ry="40"
            fill="none"
            stroke="rgba(0, 210, 212, 0.55)"
            strokeWidth="1.2"
            strokeDasharray="8 6"
          />

          {/* ---------------- TIER 2: MIDDLE CONCENTRIC PLATFORM ---------------- */}
          {/* Middle Cylinder Wall */}
          <path
            d="M 145 272 C 145 294 255 308 390 308 C 525 308 635 294 635 272 V 292 C 635 314 525 328 390 328 C 255 328 145 314 145 292 Z"
            fill="url(#ce-dais-wall-mid)"
          />
          {/* Middle Wall Rim Accent Line */}
          <path
            d="M 145 292 C 145 314 255 328 390 328 C 525 328 635 314 635 292"
            stroke="#67C84A"
            strokeWidth="2"
            fill="none"
            filter="url(#ce-lime-glow)"
          />

          {/* Middle Dais Top Surface Ellipse */}
          <ellipse
            cx="390"
            cy="272"
            rx="245"
            ry="36"
            fill="url(#ce-dais-top)"
            stroke="#00D2D4"
            strokeWidth="2.4"
            filter="url(#ce-cyan-glow)"
          />
          {/* Inner Accent Ring on Middle Dais */}
          <ellipse
            cx="390"
            cy="272"
            rx="232"
            ry="33"
            fill="none"
            stroke="rgba(103, 200, 74, 0.5)"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />

          {/* ---------------- TIER 3: TOP INNER DAIS PLATFORM ---------------- */}
          {/* Top Cylinder Wall */}
          <path
            d="M 215 242 C 215 260 293 272 390 272 C 487 272 565 260 565 242 V 256 C 565 274 487 286 390 286 C 293 286 215 274 215 256 Z"
            fill="#011428"
          />
          <path
            d="M 215 256 C 215 274 293 286 390 286 C 487 286 565 274 565 256"
            stroke="#00D2D4"
            strokeWidth="2"
            fill="none"
          />

          {/* Top Dais Surface Ellipse */}
          <ellipse
            cx="390"
            cy="242"
            rx="175"
            ry="26"
            fill="#021A33"
            stroke="#67C84A"
            strokeWidth="2.2"
            filter="url(#ce-lime-glow)"
          />
          <ellipse
            cx="390"
            cy="242"
            rx="164"
            ry="23"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />
        </g>

        {/* ========================================================================= */}
        {/* 03. CENTER HOLOGRAPHIC HUB: "CORPORATE TECHNOLOGY ECOSYSTEM"              */}
        {/* ========================================================================= */}
        <g className="ce-hub-pulse">
          {/* Radial Aura Behind Hub Orb */}
          <circle cx="390" cy="188" r="82" fill="rgba(0, 210, 212, 0.22)" filter="blur(20px)" />
          <circle cx="390" cy="188" r="65" fill="rgba(103, 200, 74, 0.15)" filter="blur(14px)" />

          {/* Outer Holographic Disc Structure */}
          <circle
            cx="390"
            cy="188"
            r="74"
            fill="url(#ce-hub-sphere)"
            stroke="#00D2D4"
            strokeWidth="2.5"
            filter="url(#ce-cyan-glow)"
          />

          {/* Outer Dash Halo Accent */}
          <circle
            cx="390"
            cy="188"
            r="80"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.4"
            strokeDasharray="14 10"
            fill="none"
            className="ce-ring-flow"
          />

          {/* Concentric Energy Rings Inside Hub with Dash Flow */}
          <circle
            cx="390"
            cy="188"
            r="67"
            stroke="rgba(103, 200, 74, 0.6)"
            strokeWidth="1.4"
            strokeDasharray="7 5"
            fill="none"
            className="ce-ring-flow"
          />
          <circle cx="390" cy="188" r="57" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" fill="none" />

          {/* Authentic HexaLearn Brand Spiral Emblem - 100% Mathematically Centered */}
          <g className="ce-logo-glow">
            <image
              href={`${cleanBaseUrl}hexalearn-spiral-emblem.png`}
              x="367"
              y="138"
              width="46"
              height="46"
              preserveAspectRatio="xMidYMid meet"
              // style={{
              //   filter: 'drop-shadow(0 2px 10px rgba(0, 210, 212, 0.95)) drop-shadow(0 1px 5px rgba(103, 200, 74, 0.8))'
              // }}
            />
          </g>

          {/* Center Hub Labels: Corporate Technology Ecosystem (Nicely padded, no edge crowding) */}
          <text
            x="390"
            y="206"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.2px"
          >
            Corporate Technology
          </text>
          <text
            x="390"
            y="220"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.3px"
          >
            Ecosystem
          </text>

          {/* Lime Green Horizontal Horizon Line with Glowing Cyan End Nodes */}
          <line x1="372" y1="227" x2="408" y2="227" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" filter="url(#ce-lime-glow)" />
          <circle cx="372" cy="227" r="1.8" fill="#00E5FF" />
          <circle cx="408" cy="227" r="1.8" fill="#00E5FF" />
        </g>

        {/* ========================================================================= */}
        {/* 04. CONNECTING CYAN / LIME RAYS WITH TERMINAL NODES                       */}
        {/* ========================================================================= */}
        <g strokeLinecap="round">
          {/* Ray 1: Hub -> Badge 1 (Learning Expertise, Far Left) */}
          <line x1="316" y1="195" x2="238" y2="195" stroke="#00D2D4" strokeWidth="2" filter="url(#ce-cyan-glow)" className="ce-ray-active" />
          <circle cx="238" cy="195" r="4" fill="#00E5FF" className="ce-node-glow" />

          {/* Ray 2: Hub -> Badge 2 (Software Engineering, Mid Left) */}
          <line x1="337" y1="135" x2="298" y2="115" stroke="#67C84A" strokeWidth="2" filter="url(#ce-lime-glow)" className="ce-ray-active" />
          <circle cx="298" cy="115" r="4" fill="#67C84A" className="ce-node-glow" />

          {/* Ray 3: Hub -> Badge 3 (Multimedia, Apex Top) */}
          <line x1="390" y1="114" x2="390" y2="99" stroke="#67C84A" strokeWidth="2.2" filter="url(#ce-lime-glow)" className="ce-ray-active" />
          <circle cx="390" cy="99" r="4" fill="#67C84A" className="ce-node-glow" />

          {/* Ray 4: Hub -> Badge 4 (Digital Growth, Mid Right) */}
          <line x1="443" y1="135" x2="482" y2="115" stroke="#67C84A" strokeWidth="2" filter="url(#ce-lime-glow)" className="ce-ray-active" />
          <circle cx="482" cy="115" r="4" fill="#67C84A" className="ce-node-glow" />

          {/* Ray 5: Hub -> Badge 5 (Quality Assurance, Far Right) */}
          <line x1="464" y1="195" x2="542" y2="195" stroke="#00D2D4" strokeWidth="2" filter="url(#ce-cyan-glow)" className="ce-ray-active" />
          <circle cx="542" cy="195" r="4" fill="#00E5FF" className="ce-node-glow" />
        </g>

        {/* ========================================================================= */}
        {/* 05. ARC OF 5 HEXAGONAL CAPABILITY BADGES (STABLE HOVER, NO JANK)         */}
        {/* ========================================================================= */}
        <g>
          {/* ---------------- BADGE 1: LEARNING EXPERTISE (Far Left) ---------------- */}
          <g
            className="ce-badge-interactive"
            transform="translate(195, 195)"
            // onClick={() => handleBadgeClick('eLearning & LXD')}
            onMouseEnter={() => setHoveredBadge('learning')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            {/* Hexagon Shape (r=43, point-topped) */}
            <polygon
              points="0,-43 37.2,-21.5 37.2,21.5 0,43 -37.2,21.5 -37.2,-21.5"
              fill="url(#ce-hex-bg)"
              stroke={hoveredBadge === 'learning' ? '#67C84A' : '#00D2D4'}
              strokeWidth="2"
              filter="url(#ce-cyan-glow)"
            />
            {/* Graduation Cap Icon in Lime */}
            <g transform="translate(0, -18)">
              {/* Cap Diamond */}
              <polygon points="0,-9 14,-2 0,5 -14,-2" fill="rgba(103, 200, 74, 0.25)" stroke="#67C84A" strokeWidth="1.6" strokeLinejoin="round" />
              {/* Skull Cap Body */}
              <path d="M -9 2 V 8 C -9 11 9 11 9 8 V 2" fill="none" stroke="#67C84A" strokeWidth="1.6" />
              {/* Tassel */}
              <path d="M 14 -2 V 9" stroke="#67C84A" strokeWidth="1.4" />
              <circle cx="14" cy="10" r="1.4" fill="#67C84A" />
            </g>
            {/* Label Text */}
            <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Learning
            </text>
            <text x="0" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Expertise
            </text>
          </g>

          {/* ---------------- BADGE 2: SOFTWARE ENGINEERING (Mid Left) ---------------- */}
          <g
            className="ce-badge-interactive"
            transform="translate(265, 105)"
            // onClick={() => handleBadgeClick('Software Engineering')}
            onMouseEnter={() => setHoveredBadge('software')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <polygon
              points="0,-43 37.2,-21.5 37.2,21.5 0,43 -37.2,21.5 -37.2,-21.5"
              fill="url(#ce-hex-bg)"
              stroke={hoveredBadge === 'software' ? '#67C84A' : '#00D2D4'}
              strokeWidth="2"
              filter="url(#ce-cyan-glow)"
            />
            {/* Code Brackets </> Icon in Lime */}
            <g transform="translate(0, -18)">
              <path d="M -9 -5 L -15 0 L -9 5" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 9 -5 L 15 0 L 9 5" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="2.5" y1="-8" x2="-2.5" y2="8" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
            </g>
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Software
            </text>
            <text x="0" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Engineering
            </text>
          </g>

          {/* ---------------- BADGE 3: MULTIMEDIA (Apex Top Center) ---------------- */}
          <g
            className="ce-badge-interactive"
            transform="translate(390, 58)"
            // onClick={() => handleBadgeClick('Multimedia & Creative')}
            onMouseEnter={() => setHoveredBadge('multimedia')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <polygon
              points="0,-43 37.2,-21.5 37.2,21.5 0,43 -37.2,21.5 -37.2,-21.5"
              fill="url(#ce-hex-bg)"
              stroke={hoveredBadge === 'multimedia' ? '#00D2D4' : '#67C84A'}
              strokeWidth="2.2"
              filter="url(#ce-lime-glow)"
            />
            {/* TV Screen with Play Arrow in Lime */}
            <g transform="translate(0, -17)">
              <rect x="-13" y="-10" width="26" height="20" rx="3.5" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1.6" />
              <polygon points="-3,-5 5,0 -3,5" fill="#67C84A" />
            </g>
            <text x="0" y="18" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Multimedia
            </text>
          </g>

          {/* ---------------- BADGE 4: DIGITAL GROWTH (Mid Right) ---------------- */}
          <g
            className="ce-badge-interactive"
            transform="translate(515, 105)"
            // onClick={() => handleBadgeClick('Digital Marketing & Growth')}
            onMouseEnter={() => setHoveredBadge('digital')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <polygon
              points="0,-43 37.2,-21.5 37.2,21.5 0,43 -37.2,21.5 -37.2,-21.5"
              fill="url(#ce-hex-bg)"
              stroke={hoveredBadge === 'digital' ? '#67C84A' : '#00D2D4'}
              strokeWidth="2"
              filter="url(#ce-cyan-glow)"
            />
            {/* Trending Up Graph Icon in Lime */}
            <g transform="translate(0, -18)">
              {/* Bar 1 */}
              <rect x="-11" y="2" width="3.5" height="7" rx="0.8" fill="#67C84A" />
              {/* Bar 2 */}
              <rect x="-5" y="-2" width="3.5" height="11" rx="0.8" fill="#67C84A" />
              {/* Bar 3 */}
              <rect x="1" y="-6" width="3.5" height="15" rx="0.8" fill="#67C84A" />
              {/* Trend Arrow Line */}
              <path d="M -12 0 L -4 -6 L 2 -3 L 11 -11 M 7 -11 H 11 V -7" fill="none" stroke="#00E5FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x="0" y="11" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Digital
            </text>
            <text x="0" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Growth
            </text>
          </g>

          {/* ---------------- BADGE 5: QUALITY ASSURANCE (Far Right) ---------------- */}
          <g
            className="ce-badge-interactive"
            transform="translate(585, 195)"
            // onClick={() => handleBadgeClick('QA & Quality Engineering')}
            onMouseEnter={() => setHoveredBadge('qa')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <polygon
              points="0,-43 37.2,-21.5 37.2,21.5 0,43 -37.2,21.5 -37.2,-21.5"
              fill="url(#ce-hex-bg)"
              stroke={hoveredBadge === 'qa' ? '#67C84A' : '#00D2D4'}
              strokeWidth="2"
              filter="url(#ce-cyan-glow)"
            />
            {/* Shield Check Icon in Lime */}
            <g transform="translate(0, -18)">
              <path
                d="M 0 -9 L 11 -4.5 V 3.5 C 11 9 5.5 13.5 0 15.5 C -5.5 13.5 -11 9 -11 3.5 V -4.5 Z"
                fill="rgba(103, 200, 74, 0.2)"
                stroke="#67C84A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M -5 2 L -1 6 L 6 -1" fill="none" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Quality
            </text>
            <text x="0" y="20" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Assurance
            </text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 06. MIDDLE STAGE 3-STEP PROCESS CARDS (WIDENED & ZERO OVERFLOW)            */}
        {/* ========================================================================= */}
        <g>
          {/* ---------------- CARD 1: FOUNDATIONAL LEARNING STUDIO ---------------- */}
          <g transform="translate(138, 268)" className="ce-card-hover" filter="url(#ce-cyan-glow)">
            <rect
              x="0"
              y="0"
              width="152"
              height="52"
              rx="10"
              fill="url(#ce-card-bg)"
              stroke="#00D2D4"
              strokeWidth="1.6"
            />
            {/* 3D Stacked Layers Icon in Vibrant Lime */}
            <g transform="translate(13, 14)">
              <polygon points="12,2 22,7 12,12 2,7" fill="rgba(103, 200, 74, 0.3)" stroke="#67C84A" strokeWidth="1.6" />
              <path d="M 2 11 L 12 16 L 22 11" fill="none" stroke="#67C84A" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 2 15 L 12 20 L 22 15" fill="none" stroke="#67C84A" strokeWidth="1.6" strokeLinejoin="round" />
            </g>
            <text x="44" y="21" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Foundational
            </text>
            <text x="44" y="37" fill="#67C84A" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Learning Studio
            </text>
          </g>

          {/* Double Chevron Connector 1: >> (Anchored exactly at 302, 294) */}
          <g transform="translate(302, 294)">
            <path
              d="M 0 -7 L 7 0 L 0 7 M 7 -7 L 14 0 L 7 7"
              fill="none"
              stroke="#67C84A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ce-chevron-glow"
            />
          </g>

          {/* ---------------- CARD 2: MULTI-CAPABILITY SOFTWARE & MEDIA HUB ---------------- */}
          <g transform="translate(314, 268)" className="ce-card-hover" filter="url(#ce-cyan-glow)">
            <rect
              x="0"
              y="0"
              width="156"
              height="52"
              rx="10"
              fill="url(#ce-card-bg)"
              stroke="#00D2D4"
              strokeWidth="1.6"
            />
            {/* Engine Gear Icon in Vibrant Lime */}
            <g transform="translate(13, 15)">
              <circle cx="11" cy="11" r="5" fill="rgba(103, 200, 74, 0.25)" stroke="#67C84A" strokeWidth="1.6" />
              <path
                d="M 11 1 V 4.5 M 11 17.5 V 21 M 1 11 H 4.5 M 17.5 11 H 21 M 3.9 3.9 L 6.4 6.4 M 15.6 15.6 L 18.1 18.1 M 3.9 18.1 L 6.4 15.6 M 15.6 6.4 L 18.1 3.9"
                stroke="#67C84A"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
            <text x="43" y="21" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Multi-Capability
            </text>
            <text x="43" y="37" fill="#67C84A" fontSize="9" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Software &amp; Media Hub
            </text>
          </g>

          {/* Double Chevron Connector 2: >> (Anchored exactly at 482, 294) */}
          <g transform="translate(482, 294)">
            <path
              d="M 0 -7 L 7 0 L 0 7 M 7 -7 L 14 0 L 7 7"
              fill="none"
              stroke="#67C84A"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ce-chevron-glow"
            />
          </g>

          {/* ---------------- CARD 3: FULL ENTERPRISE DELIVERY ---------------- */}
          <g transform="translate(494, 268)" className="ce-card-hover" filter="url(#ce-cyan-glow)">
            <rect
              x="0"
              y="0"
              width="156"
              height="52"
              rx="10"
              fill="url(#ce-card-bg)"
              stroke="#00D2D4"
              strokeWidth="1.6"
            />
            {/* Enterprise City Towers Icon in Vibrant Lime */}
            <g transform="translate(13, 14)">
              {/* Tall Tower */}
              <rect x="9" y="2" width="11" height="21" rx="1.2" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1.5" />
              <line x1="12" y1="6" x2="17" y2="6" stroke="#67C84A" strokeWidth="1.2" />
              <line x1="12" y1="10" x2="17" y2="10" stroke="#67C84A" strokeWidth="1.2" />
              <line x1="12" y1="14" x2="17" y2="14" stroke="#67C84A" strokeWidth="1.2" />
              <line x1="12" y1="18" x2="17" y2="18" stroke="#67C84A" strokeWidth="1.2" />
              {/* Short Left Building */}
              <rect x="2" y="9" width="7" height="14" rx="1" fill="none" stroke="#67C84A" strokeWidth="1.4" />
              {/* Antenna */}
              <line x1="14.5" y1="0" x2="14.5" y2="2" stroke="#67C84A" strokeWidth="1.4" />
            </g>
            <text x="41" y="18" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Full Enterprise
            </text>
            <text x="41" y="30" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Delivery
            </text>
            <text x="41" y="43" fill="#67C84A" fontSize="8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Sectors · Clients · Platforms
            </text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 07. BOTTOM STAGE HORIZONTAL MILESTONE RAIL: LEARN · BUILD · GROW...        */}
        {/* ========================================================================= */}
        <g id="bottom-milestone-rail">
          {/* Glowing Background Capsule */}
          <rect
            x="130"
            y="370"
            width="520"
            height="52"
            rx="12"
            fill="url(#ce-rail-bg)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.4"
            filter="url(#ce-cyan-glow)"
          />

          {/* 1. LEARN (Bullseye Target Icon) */}
          <g className="ce-rail-item">
            {/* Target 🎯 Icon */}
            <g transform="translate(182, 386)">
              <circle cx="0" cy="0" r="9" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="1.8" filter="url(#ce-lime-glow)" />
              <circle cx="0" cy="0" r="5.5" fill="none" stroke="#67C84A" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="2.2" fill="#00E5FF" />
              {/* Target Crosshairs */}
              <line x1="-11" y1="0" x2="-8.5" y2="0" stroke="#67C84A" strokeWidth="1.4" />
              <line x1="8.5" y1="0" x2="11" y2="0" stroke="#67C84A" strokeWidth="1.4" />
              <line x1="0" y1="-11" x2="0" y2="-8.5" stroke="#67C84A" strokeWidth="1.4" />
              <line x1="0" y1="8.5" x2="0" y2="11" stroke="#67C84A" strokeWidth="1.4" />
            </g>
            <text x="182" y="411" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.3px">
              Learn
            </text>
          </g>

          {/* Divider Line 1 */}
          <line x1="234" y1="378" x2="234" y2="414" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" strokeLinecap="round" />

          {/* 2. BUILD (Stacked Layers Icon) */}
          <g className="ce-rail-item">
            {/* Layers 📚 Icon */}
            <g transform="translate(286, 386)">
              <polygon points="0,-7 10,-2 0,3 -10,-2" fill="rgba(103, 200, 74, 0.3)" stroke="#67C84A" strokeWidth="1.7" filter="url(#ce-lime-glow)" />
              <path d="M -10 2 L 0 7 L 10 2" fill="none" stroke="#67C84A" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M -10 6 L 0 11 L 10 6" fill="none" stroke="#67C84A" strokeWidth="1.7" strokeLinejoin="round" />
            </g>
            <text x="286" y="411" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.3px">
              Build
            </text>
          </g>

          {/* Divider Line 2 */}
          <line x1="338" y1="378" x2="338" y2="414" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" strokeLinecap="round" />

          {/* 3. GROW (Trending Bar Chart Icon) */}
          <g className="ce-rail-item">
            {/* Chart 📈 Icon */}
            <g transform="translate(390, 390)">
              <rect x="-9" y="1" width="3.5" height="8" rx="0.8" fill="#67C84A" filter="url(#ce-lime-glow)" />
              <rect x="-3" y="-3" width="3.5" height="12" rx="0.8" fill="#67C84A" />
              <rect x="3" y="-8" width="3.5" height="17" rx="0.8" fill="#67C84A" />
              {/* Trend Arrow */}
              <path d="M -10 0 L -3 -5 L 3 -10 L 10 -15 M 6 -15 H 10 V -11" fill="none" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x="390" y="413" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.3px">
              Grow
            </text>
          </g>

          {/* Divider Line 3 */}
          <line x1="442" y1="378" x2="442" y2="414" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" strokeLinecap="round" />

          {/* 4. DELIVER (Rocket Launch Icon) */}
          <g className="ce-rail-item">
            {/* Rocket 🚀 Icon */}
            <g transform="translate(494, 386)">
              <path
                d="M 6 -9 C 2 -7 -2 -3 -3 2 L 1 6 C 6 5 10 1 11 -3 Z"
                fill="rgba(103, 200, 74, 0.3)"
                stroke="#67C84A"
                strokeWidth="1.7"
                strokeLinejoin="round"
                filter="url(#ce-lime-glow)"
              />
              <path d="M -2 3 L -7 7 L -4 9 L 0 5" fill="none" stroke="#67C84A" strokeWidth="1.5" />
              <circle cx="3" cy="-3" r="1.5" fill="#00E5FF" />
              <path d="M -4 7 L -8 11 L -4 8" stroke="#00E5FF" strokeWidth="1.6" strokeLinecap="round" />
            </g>
            <text x="494" y="411" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.3px">
              Deliver
            </text>
          </g>

          {/* Divider Line 4 */}
          <line x1="546" y1="378" x2="546" y2="414" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" strokeLinecap="round" />

          {/* 5. SCALE (4-Corner Expand Arrows Icon) */}
          <g className="ce-rail-item">
            {/* Expand ⤢ Icon */}
            <g transform="translate(598, 386)">
              {/* Top-Left Arrow */}
              <path d="M -3 -8 H -8 V -3 M -8 -8 L -2 -2" fill="none" stroke="#67C84A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" filter="url(#ce-lime-glow)" />
              {/* Bottom-Right Arrow */}
              <path d="M 3 8 H 8 V 3 M 8 8 L 2 2" fill="none" stroke="#67C84A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              {/* Top-Right Arrow */}
              <path d="M 3 -8 H 8 V -3 M 8 -8 L 2 -2" fill="none" stroke="#67C84A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              {/* Bottom-Left Arrow */}
              <path d="M -3 8 H -8 V 3 M -8 8 L -2 2" fill="none" stroke="#67C84A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              {/* Center Core Dot */}
              <circle cx="0" cy="0" r="1.8" fill="#00E5FF" />
            </g>
            <text x="598" y="411" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.3px">
              Scale
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default CorporateEcosystemHeroGraphic;
