import React from 'react';

interface MotionGraphicsHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * MotionGraphicsHeroGraphic
 *
 * Professional Motion Graphics Studio & Production Workstation.
 *
 * Core Architecture & Visual Elements:
 * 1. Top Control Header: Studio identity pill, live recording indicator & 4K UHD project metadata.
 * 2. Left Card (Asset Preview): Authentic HexaLearn Brand Mark emblem (/hexalearn-favicon.png)
 *    with motion tracking rings, vector coordinates & anchor nodes.
 * 3. Center Canvas (Main Viewport): Kinetic typography ("MOVE IDEAS.") with 4K UHD timecode,
 *    focus crop brackets, playhead trigger & visual storytelling tags.
 * 4. Right Card (Graph Editor): Real-world Bézier Velocity Curve editor with tangent control handles,
 *    keyframe interpolation & peak velocity readout (2400 px/s).
 * 5. Bottom Timeline Dock (Real Motion Tools):
 *    - Full Transport Bar: Play, Pause, Skip, Loop, Active Selection Tool, Pen Tool, Keyframe Diamond, Graph Toggle.
 *    - Master Timecode & 60 FPS Badge.
 *    - Timeline Ruler with authentic time intervals (00:00 to 00:12).
 *    - 4 Real Tool Layers:
 *      * Layer 1: [T] Kinetic Typography (with Eye, Lock, 3D switches + lime keyframe clips)
 *      * Layer 2: [⬡] HexaLearn Brand Mark (with 3D switch active + cyan keyframe clips)
 *      * Layer 3: [✨] VFX & Particles (with emerald multi-clip keyframe bars)
 *      * Layer 4: [🎥] Camera 3D & Easing (with Bézier interpolation markers)
 *    - Smooth animated Playhead Scrubber needle with cyan time flag.
 */
