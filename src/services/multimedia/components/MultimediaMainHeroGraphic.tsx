import React, { useState } from 'react';

interface MultimediaMainHeroGraphicProps {
  className?: string;
  onSelectTrack?: (track: string) => void;
  style?: React.CSSProperties;
}

/**
 * MultimediaMainHeroGraphic
 *
 * High-fidelity vector studio workstation matching the canonical reference:
 * - Central "Creative Studio" application window with traffic lights, toolbar,
 *   geometric guide, hollow gradient play prism mark, big bold typography, and layers sidebar.
 * - Top floating tool palette with 3D cube, typography T, eyedropper, sliders, gradient bar, and dual dials.
 * - Left lower floating "Brand Logo" palette with dual lime and cyan sliders.
 * - Right lower floating Color Swatches palette (15 interactive brand chips).
 * - 3 Left satellite service badges (Graphic Design, Video Production, Multimedia Production) - widened, perfectly centered icons, larger typography.
 * - 4 Right satellite service badges (UX / UI Design, Animation & Motion Graphics, Creative Content, Brand & Visual Identity) - widened, no text overflow, larger typography.
 * - Bottom "Creative Assets" glowing nodal anchor with 20px+ extra vertical breathing room.
 * - Single default export (resolves Vite duplicate export error).
 */
export const MultimediaMainHeroGraphic: React.FC<MultimediaMainHeroGraphicProps> = ({
  className = '',
  onSelectTrack,
  style
}) => {
  // Interactive palette state for clicking swatches
  const [activeSwatch, setActiveSwatch] = useState<number>(0);
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  const swatches = [
    // Row 1: Lime & Greens
    '#67C84A', '#10B981', '#059669', '#0D4956', '#072C38',
    // Row 2: Cyan & Blues
    '#00D2D4', '#06B6D4', '#0EA5E9', '#2563EB', '#1E3A8A',
    // Row 3: Monochrome & Neutrals
    '#FFFFFF', '#E2E8F0', '#94A3B8', '#64748B', '#334155'
  ];

  const handleBadgeClick = (badgeName: string) => {
    if (onSelectTrack) {
      onSelectTrack(badgeName);
    }
  };

  return (
    <div
      className={`multimedia-main-hero-graphic-wrap ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '860px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="HexaLearn Multimedia and Creative Studio Workstation Graphic"
      role="img"
    >
      <style>{`
        .multimedia-main-hero-graphic-wrap {
          aspect-ratio: 1.87 / 1;
          overflow: visible;
        }

        .multimedia-main-hero-graphic-wrap svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        /* Floating animations for top & bottom toolbars */
        .mm-float-top {
          animation: mmFloatTop 5.5s ease-in-out infinite;
        }

        .mm-float-bottom-left {
          animation: mmFloatBL 6.2s ease-in-out infinite;
        }

        .mm-float-bottom-right {
          animation: mmFloatBR 5.8s ease-in-out infinite;
        }

        /* Breathing filter glow for creative play prism (no CSS transform override) */
        .mm-prism-glow {
          animation: mmPrismBreathe 3.6s ease-in-out infinite;
        }

        .mm-node-pulse {
          animation: mmNodeBreathe 2.4s ease-in-out infinite alternate;
        }

        .mm-badge-hover {
          cursor: pointer;
          transition: filter 0.25s ease;
        }

        .mm-badge-hover:hover {
          filter: drop-shadow(0 0 12px rgba(0, 210, 212, 0.75)) drop-shadow(0 0 20px rgba(103, 200, 74, 0.45));
        }

        .mm-swatch-chip {
          cursor: pointer;
          transition: stroke-width 0.2s ease, opacity 0.2s ease;
        }

        .mm-swatch-chip:hover {
          opacity: 0.9;
          stroke-width: 2.2px;
        }

        @keyframes mmFloatTop {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }

        @keyframes mmFloatBL {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(3px); }
        }

        @keyframes mmFloatBR {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }

        @keyframes mmPrismBreathe {
          0%, 100% {
            filter: drop-shadow(0 0 6px rgba(0, 210, 212, 0.55));
          }
          50% {
            filter: drop-shadow(0 0 16px rgba(103, 200, 74, 0.85)) drop-shadow(0 0 24px rgba(168, 85, 247, 0.65));
          }
        }

        @keyframes mmNodeBreathe {
          0% {
            opacity: 0.7;
          }
          100% {
            opacity: 1;
            filter: drop-shadow(0 0 8px #00D2D4);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .multimedia-main-hero-graphic-wrap *,
          .multimedia-main-hero-graphic-wrap *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 860 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Creative Studio Workstation Graphic"
      >
        <defs>
          {/* Main Studio Dark Glass Gradient */}
          <linearGradient id="mm-studio-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#021429" />
            <stop offset="60%" stopColor="#010D1D" />
            <stop offset="100%" stopColor="#000714" />
          </linearGradient>

          {/* Canvas Viewport Gradient */}
          <linearGradient id="mm-canvas-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#010916" />
            <stop offset="100%" stopColor="#00050E" />
          </linearGradient>

          {/* Floating Card Glass Background */}
          <linearGradient id="mm-card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031833" />
            <stop offset="100%" stopColor="#010E20" />
          </linearGradient>

          {/* Top Tool Palette Gradient Bar */}
          <linearGradient id="mm-top-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#004593" />
            <stop offset="42%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Signature 3-Color Creative Play Prism Gradient */}
          <linearGradient id="mm-prism-gradient" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="45%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>

          {/* Neon Drop Shadow Filters */}
          <filter id="mm-cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#00D2D4" floodOpacity="0.5" />
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000000" floodOpacity="0.65" />
          </filter>

          <filter id="mm-card-shadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="rgba(0, 210, 212, 0.35)" />
          </filter>

          {/* Coordinate Grid Pattern */}
          <pattern id="mm-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="#00D2D4" opacity="0.08" />
          </pattern>
        </defs>

        {/* Ambient Radial Lighting Behind Elements */}
        <ellipse cx="430" cy="210" rx="280" ry="150" fill="rgba(0, 210, 212, 0.09)" filter="blur(55px)" />
        <ellipse cx="120" cy="190" rx="150" ry="130" fill="rgba(103, 200, 74, 0.08)" filter="blur(50px)" />
        <ellipse cx="740" cy="190" rx="150" ry="130" fill="rgba(0, 210, 212, 0.08)" filter="blur(50px)" />

        {/* ========================================================================= */}
        {/* 01. INTERCONNECTED FIBER-OPTIC CIRCUIT WIRES                              */}
        {/* ========================================================================= */}
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Wire 1: Left Badge 1 (Graphic Design) -> Studio Top-Left Corner */}
          <path
            d="M 176 90 C 196 90 200 84 215 84"
            stroke="#00D2D4"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #00D2D4)"
          />
          <path
            d="M 176 90 C 195 90 196 58 226 58 H 260"
            stroke="#00D2D4"
            strokeWidth="1.5"
            strokeOpacity="0.75"
            fill="none"
          />

          {/* Wire 2: Left Badge 2 (Video Production) -> Studio Mid-Left */}
          <path
            d="M 176 177 C 194 177 198 177 215 177"
            stroke="#67C84A"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #67C84A)"
          />
          {/* Branch connecting Badge 2 down to Brand Logo card */}
          <path
            d="M 176 177 C 195 177 195 248 195 280"
            stroke="#00D2D4"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            fill="none"
          />

          {/* Wire 3: Left Badge 3 (Multimedia Production) -> Brand Logo Palette */}
          <path
            d="M 176 265 C 190 265 180 280 180 280"
            stroke="#67C84A"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #67C84A)"
          />
          <path
            d="M 100 290 C 100 324 146 324 146 324"
            stroke="#00D2D4"
            strokeWidth="1.6"
            fill="none"
          />

          {/* Wire 4: Right Badge 1 (UX / UI Design) -> Studio Top-Right & Top Palette */}
          <path
            d="M 676 67 C 655 67 648 84 645 84"
            stroke="#00D2D4"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #00D2D4)"
          />
          <path
            d="M 676 67 C 640 67 620 38 569 38"
            stroke="#67C84A"
            strokeWidth="1.5"
            strokeOpacity="0.75"
            fill="none"
          />

          {/* Wire 5: Right Badge 2 (Animation & Motion Graphics) -> Studio Mid-Right */}
          <path
            d="M 676 150 C 656 150 648 150 645 150"
            stroke="#67C84A"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #67C84A)"
          />
          {/* Branch looping from Badge 2 down into Color Swatches */}
          <path
            d="M 676 150 C 652 150 652 225 652 225"
            stroke="#00D2D4"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            fill="none"
          />

          {/* Wire 6: Right Badge 3 (Creative Content) -> Color Swatches */}
          <path
            d="M 676 233 C 662 233 666 248 666 248"
            stroke="#67C84A"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #67C84A)"
          />

          {/* Wire 7: Right Badge 4 (Brand & Visual Identity) -> Studio Bottom-Right */}
          <path
            d="M 676 316 C 655 316 648 330 645 330"
            stroke="#00D2D4"
            strokeWidth="1.8"
            fill="none"
            filter="drop-shadow(0 0 4px #00D2D4)"
          />
          <path
            d="M 676 316 C 655 316 650 295 650 295"
            stroke="#67C84A"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Wire 8: Bottom Creative Assets Circuit Drop with Generous Vertical Clearance */}
          <path
            d="M 430 340 V 405 H 300"
            stroke="#00D2D4"
            strokeWidth="2"
            fill="none"
            filter="drop-shadow(0 0 4px #00D2D4)"
          />
          {/* Continuing Lime Wire Branching Right from Creative Assets */}
          <path
            d="M 430 405 C 465 405 475 405 495 340"
            stroke="#67C84A"
            strokeWidth="2"
            fill="none"
            filter="drop-shadow(0 0 4px #67C84A)"
          />
        </g>

        {/* ========================================================================= */}
        {/* 02. CENTRAL APPLICATION WINDOW: "CREATIVE STUDIO"                         */}
        {/* ========================================================================= */}
        <g filter="url(#mm-card-shadow)">
          {/* Main Studio Window Frame */}
          <rect
            x="215"
            y="70"
            width="430"
            height="270"
            rx="16"
            fill="url(#mm-studio-bg)"
            stroke="#00D2D4"
            strokeWidth="1.8"
          />

          {/* Window Titlebar */}
          <g>
            {/* Window Traffic Lights */}
            <circle cx="235" cy="88" r="5" fill="#EF4444" />
            <circle cx="250" cy="88" r="5" fill="#F59E0B" />
            <circle cx="265" cy="88" r="5" fill="#10B981" />

            {/* Window Title */}
            <text
              x="286"
              y="92"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="0.4px"
            >
              Creative Studio
            </text>

            {/* Top-Right Window Action Controls: Minimize & Expand Pills */}
            <rect x="590" y="81" width="18" height="14" rx="3" fill="#041D3B" stroke="#00D2D4" strokeWidth="0.8" />
            <line x1="595" y1="88" x2="603" y2="88" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />

            <rect x="613" y="81" width="18" height="14" rx="3" fill="#041D3B" stroke="#00D2D4" strokeWidth="0.8" />
            <line x1="618" y1="88" x2="626" y2="88" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="622" y1="84" x2="622" y2="92" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />

            {/* Titlebar Divider Line */}
            <line x1="215" y1="104" x2="645" y2="104" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
          </g>

          {/* ---------------- 2A. LEFT VERTICAL TOOLBAR ---------------- */}
          <g>
            <rect x="223" y="110" width="36" height="222" rx="6" fill="#010A18" />

            {/* Tool 1: Selection Pointer / Cursor (Active Cyan Pill) */}
            <rect x="227" y="116" width="28" height="28" rx="6" fill="#00D2D4" />
            <path
              d="M 235 122 L 235 134 L 239 131 L 243 136 L 245 134 L 241 129 L 246 129 Z"
              fill="#010A18"
            />

            {/* Tool 2: Selection Dashed Marquee Box */}
            <rect
              x="231"
              y="156"
              width="20"
              height="20"
              rx="3"
              fill="none"
              stroke="#64748B"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />

            {/* Tool 3: Typography "T" Tool */}
            <text
              x="241"
              y="206"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="14"
              fontWeight="900"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              T
            </text>

            {/* Tool 4: Vector Pen Tool / Bézier Nib */}
            <g transform="translate(233, 226)">
              <path
                d="M 8 1 L 12 5 L 9 9 L 9 13 L 7 13 L 7 9 L 4 5 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle cx="8" cy="5" r="1.3" fill="#94A3B8" />
            </g>

            {/* Tool 5: Magnifier / Zoom Tool */}
            <g transform="translate(232, 262)">
              <circle cx="7" cy="7" r="5" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="11" y1="11" x2="16" y2="16" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
            </g>
          </g>

          {/* ---------------- 2B. MAIN ARTWORK CANVAS VIEWPORT ---------------- */}
          <g>
            {/* Viewport Dark Canvas Rectangle */}
            <rect x="263" y="110" width="268" height="222" rx="8" fill="url(#mm-canvas-bg)" />
            <rect x="263" y="110" width="268" height="222" rx="8" fill="url(#mm-grid)" />

            {/* Subtle Circular Geometry Reference Guide */}
            <circle
              cx="345"
              cy="205"
              r="65"
              fill="none"
              stroke="rgba(0, 210, 212, 0.16)"
              strokeWidth="1"
            />
            <line x1="280" y1="205" x2="410" y2="205" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="0.8" />
            <line x1="345" y1="140" x2="345" y2="270" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="0.8" />

            {/* Bounding Box / Active Selection Frame */}
            <rect
              x="276"
              y="142"
              width="242"
              height="148"
              rx="4"
              fill="rgba(0, 210, 212, 0.03)"
              stroke="#00D2D4"
              strokeWidth="1.5"
            />

            {/* 8 Bounding Box Anchor Resize Handles */}
            {[
              { x: 273, y: 139 }, // Top-Left
              { x: 394, y: 139 }, // Top-Center
              { x: 515, y: 139 }, // Top-Right
              { x: 273, y: 213 }, // Middle-Left
              { x: 515, y: 213 }, // Middle-Right
              { x: 273, y: 287 }, // Bottom-Left
              { x: 394, y: 287 }, // Bottom-Center
              { x: 515, y: 287 }  // Bottom-Right
            ].map((handle, i) => (
              <rect
                key={i}
                x={handle.x}
                y={handle.y}
                width="6"
                height="6"
                rx="1"
                fill="#00D2D4"
              />
            ))}

            {/* Signature Hollow Gradient Play Prism Logo Mark (Stable In-Canvas Coordinates) */}
            <g transform="translate(292, 168)" className="mm-prism-glow">
              {/* Outer Vibrant 3-Color Ribbon Prism */}
              <path
                d="M 6 10 C 6 3 14 -1 20 3 L 56 24 C 62 28 62 36 56 40 L 20 61 C 14 65 6 61 6 54 Z"
                fill="url(#mm-prism-gradient)"
                fillRule="evenodd"
              />
              {/* Inner Hollow Triangular Cutout */}
              <path
                d="M 18 19 L 45 32 L 18 45 Z"
                fill="#010916"
              />
            </g>

            {/* Central Typography: Bigger, Bold "Creative Design" */}
            <text
              x="368"
              y="193"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="900"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.02em"
            >
              Creative
            </text>
            <text
              x="368"
              y="218"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="900"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.02em"
            >
              Design
            </text>

            {/* Subtitle: From Ideas to Impact */}
            <text
              x="332"
              y="258"
              fill="rgba(255, 255, 255, 0.85)"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="0.4px"
            >
              From Ideas to Impact
            </text>
          </g>

          {/* ---------------- 2C. RIGHT LAYERS HIERARCHY PANEL ---------------- */}
          <g>
            <rect x="535" y="110" width="102" height="222" rx="6" fill="#010D1D" />

            {/* Header: Layers with dropdown chevron */}
            <text
              x="548"
              y="130"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Layers
            </text>
            <path d="M 616 125 L 620 129 L 624 125" stroke="#94A3B8" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <line x1="535" y1="138" x2="637" y2="138" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

            {/* Layer Rows */}
            {[
              { name: 'Logo', y: 160 },
              { name: 'Text', y: 188 },
              { name: 'Elements', y: 216 },
              { name: 'Background', y: 244 }
            ].map((layer, idx) => (
              <g key={idx}>
                {/* Eye Visibility Icon */}
                <g transform={`translate(548, ${layer.y - 7})`}>
                  <path
                    d="M 1 5 C 3 1.5 8 1.5 11 5 C 8 8.5 3 8.5 1 5 Z"
                    fill="none"
                    stroke="#00D2D4"
                    strokeWidth="1.2"
                  />
                  <circle cx="6" cy="5" r="1.8" fill="#00D2D4" />
                </g>
                {/* Layer Name Text */}
                <text
                  x="568"
                  y={layer.y}
                  fill="#E2E8F0"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {layer.name}
                </text>
              </g>
            ))}
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 03. TOP FLOATING TOOL PALETTE (WITH GRADIENT SLIDER BAR & DIALS)           */}
        {/* ========================================================================= */}
        <g className="mm-float-top" filter="url(#mm-card-shadow)">
          <rect
            x="425"
            y="16"
            width="144"
            height="86"
            rx="12"
            fill="url(#mm-card-bg)"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />

          {/* Top Row Tool Icons */}
          <g>
            {/* 3D Cube Icon */}
            <g transform="translate(438, 26)">
              <polygon points="7,2 13,5 7,8 1,5" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
              <polygon points="1,5 7,8 7,14 1,11" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
              <polygon points="13,5 7,8 7,14 13,11" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
            </g>

            {/* Typography "T" Tool */}
            <text x="469" y="38" fill="#CBD5E1" fontSize="11.5" fontWeight="800" fontFamily="serif">
              T
            </text>

            {/* Eyedropper / Color Picker Icon */}
            <g transform="translate(491, 26)">
              <path
                d="M 10 2 C 11 3 11 4 9 6 L 8 7 L 7 6 L 8 5 C 10 3 9 2 8 2 Z"
                fill="#CBD5E1"
              />
              <path d="M 7 6 L 3 10 L 2 12 L 4 11 L 8 7 Z" fill="#CBD5E1" />
            </g>

            {/* Sliders / Adjustment Equalizer Icon */}
            <g transform="translate(522, 27)" stroke="#CBD5E1" strokeWidth="1.1">
              <line x1="1" y1="3" x2="12" y2="3" />
              <circle cx="4" cy="3" r="1.6" fill="#CBD5E1" />
              <line x1="1" y1="8" x2="12" y2="8" />
              <circle cx="9" cy="8" r="1.6" fill="#CBD5E1" />
            </g>
          </g>

          {/* Full-Width Gradient Bar */}
          <rect
            x="437"
            y="49"
            width="120"
            height="13"
            rx="6.5"
            fill="url(#mm-top-gradient)"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="0.8"
          />

          {/* Dual Slider Controls with Draggable Thumb Knobs */}
          <g>
            {/* Slider 1 */}
            <line x1="437" y1="72" x2="557" y2="72" stroke="#092544" strokeWidth="3" strokeLinecap="round" />
            <line x1="437" y1="72" x2="483" y2="72" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
            <circle cx="483" cy="72" r="4.5" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1.2" />

            {/* Slider 2 */}
            <line x1="437" y1="86" x2="557" y2="86" stroke="#092544" strokeWidth="3" strokeLinecap="round" />
            <line x1="437" y1="86" x2="526" y2="86" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
            <circle cx="526" cy="86" r="4.5" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 04. LEFT LOWER FLOATING PALETTE: "BRAND LOGO" & CONTROLS                  */}
        {/* ========================================================================= */}
        <g className="mm-float-bottom-left" filter="url(#mm-card-shadow)">
          <rect
            x="146"
            y="280"
            width="134"
            height="88"
            rx="12"
            fill="url(#mm-card-bg)"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />

          {/* Mini Gradient Play Prism Mark */}
          <g transform="translate(158, 290) scale(0.44)">
            <path
              d="M 6 10 C 6 3 14 -1 20 3 L 56 24 C 62 28 62 36 56 40 L 20 61 C 14 65 6 61 6 54 Z"
              fill="url(#mm-prism-gradient)"
              fillRule="evenodd"
            />
            <path d="M 18 19 L 45 32 L 18 45 Z" fill="#021429" />
          </g>

          {/* Brand Logo Title */}
          <text
            x="190"
            y="302"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Brand
          </text>
          <text
            x="190"
            y="314"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Logo
          </text>

          {/* Top Lime Slider Bar */}
          <line x1="158" y1="334" x2="268" y2="334" stroke="#092544" strokeWidth="4" strokeLinecap="round" />
          <line x1="158" y1="334" x2="220" y2="334" stroke="#67C84A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="220" cy="334" r="4.5" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1.2" />

          {/* Bottom Cyan Slider Bar */}
          <line x1="158" y1="350" x2="268" y2="350" stroke="#092544" strokeWidth="4" strokeLinecap="round" />
          <line x1="158" y1="350" x2="246" y2="350" stroke="#00D2D4" strokeWidth="4" strokeLinecap="round" />
          <circle cx="246" cy="350" r="4.5" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1.2" />
        </g>

        {/* ========================================================================= */}
        {/* 05. RIGHT LOWER FLOATING PALETTE: COLOR SWATCHES (15 CHIPS)               */}
        {/* ========================================================================= */}
        <g className="mm-float-bottom-right" filter="url(#mm-card-shadow)">
          <rect
            x="535"
            y="225"
            width="140"
            height="96"
            rx="12"
            fill="url(#mm-card-bg)"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />

          {/* 3 Rows x 5 Columns Color Swatches Grid */}
          {swatches.map((color, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const xPos = 547 + col * 23;
            const yPos = 239 + row * 25;
            const isSelected = activeSwatch === idx;

            return (
              <rect
                key={idx}
                x={xPos}
                y={yPos}
                width="17"
                height="17"
                rx="4"
                fill={color}
                stroke={isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.15)'}
                strokeWidth={isSelected ? '2' : '0.8'}
                className="mm-swatch-chip"
                onClick={() => setActiveSwatch(idx)}
              >
                <title>{`Brand Swatch: ${color}`}</title>
              </rect>
            );
          })}
        </g>

        {/* ========================================================================= */}
        {/* 06. LEFT SATELLITE SERVICE BADGES (3 WIDE PILLS, BIGGER TEXT)             */}
        {/* ========================================================================= */}
        <g>
          {/* BADGE 1: GRAPHIC DESIGN */}
          <g
            className="mm-badge-hover"
            transform="translate(24, 65)"
            onClick={() => handleBadgeClick('Graphic Design')}
            onMouseEnter={() => setHoveredBadge('Graphic Design')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="152"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'Graphic Design' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(15, 15)">
              <circle cx="3" cy="18" r="2" fill="#67C84A" />
              <circle cx="17" cy="18" r="2" fill="#67C84A" />
              <path d="M 3 18 Q 10 2 17 18" stroke="#67C84A" strokeWidth="1.4" fill="none" />
              <path d="M 10 5 L 14 11 L 10 16 L 6 11 Z" fill="#67C84A" />
              <circle cx="10" cy="11" r="1" fill="#021429" />
            </g>
            {/* Larger Typography */}
            <text x="50" y="23" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Graphic
            </text>
            <text x="50" y="38" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              design
            </text>
          </g>

          {/* BADGE 2: VIDEO PRODUCTION */}
          <g
            className="mm-badge-hover"
            transform="translate(24, 152)"
            onClick={() => handleBadgeClick('Video Production')}
            onMouseEnter={() => setHoveredBadge('Video Production')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="152"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'Video Production' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(15, 16)">
              <rect x="1" y="6" width="18" height="13" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.4" />
              <line x1="1" y1="6" x2="19" y2="2" stroke="#67C84A" strokeWidth="1.6" />
              <line x1="6" y1="5" x2="9" y2="4" stroke="#67C84A" strokeWidth="1.4" />
              <line x1="12" y1="4" x2="15" y2="3" stroke="#67C84A" strokeWidth="1.4" />
              <polygon points="8,10 13,12.5 8,15" fill="#67C84A" />
            </g>
            {/* Larger Typography */}
            <text x="50" y="23" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Video
            </text>
            <text x="50" y="38" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              production
            </text>
          </g>

          {/* BADGE 3: MULTIMEDIA PRODUCTION */}
          <g
            className="mm-badge-hover"
            transform="translate(24, 240)"
            onClick={() => handleBadgeClick('Multimedia Production')}
            onMouseEnter={() => setHoveredBadge('Multimedia Production')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="152"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'Multimedia Production' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(16, 16)">
              <polygon points="9,2 17,6 9,10 1,6" fill="none" stroke="#67C84A" strokeWidth="1.3" />
              <path d="M 1 9 L 9 13 L 17 9" fill="none" stroke="#67C84A" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M 1 13 L 9 17 L 17 13" fill="none" stroke="#67C84A" strokeWidth="1.3" strokeLinejoin="round" />
            </g>
            {/* Larger Typography (No Overflow!) */}
            <text x="50" y="23" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Multimedia
            </text>
            <text x="50" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              production
            </text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 07. RIGHT SATELLITE SERVICE BADGES (4 WIDE PILLS, BIGGER TEXT, NO OVERFLOW) */}
        {/* ========================================================================= */}
        <g>
          {/* BADGE 1: UX / UI DESIGN */}
          <g
            className="mm-badge-hover"
            transform="translate(676, 42)"
            onClick={() => handleBadgeClick('UX / UI Design')}
            onMouseEnter={() => setHoveredBadge('UX / UI Design')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="158"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'UX / UI Design' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(14, 15)">
              <rect x="1" y="2" width="20" height="14" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.3" />
              <line x1="8" y1="18" x2="14" y2="18" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="11" y1="16" x2="11" y2="18" stroke="#67C84A" strokeWidth="1.3" />
              <text x="11" y="11.5" textAnchor="middle" fill="#67C84A" fontSize="6.5" fontWeight="900" fontFamily="monospace">
                UX/UI
              </text>
            </g>
            {/* Larger Typography */}
            <text x="50" y="23" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              UX / UI
            </text>
            <text x="50" y="38" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              design
            </text>
          </g>

          {/* BADGE 2: ANIMATION & MOTION GRAPHICS */}
          <g
            className="mm-badge-hover"
            transform="translate(676, 125)"
            onClick={() => handleBadgeClick('Animation & Motion Graphics')}
            onMouseEnter={() => setHoveredBadge('Animation & Motion Graphics')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="158"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'Animation & Motion Graphics' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(15, 16)">
              <rect x="1" y="5" width="18" height="13" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.4" />
              <line x1="1" y1="5" x2="19" y2="1" stroke="#67C84A" strokeWidth="1.5" />
              <line x1="4" y1="2" x2="6" y2="1.5" stroke="#67C84A" strokeWidth="1.2" />
              <line x1="10" y1="3.5" x2="12" y2="3" stroke="#67C84A" strokeWidth="1.2" />
              <polygon points="8,9 13,11.5 8,14" fill="#67C84A" />
            </g>
            {/* Larger Typography (No Overflow!) */}
            <text x="50" y="22" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Animation &amp;
            </text>
            <text x="50" y="37" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              motion graphics
            </text>
          </g>

          {/* BADGE 3: CREATIVE CONTENT */}
          <g
            className="mm-badge-hover"
            transform="translate(676, 208)"
            onClick={() => handleBadgeClick('Creative Content')}
            onMouseEnter={() => setHoveredBadge('Creative Content')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="158"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'Creative Content' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(16, 17)">
              <polygon points="9,2 17,6 9,10 1,6" fill="none" stroke="#67C84A" strokeWidth="1.3" />
              <path d="M 1 9 L 9 13 L 17 9" fill="none" stroke="#67C84A" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M 1 13 L 9 17 L 17 13" fill="none" stroke="#67C84A" strokeWidth="1.3" strokeLinejoin="round" />
            </g>
            {/* Larger Typography */}
            <text x="50" y="23" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Creative
            </text>
            <text x="50" y="38" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              content
            </text>
          </g>

          {/* BADGE 4: BRAND & VISUAL IDENTITY */}
          <g
            className="mm-badge-hover"
            transform="translate(676, 291)"
            onClick={() => handleBadgeClick('Brand & Visual Identity')}
            onMouseEnter={() => setHoveredBadge('Brand & Visual Identity')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <rect
              x="0"
              y="0"
              width="158"
              height="50"
              rx="15"
              fill="#021429"
              stroke={hoveredBadge === 'Brand & Visual Identity' ? '#67C84A' : '#00D2D4'}
              strokeWidth="1.5"
            />
            {/* Perfectly Centered Lime Icon Box */}
            <rect x="8" y="8" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.14)" stroke="#67C84A" strokeWidth="1.4" />
            <g transform="translate(15, 15)">
              <path
                d="M 2 9 L 7 9 L 14 5 L 14 17 L 7 13 L 2 13 Z"
                fill="none"
                stroke="#67C84A"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path d="M 7 13 V 17 C 7 17.5 7.5 18 8 18 H 9" fill="none" stroke="#67C84A" strokeWidth="1.3" />
              <path d="M 16 8 C 17.5 9.5 17.5 12.5 16 14" fill="none" stroke="#67C84A" strokeWidth="1.3" strokeLinecap="round" />
            </g>
            {/* Larger Typography (No Overflow!) */}
            <text x="50" y="22" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              Brand &amp;
            </text>
            <text x="50" y="37" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              visual identity
            </text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 08. BOTTOM CENTER NODE: "CREATIVE ASSETS" (WITH EXTRA VERTICAL CLEARANCE) */}
        {/* ========================================================================= */}
        <g>
          {/* Glowing Radial Halo around Nodal Dot */}
          <circle cx="290" cy="405" r="11" fill="rgba(0, 210, 212, 0.28)" />
          {/* Cyan Nodal Anchor Dot */}
          <circle cx="290" cy="405" r="5.5" fill="#00D2D4" className="mm-node-pulse" />

          {/* Big Bold Label Text */}
          <text
            x="310"
            y="430"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.5px"
          >
            Creative assets
          </text>
        </g>
      </svg>
    </div>
  );
};

export default MultimediaMainHeroGraphic;