export const MotionGraphicsHeroGraphic: React.FC<MotionGraphicsHeroGraphicProps> = ({
  className = '',
  style
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const logoHref = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`motion-graphics-hero-graphic-root ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="HexaLearn Motion Graphics Studio Workstation and Professional Animation Timeline"
      role="img"
    >
      <style>{`
        @keyframes mgPlayheadScan {
          0% {
            transform: translateX(0px);
          }
          100% {
            transform: translateX(430px);
          }
        }

        @keyframes mgFloatCardLeft {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes mgFloatCardRight {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(5px);
          }
        }

        @keyframes mgLiveRecBlink {
          0%, 100% {
            opacity: 1;
            filter: drop-shadow(0 0 6px #EF4444);
          }
          50% {
            opacity: 0.3;
            filter: drop-shadow(0 0 1px #EF4444);
          }
        }

        @keyframes mgPlayPulse {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 6px rgba(103, 200, 74, 0.4));
          }
          50% {
            transform: scale(1.08);
            filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.8));
          }
        }

        @keyframes mgCurveDash {
          0% {
            stroke-dashoffset: 40;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        .mg-playhead-sweep {
          animation: mgPlayheadScan 8s linear infinite;
        }

        .mg-float-left {
          animation: mgFloatCardLeft 5s ease-in-out infinite;
        }

        .mg-float-right {
          animation: mgFloatCardRight 5.4s ease-in-out infinite 0.5s;
        }

        .mg-rec-dot {
          animation: mgLiveRecBlink 1.8s ease-in-out infinite;
        }

        .mg-play-btn {
          transform-box: fill-box;
          transform-origin: center;
          animation: mgPlayPulse 3s ease-in-out infinite;
        }

        .mg-curve-flow {
          stroke-dasharray: 6 6;
          animation: mgCurveDash 3s linear infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 740 470"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
      >
        <defs>
          {/* Main Deep Space Canvas Gradient */}
          <linearGradient id="mg-canvas-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#040916" />
            <stop offset="50%" stopColor="#07142a" />
            <stop offset="100%" stopColor="#030814" />
          </linearGradient>

          {/* Panel Glass Dark Gradient */}
          <linearGradient id="mg-panel-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a1932" />
            <stop offset="100%" stopColor="#061124" />
          </linearGradient>

          {/* Vibrant Green Typography Gradient */}
          <linearGradient id="mg-green-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          {/* Cyan to Green Tool Stroke Gradient */}
          <linearGradient id="mg-cyan-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Background Ambient Glows */}
          <radialGradient id="mg-glow-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.22)" />
            <stop offset="50%" stopColor="rgba(103, 200, 74, 0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Card Drop Shadow */}
          <filter id="mg-card-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000000" floodOpacity="0.55" />
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="rgba(0, 210, 212, 0.2)" />
          </filter>
        </defs>

        {/* Ambient Radial Lighting in Background */}
        <ellipse cx="370" cy="180" rx="260" ry="160" fill="url(#mg-glow-aura)" />
        <circle cx="100" cy="150" r="110" fill="rgba(0, 210, 212, 0.08)" filter="blur(35px)" />
        <circle cx="640" cy="150" r="110" fill="rgba(103, 200, 74, 0.08)" filter="blur(35px)" />

        {/* Technical Coordinate Background Grid Lines */}
        <g stroke="rgba(255, 255, 255, 0.03)" strokeWidth="0.8">
          {[60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660].map((xVal, i) => (
            <line key={`v-${i}`} x1={xVal} y1="20" x2={xVal} y2="450" />
          ))}
          {[60, 120, 180, 240, 300, 360, 420].map((yVal, i) => (
            <line key={`h-${i}`} x1="20" y1={yVal} x2="720" y2={yVal} />
          ))}
        </g>

        {/* ========================================================================= */}
        {/* 01. TOP CONTROL HEADER BAR                                                */}
        {/* ========================================================================= */}
        <g>
          {/* Studio Identity Pill */}
          <rect
            x="28"
            y="22"
            width="196"
            height="26"
            rx="13"
            fill="#081832"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />
          {/* Live Recording Dot */}
          <circle cx="43" cy="35" r="4" fill="#EF4444" className="mg-rec-dot" />
          <text
            x="56"
            y="39"
            fill="#E2E8F0"
            fontSize="10"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="1px"
          >
            MOTION DESIGN STUDIO
          </text>

          {/* Center Engine Indicator */}
          <text
            x="370"
            y="39"
            textAnchor="middle"
            fill="#64748B"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.8px"
          >
            HEXALEARN REAL-TIME GRAPHICS ENGINE
          </text>

          {/* Right Project Status */}
          <text
            x="712"
            y="39"
            textAnchor="end"
            fill="#00D2D4"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.8px"
          >
            COMP 01 · 4K UHD 60FPS
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 02. LEFT CARD: HEXALEARN BRAND LOGO ASSET PREVIEW                         */}
        {/* ========================================================================= */}
        <g className="mg-float-left" filter="url(#mg-card-shadow)">
          <rect
            x="28"
            y="62"
            width="144"
            height="180"
            rx="14"
            fill="url(#mg-panel-bg)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Card Header */}
          <text
            x="40"
            y="80"
            fill="#00D2D4"
            fontSize="9"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.8px"
          >
            VECTOR ASSET
          </text>
          <text
            x="160"
            y="80"
            textAnchor="end"
            fill="#64748B"
            fontSize="8"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            LOGO.SVG
          </text>
          <line x1="28" y1="88" x2="172" y2="88" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Motion Tracking Target Rings & Symmetrical Reticle Brackets */}
          <g transform="translate(100, 136)">
            {/* Concentric Guide Circles */}
            <circle cx="0" cy="0" r="42" stroke="rgba(0, 210, 212, 0.22)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
            <circle cx="0" cy="0" r="32" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" fill="none" />
            <circle cx="0" cy="0" r="20" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" strokeDasharray="2 3" fill="none" />

            {/* 4 Cardinal Crosshair Precision Ticks */}
            <line x1="0" y1="-46" x2="0" y2="-38" stroke="#00D2D4" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="0" y2="46" stroke="#00D2D4" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="-46" y1="0" x2="-38" y2="0" stroke="#00D2D4" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="38" y1="0" x2="46" y2="0" stroke="#00D2D4" strokeWidth="1.2" strokeLinecap="round" />

            {/* Symmetrical 90° Corner Framing Brackets (Accurately Framed & Aligned) */}
            {/* Top-Left Bracket */}
            <path d="M -26 -34 L -34 -34 L -34 -26" stroke="#00D2D4" strokeWidth="1.6" strokeLinecap="square" fill="none" />
            {/* Top-Right Bracket */}
            <path d="M 26 -34 L 34 -34 L 34 -26" stroke="#00D2D4" strokeWidth="1.6" strokeLinecap="square" fill="none" />
            {/* Bottom-Left Bracket */}
            <path d="M -26 34 L -34 34 L -34 26" stroke="#00D2D4" strokeWidth="1.6" strokeLinecap="square" fill="none" />
            {/* Bottom-Right Bracket */}
            <path d="M 26 34 L 34 34 L 34 26" stroke="#00D2D4" strokeWidth="1.6" strokeLinecap="square" fill="none" />
          </g>

          {/* Authentic HexaLearn Brand Favicon Logo Emblem */}
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="75"
            y="111"
            width="50"
            height="50"
            preserveAspectRatio="xMidYMid meet"
            style={{
              filter: 'drop-shadow(0 4px 14px rgba(0, 210, 212, 0.45)) drop-shadow(0 2px 6px rgba(103, 200, 74, 0.35))'
            }}
          />

          {/* Asset Metadata Footer */}
          <line x1="28" y1="188" x2="172" y2="188" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
          <text x="40" y="204" fill="#94A3B8" fontSize="8.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Anchor: <tspan fill="#ffffff">X:100 Y:136</tspan>
          </text>
          <text x="40" y="218" fill="#67C84A" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Scale: <tspan fill="#ffffff">100%</tspan> · Ease In/Out
          </text>
          {/* Keyframe Progress Accent */}
          <rect x="40" y="226" width="60" height="3" rx="1.5" fill="#00D2D4" />
          <rect x="104" y="226" width="56" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.15)" />
        </g>

        {/* ========================================================================= */}
        {/* 03. CENTER VIEWPORT: MAIN STAGE & KINETIC TYPOGRAPHY                      */}
        {/* ========================================================================= */}
        <g filter="url(#mg-card-shadow)">
          {/* Viewport Chassis */}
          <rect
            x="184"
            y="62"
            width="372"
            height="180"
            rx="14"
            fill="#07142a"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* Titlebar Window Dots */}
          <circle cx="200" cy="76" r="3" fill="#FF5F56" />
          <circle cx="210" cy="76" r="3" fill="#FFBD2E" />
          <circle cx="220" cy="76" r="3" fill="#27C93F" />

          {/* Current Frame Readout */}
          <text
            x="542"
            y="79"
            textAnchor="end"
            fill="#00D2D4"
            fontSize="9"
            fontWeight="800"
            fontFamily="monospace"
            letterSpacing="0.8px"
          >
            FRAME 024 / 060
          </text>
          <line x1="184" y1="88" x2="556" y2="88" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Kinetic Headline Typography */}
          <text
            x="208"
            y="132"
            fill="#ffffff"
            fontSize="38"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="-1.5px"
          >
            MOVE
          </text>
          <text
            x="208"
            y="172"
            fill="url(#mg-green-grad)"
            fontSize="38"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="-1.5px"
          >
            IDEAS.
          </text>

          {/* Accent Color Key Bars */}
          <rect x="208" y="186" width="90" height="4" rx="2" fill="#67C84A" />
          <rect x="304" y="186" width="45" height="4" rx="2" fill="#00D2D4" />
          <rect x="355" y="186" width="30" height="4" rx="2" fill="#334155" />

          {/* Subtitle Eyebrow */}
          <text
            x="208"
            y="208"
            fill="#CBD5E1"
            fontSize="10"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="1.2px"
          >
            DYNAMIC MOTION &amp; VISUAL STORYTELLING
          </text>

          {/* Production Crop Framing Brackets */}
          <path d="M 526 102 L 542 102 L 542 118" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 526 220 L 542 220 L 542 204" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Center Play Button Floating Accent */}
          <g className="mg-play-btn">
            <circle cx="496" cy="154" r="18" fill="rgba(103, 200, 74, 0.14)" />
            <circle cx="496" cy="154" r="12" fill="url(#mg-green-grad)" />
            <polygon points="493,148 502,154 493,160" fill="#000c22" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 04. RIGHT CARD: BÉZIER GRAPH VELOCITY EDITOR                              */}
        {/* ========================================================================= */}
        <g className="mg-float-right" filter="url(#mg-card-shadow)">
          <rect
            x="568"
            y="62"
            width="144"
            height="180"
            rx="14"
            fill="url(#mg-panel-bg)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Header */}
          <text
            x="580"
            y="80"
            fill="#00D2D4"
            fontSize="9"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.8px"
          >
            GRAPH EDITOR
          </text>
          <text
            x="700"
            y="80"
            textAnchor="end"
            fill="#64748B"
            fontSize="8"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            VELOCITY
          </text>
          <line x1="568" y1="88" x2="712" y2="88" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Graph Coordinate Grid Lines */}
          <line x1="580" y1="110" x2="700" y2="110" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
          <line x1="580" y1="135" x2="700" y2="135" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
          <line x1="580" y1="160" x2="700" y2="160" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

          {/* Velocity Bézier Easing Curves */}
          {/* Curve 1: Primary Velocity Curve in Cyan */}
          <path
            d="M 584 175 C 600 175 615 105 640 105 S 675 175 698 175"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="mg-curve-flow"
          />
          {/* Curve 2: Secondary Acceleration Curve in Lime */}
          <path
            d="M 584 175 C 608 175 625 125 648 125 S 680 175 698 175"
            fill="none"
            stroke="#67C84A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />

          {/* Tangent Easing Control Handles at Peak */}
          <circle cx="584" cy="175" r="3.5" fill="#00D2D4" />
          <circle cx="640" cy="105" r="4.5" fill="#67C84A" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="620" y1="105" x2="660" y2="105" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.8" />
          <circle cx="620" cy="105" r="2.5" fill="#ffffff" />
          <circle cx="660" cy="105" r="2.5" fill="#ffffff" />
          <circle cx="698" cy="175" r="3.5" fill="#00D2D4" />

          {/* Graph Footer Stats */}
          <line x1="568" y1="188" x2="712" y2="188" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
          <text x="580" y="204" fill="#94A3B8" fontSize="8.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Peak: <tspan fill="#ffffff">2,400 px/s</tspan>
          </text>
          <text x="580" y="218" fill="#67C84A" fontSize="8.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Ease: <tspan fill="#ffffff">85% In · 85% Out</tspan>
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 05. BOTTOM DOCK: REAL-WORLD MOTION GRAPHICS TIMELINE & TOOL PALETTE        */}
        {/* ========================================================================= */}
        <g filter="url(#mg-card-shadow)">
          {/* Main Timeline Outer Chassis */}
          <rect
            x="28"
            y="254"
            width="684"
            height="198"
            rx="16"
            fill="#081832"
            stroke="rgba(0, 210, 212, 0.4)"
            strokeWidth="1.4"
          />

          {/* ----------------- ROW 1: TRANSPORT & TOOL PALETTE ----------------- */}
          {/* Skip Start ⏮ */}
          <path d="M 42 268 L 42 278 M 42 273 L 48 268 L 48 278 Z" stroke="#94A3B8" strokeWidth="1.2" fill="#94A3B8" />

          {/* Master Play Button ▶ */}
          <circle cx="64" cy="273" r="9" fill="#67C84A" />
          <polygon points="62,269 68,273 62,277" fill="#040916" />

          {/* Skip End ⏭ */}
          <path d="M 84 268 L 84 278 M 84 273 L 78 268 L 78 278 Z" stroke="#94A3B8" strokeWidth="1.2" fill="#94A3B8" />

          {/* Loop Icon 🔁 */}
          <path d="M 95 270 H 105 V 275 L 109 275 L 104 280 L 99 275 L 103 275 V 272 H 95 Z" fill="#00D2D4" />

          {/* Separator */}
          <line x1="116" y1="264" x2="116" y2="282" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />

          {/* Tool Palette Buttons */}
          {/* Tool 1: Selection Pointer (Active Cyan) */}
          <rect x="124" y="263" width="20" height="20" rx="4" fill="#00D2D4" />
          <path d="M 130 267 L 130 276 L 133 273 L 136 278 L 138 277 L 135 272 L 139 272 Z" fill="#040916" />

          {/* Tool 2: Pen Tool ✒ */}
          <rect x="148" y="263" width="20" height="20" rx="4" fill="#0a1930" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path d="M 155 275 L 160 270 C 161 269 162 271 161 272 L 157 277 Z" stroke="#CBD5E1" strokeWidth="1.2" fill="none" />

          {/* Tool 3: Keyframe Interpolation Tool ◆ */}
          <rect x="172" y="263" width="20" height="20" rx="4" fill="#0a1930" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <polygon points="182,267 186,273 182,279 178,273" fill="#67C84A" />

          {/* Tool 4: Graph Editor Toggle 📈 */}
          <rect x="196" y="263" width="20" height="20" rx="4" fill="#0a1930" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path d="M 201 277 Q 206 267 210 273 T 215 268" stroke="#38BDF8" strokeWidth="1.4" fill="none" />

          {/* Tool 5: Magnet Snapping 🧲 */}
          <rect x="220" y="263" width="20" height="20" rx="4" fill="#0a1930" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path d="M 226 268 V 273 C 226 276 234 276 234 273 V 268" stroke="#CBD5E1" strokeWidth="1.4" fill="none" />

          {/* Current Timecode Display (Digital Clock) */}
          <rect x="546" y="263" width="100" height="20" rx="4" fill="#061226" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
          <text
            x="596"
            y="277"
            textAnchor="middle"
            fill="#00E5FF"
            fontSize="10"
            fontWeight="800"
            fontFamily="monospace"
            letterSpacing="0.8px"
          >
            00:02:14:18
          </text>

          {/* FPS Badge */}
          <rect x="654" y="263" width="46" height="20" rx="4" fill="#061226" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1" />
          <text
            x="677"
            y="277"
            textAnchor="middle"
            fill="#67C84A"
            fontSize="9"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            60 FPS
          </text>

          {/* ----------------- ROW 2: TIMELINE RULER & HEADERS ----------------- */}
          <line x1="28" y1="290" x2="712" y2="290" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Column 1 Header: Layer Name */}
          <text x="40" y="305" fill="#94A3B8" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
            LAYER NAME
          </text>

          {/* Column 2 Header: Switches */}
          <text x="186" y="305" fill="#64748B" fontSize="8" fontWeight="700" fontFamily="Inter, sans-serif" letterSpacing="1px">
            👁 🔒 3D
          </text>

          {/* Column Separator Line */}
          <line x1="234" y1="290" x2="234" y2="442" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Column 3: Timeline Timecode Interval Labels & Ruler */}
          <line x1="238" y1="308" x2="702" y2="308" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
          {[
            { label: '00:00', x: 250 },
            { label: '00:02', x: 324 },
            { label: '00:04', x: 398 },
            { label: '00:06', x: 472 },
            { label: '00:08', x: 546 },
            { label: '00:10', x: 620 },
            { label: '00:12', x: 694 }
          ].map((item, idx) => (
            <g key={idx}>
              <line x1={item.x} y1="304" x2={item.x} y2="308" stroke="#64748B" strokeWidth="1" />
              <text x={item.x} y="302" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="600" fontFamily="monospace">
                {item.label}
              </text>
            </g>
          ))}

          {/* ----------------- ROW 3: REAL TOOL LAYER TRACKS ----------------- */}
          {/* LAYER 01: Kinetic Typography */}
          <g transform="translate(0, 316)">
            {/* Layer Icon + Label */}
            <rect x="40" y="2" width="13" height="13" rx="3" fill="#0284C7" />
            <text x="46.5" y="12" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="800">T</text>
            <text x="58" y="12" fill="#E2E8F0" fontSize="8.8" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Kinetic Typography
            </text>

            {/* Switches: Eye (Active), Lock, 3D */}
            <circle cx="190" cy="8.5" r="3.2" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="190" cy="8.5" r="1.3" fill="#67C84A" />
            <rect x="202" y="5.5" width="7" height="6" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />
            <rect x="216" y="5.5" width="8" height="6.5" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />

            {/* Track Background Slot */}
            <rect x="242" y="3" width="460" height="11" rx="4" fill="#051022" />
            {/* Clip Block 1: Vibrant Green */}
            <rect x="250" y="3" width="194" height="11" rx="4" fill="#67C84A" />
            {/* Diamond Keyframes */}
            <polygon points="258,8.5 261,5 264,8.5 261,12" fill="#FFFFFF" />
            <polygon points="360,8.5 363,5 366,8.5 363,12" fill="#FFFFFF" />
            <polygon points="440,8.5 443,5 446,8.5 443,12" fill="#FFFFFF" />
            {/* Clip Block 2: Electric Cyan */}
            <rect x="452" y="3" width="180" height="11" rx="4" fill="#00D2D4" />
            <polygon points="562,8.5 565,5 568,8.5 565,12" fill="#FFFFFF" />
          </g>

          {/* LAYER 02: HexaLearn Brand Mark */}
          <g transform="translate(0, 344)">
            {/* Layer Icon + Label */}
            <rect x="40" y="2" width="13" height="13" rx="3" fill="#00D2D4" />
            <polygon points="46.5,4 49.5,6.5 49.5,10.5 46.5,13 43.5,10.5 43.5,6.5" fill="#000c22" />
            <text x="58" y="12" fill="#E2E8F0" fontSize="8.8" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              HexaLearn Brand Mark
            </text>

            {/* Switches: Eye (Active), Lock, 3D (Active Cyan Cube) */}
            <circle cx="190" cy="8.5" r="3.2" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="190" cy="8.5" r="1.3" fill="#67C84A" />
            <rect x="202" y="5.5" width="7" height="6" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />
            <rect x="216" y="5.5" width="8" height="6.5" rx="1" stroke="#00D2D4" strokeWidth="1.2" fill="rgba(0, 210, 212, 0.25)" />

            {/* Track Background Slot */}
            <rect x="242" y="3" width="460" height="11" rx="4" fill="#051022" />
            {/* Clip Block in Cyan */}
            <rect x="290" y="3" width="340" height="11" rx="4" fill="#00D2D4" />
            {/* Diamond Keyframes */}
            <polygon points="298,8.5 301,5 304,8.5 301,12" fill="#FBBF24" />
            <polygon points="430,8.5 433,5 436,8.5 433,12" fill="#FFFFFF" />
            <polygon points="620,8.5 623,5 626,8.5 623,12" fill="#FFFFFF" />
          </g>

          {/* LAYER 03: VFX & Particle Simulation */}
          <g transform="translate(0, 372)">
            {/* Layer Icon + Label */}
            <rect x="40" y="2" width="13" height="13" rx="3" fill="#67C84A" />
            <text x="46.5" y="12" textAnchor="middle" fill="#000c22" fontSize="8.5" fontWeight="800">✨</text>
            <text x="58" y="12" fill="#E2E8F0" fontSize="8.8" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              VFX &amp; Particles
            </text>

            {/* Switches */}
            <circle cx="190" cy="8.5" r="3.2" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="190" cy="8.5" r="1.3" fill="#67C84A" />
            <rect x="202" y="5.5" width="7" height="6" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />
            <rect x="216" y="5.5" width="8" height="6.5" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />

            {/* Track Background Slot */}
            <rect x="242" y="3" width="460" height="11" rx="4" fill="#051022" />
            {/* Clip Block 1: Emerald */}
            <rect x="260" y="3" width="150" height="11" rx="4" fill="#10B981" />
            <polygon points="310,8.5 313,5 316,8.5 313,12" fill="#FFFFFF" />
            {/* Clip Block 2: Vibrant Lime */}
            <rect x="420" y="3" width="260" height="11" rx="4" fill="#67C84A" />
            <polygon points="520,8.5 523,5 526,8.5 523,12" fill="#FFFFFF" />
            <polygon points="670,8.5 673,5 676,8.5 673,12" fill="#FBBF24" />
          </g>

          {/* LAYER 04: Camera 3D & Easing */}
          <g transform="translate(0, 400)">
            {/* Layer Icon + Label */}
            <rect x="40" y="2" width="13" height="13" rx="3" fill="#6366F1" />
            <text x="46.5" y="12" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">🎥</text>
            <text x="58" y="12" fill="#E2E8F0" fontSize="8.8" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Camera 3D &amp; Easing
            </text>

            {/* Switches: Eye, Lock (Active), 3D (Active) */}
            <circle cx="190" cy="8.5" r="3.2" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="190" cy="8.5" r="1.3" fill="#67C84A" />
            <rect x="202" y="5.5" width="7" height="6" rx="1" stroke="#67C84A" strokeWidth="1" fill="#67C84A" />
            <rect x="216" y="5.5" width="8" height="6.5" rx="1" stroke="#00D2D4" strokeWidth="1.2" fill="rgba(0, 210, 212, 0.25)" />

            {/* Track Background Slot */}
            <rect x="242" y="3" width="460" height="11" rx="4" fill="#051022" />
            {/* Deep Blue/Cyan Camera Track Bar */}
            <rect x="242" y="3" width="440" height="11" rx="4" fill="#0284C7" />
            {/* Camera Keyframes */}
            <polygon points="340,8.5 343,5 346,8.5 343,12" fill="#00E5FF" />
            <polygon points="540,8.5 543,5 546,8.5 543,12" fill="#00E5FF" />
          </g>

          {/* ----------------- ANIMATED PLAYHEAD SCRUBBER NEEDLE ----------------- */}
          <g className="mg-playhead-sweep">
            {/* Scrubber Top Indicator Flag */}
            <polygon points="248,296 260,296 260,307 254,313 248,307" fill="#00E5FF" />
            <text x="254" y="305" textAnchor="middle" fill="#040916" fontSize="6.5" fontWeight="900" fontFamily="monospace">
              ▼
            </text>
            {/* Scrubber Vertical Needle Line */}
            <line
              x1="254"
              y1="313"
              x2="254"
              y2="426"
              stroke="#00E5FF"
              strokeWidth="1.8"
              style={{ filter: 'drop-shadow(0 0 5px #00E5FF)' }}
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default MotionGraphicsHeroGraphic;
