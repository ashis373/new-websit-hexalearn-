import React from 'react';

interface CorporateVideoHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * CorporateVideoHeroGraphic
 *
 * Professional Corporate Video Editing & Post-Production Studio Workstation.
 *
 * Redesigned enhancements:
 * 1. Single unified outer frame (removed redundant double-borders and corner gaps).
 * 2. Cyan & white glowing animated playhead scrubber (removed out-of-place red marker).
 * 3. Premium redesigned Lightbulb ideation icon (glass dome, coiled filament, screw base, radiant rays).
 * 4. High-end Production Clapperboard (with SCENE, TAKE, ROLL, FPS 60, HEXALEARN STUDIO metadata)
 *    and Cinema Prime Lens (50mm T1.5 with knurled follow-focus gear teeth and optical multi-coating reflections).
 * 5. Smooth multi-element animations:
 *    - Playhead timeline sweep & live timecode scrubber.
 *    - Dynamic dancing audio waveform bars.
 *    - Neon cityscape wireframe breathing glow.
 *    - Central Play button halo pulse.
 *    - Radiant ideation lightbulb flare.
 */
export const CorporateVideoHeroGraphic: React.FC<CorporateVideoHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`cv-hero-graphic ${className}`}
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
      aria-label="HexaLearn Corporate Video Editing and Post-Production Studio Workstation"
      role="img"
    >
      <style>{`
        .cv-hero-graphic {
          aspect-ratio: 1.58 / 1;
          overflow: hidden;
          border-radius: 20px;
       
          box-shadow: 0 24px 65px rgba(0, 18, 56, 0.55);
        }

        .cv-hero-graphic svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .cv-pulse {
          animation: cvPulse 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .cv-play {
          animation: cvPlay 2.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .cv-wave {
          animation: cvWave 1.4s ease-in-out infinite alternate;
          transform-box: fill-box;
          transform-origin: bottom;
        }

        .cv-glow {
          filter: drop-shadow(0 0 6px rgba(0, 210, 212, 0.55));
        }

        .cv-playhead-sweep {
          animation: cvPlayheadScan 7s linear infinite;
        }

        .cv-bulb-glow {
          animation: cvBulbRadiance 3s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .cv-city-glow {
          animation: cvCityPulse 4s ease-in-out infinite;
        }

        @keyframes cvPlayheadScan {
          0% {
            transform: translateX(0px);
          }
          100% {
            transform: translateX(180px);
          }
        }

        @keyframes cvPulse {
          0%, 100% { opacity: 0.65; transform: scale(0.97); }
          50% { opacity: 1; transform: scale(1.03); }
        }

        @keyframes cvPlay {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 6px rgba(103, 200, 74, 0.4));
          }
          50% {
            transform: scale(1.08);
            filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.8));
          }
        }

        @keyframes cvWave {
          0% { transform: scaleY(0.35); opacity: 0.65; }
          100% { transform: scaleY(1); opacity: 1; }
        }

        @keyframes cvBulbRadiance {
          0%, 100% {
            filter: drop-shadow(0 0 4px #67C84A);
            opacity: 0.85;
          }
          50% {
            filter: drop-shadow(0 0 10px #FBBF24);
            opacity: 1;
          }
        }

        @keyframes cvCityPulse {
          0%, 100% {
            filter: drop-shadow(0 0 4px rgba(0, 210, 212, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(103, 200, 74, 0.5));
          }
        }

        @media (max-width: 640px) {
          .cv-hero-graphic {
            border-radius: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cv-hero-graphic *,
          .cv-hero-graphic *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 740 468"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Corporate Video Editing and Post-Production Studio Graphic"
      >
        <defs>
          {/* Main Dark Monitor Glass Gradient */}
          <linearGradient id="cv-screen-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#03162C" />
            <stop offset="100%" stopColor="#010C1A" />
          </linearGradient>

          {/* Cityscape Glowing Gradient */}
          <linearGradient id="cv-city-glow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Card Glass Gradient */}
          <linearGradient id="cv-card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031830" />
            <stop offset="100%" stopColor="#010E1E" />
          </linearGradient>

          {/* Lens Optical Reflection Gradient */}
          <radialGradient id="cv-lens-coating" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.45)" />
            <stop offset="50%" stopColor="rgba(103, 200, 74, 0.25)" />
            <stop offset="100%" stopColor="#021428" />
          </radialGradient>

          {/* Neon Drop Shadow Filter */}
          <filter id="cv-neon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#00D2D4" floodOpacity="0.45" />
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000000" floodOpacity="0.5" />
          </filter>

          {/* Soft Drop Shadow for Monitor */}
          <filter id="cv-monitor-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.65" />
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="rgba(0, 210, 212, 0.25)" />
          </filter>

          {/* Technical Dot Grid */}
          <pattern id="cv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#8BAFCB" opacity=".12" />
          </pattern>
        </defs>

        {/* Technical Coordinate Background Grid Lines */}
        <rect width="740" height="468" fill="url(#cv-grid)" opacity=".38" />

        {/* Ambient Radial Lights */}
        <ellipse cx="370" cy="160" rx="250" ry="130" fill="rgba(0, 210, 212, 0.08)" filter="blur(40px)" />
        <ellipse cx="110" cy="190" rx="130" ry="110" fill="rgba(103, 200, 74, 0.06)" filter="blur(35px)" />
        <ellipse cx="630" cy="190" rx="130" ry="110" fill="rgba(0, 210, 212, 0.06)" filter="blur(35px)" />

        {/* Single Unified Outer Enclosure Frame (Seamless, No Double-Borders) */}
        {/* <rect
          x="1.5"
          y="1.5"
          width="737"
          height="465"
          rx="19"
          fill="none"
          stroke="#00D2D4"
          strokeWidth="1.8"
          strokeOpacity="0.85"
        /> */}

        {/* ========================================================================= */}
        {/* 01. TOP HEADER CAPSULE: TITLE & SEAMLESS CIRCUIT EXTENSIONS               */}
        {/* ========================================================================= */}
        <g>
          {/* Horizontal Circuit Traces extending from pill to outer edge seamlessly */}
          <line x1="2" y1="36" x2="152" y2="36" stroke="#00D2D4" strokeWidth="1.4" strokeOpacity="0.75" />
          <circle cx="152" cy="36" r="2.5" fill="#00D2D4" />

          <line x1="588" y1="36" x2="738" y2="36" stroke="#00D2D4" strokeWidth="1.4" strokeOpacity="0.75" />
          <circle cx="588" cy="36" r="2.5" fill="#00D2D4" />

          {/* Central Header Stadium Pill */}
          <rect
            x="152"
            y="21"
            width="436"
            height="30"
            rx="15"
            fill="#02142B"
            stroke="#00D2D4"
            strokeWidth="1.6"
            className="cv-glow"
          />

          {/* Play Badge Icon (Lime Circle with Play Triangle) */}
          <circle cx="170" cy="36" r="9.5" fill="#02142B" stroke="#67C84A" strokeWidth="1.8" />
          <polygon points="168,31.5 175,36 168,40.5" fill="#67C84A" />

          {/* Title Header Text */}
          <text
            x="188"
            y="40"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.8px"
          >
            CORPORATE VIDEO EDITING &amp; POST-PRODUCTION
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 02. LEFT COLUMN: PRE-PRODUCTION WORKFLOW PIPELINE (3 CHEVRON CARDS)       */}
        {/* ========================================================================= */}
        <g>
          {/* CARD 1: CONCEPT & SCRIPTING (With Redesigned Glowing Ideation Lightbulb) */}
          <g filter="url(#cv-neon-glow)">
            <path
              d="M 36 74 H 166 L 180 101 L 166 128 H 36 Q 30 128 30 122 V 80 Q 30 74 36 74 Z"
              fill="url(#cv-card-bg)"
              stroke="#00D2D4"
              strokeWidth="1.4"
            />

            {/* Redesigned Glowing Ideation Lightbulb */}
            <g transform="translate(54, 91)" className="cv-bulb-glow">
              {/* Outer Radiant Glow Aura */}
              <circle cx="10" cy="10" r="13" fill="rgba(103, 200, 74, 0.12)" />

              {/* Radiant Light Rays */}
              <line x1="10" y1="-3" x2="10" y2="0" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="1" y1="1" x2="3.5" y2="3.5" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="19" y1="1" x2="16.5" y2="3.5" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="-3" y1="10" x2="0" y2="10" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="23" y1="10" x2="20" y2="10" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />

              {/* Bulb Glass Teardrop Dome */}
              <path
                d="M 2 10 C 2 5.5 5.5 2 10 2 C 14.5 2 18 5.5 18 10 C 18 13.5 16 16.5 15 18 H 5 C 4 16.5 2 13.5 2 10 Z"
                fill="rgba(103, 200, 74, 0.15)"
                stroke="#67C84A"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />

              {/* Coiled Glowing Filament */}
              <path
                d="M 7 18 V 11 Q 10 6 13 11 V 18"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <circle cx="10" cy="8.5" r="1.5" fill="#FBBF24" />

              {/* Screw Base Metal Threads */}
              <line x1="6" y1="19" x2="14" y2="19" stroke="#00D2D4" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="7" y1="21.5" x2="13" y2="21.5" stroke="#00D2D4" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="8" y1="24" x2="12" y2="24" stroke="#00D2D4" strokeWidth="1.4" strokeLinecap="round" />
            </g>

            <text x="84" y="96" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
              CONCEPT &amp;
            </text>
            <text x="84" y="110" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
              SCRIPTING
            </text>
          </g>

          {/* Vertical Connector 1 */}
          <line x1="104" y1="128" x2="104" y2="148" stroke="#67C84A" strokeWidth="1.4" strokeDasharray="2 3" />
          <circle cx="104" cy="138" r="2.5" fill="#67C84A" />
          <path d="M 101 143 L 104 147 L 107 143" stroke="#67C84A" strokeWidth="1.4" fill="none" strokeLinecap="round" />

          {/* CARD 2: STORYBOARD & PLANNING */}
          <g filter="url(#cv-neon-glow)">
            <path
              d="M 36 148 H 166 L 180 175 L 166 202 H 36 Q 30 202 30 196 V 154 Q 30 148 36 148 Z"
              fill="url(#cv-card-bg)"
              stroke="#00D2D4"
              strokeWidth="1.4"
            />
            {/* Clipboard Checklist Icon in Lime */}
            <g transform="translate(52, 163)">
              <rect x="1" y="4" width="14" height="18" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.5" />
              <path d="M 5 4 V 2 C 5 1.5 5.5 1 6 1 H 10 C 10.5 1 11 1.5 11 2 V 4 Z" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
              <path d="M 4 9 L 6 11 L 9 8" fill="none" stroke="#67C84A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="10" y1="9" x2="12" y2="9" stroke="#CBD5E1" strokeWidth="1.2" />
              <path d="M 4 15 L 6 17 L 9 14" fill="none" stroke="#67C84A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="10" y1="15" x2="12" y2="15" stroke="#CBD5E1" strokeWidth="1.2" />
            </g>

            <text x="80" y="170" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
              STORYBOARD
            </text>
            <text x="80" y="184" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
              &amp; PLANNING
            </text>
          </g>

          {/* Vertical Connector 2 */}
          <line x1="104" y1="202" x2="104" y2="222" stroke="#67C84A" strokeWidth="1.4" strokeDasharray="2 3" />
          <circle cx="104" cy="212" r="2.5" fill="#67C84A" />
          <path d="M 101 217 L 104 221 L 107 217" stroke="#67C84A" strokeWidth="1.4" fill="none" strokeLinecap="round" />

          {/* CARD 3: SHOOT / MEDIA INPUT */}
          <g filter="url(#cv-neon-glow)">
            <path
              d="M 36 222 H 166 L 180 249 L 166 276 H 36 Q 30 276 30 270 V 228 Q 30 222 36 222 Z"
              fill="url(#cv-card-bg)"
              stroke="#00D2D4"
              strokeWidth="1.4"
            />
            {/* Video Camera Icon in Lime */}
            <g transform="translate(52, 238)">
              <rect x="0" y="3" width="14" height="14" rx="2.5" fill="none" stroke="#67C84A" strokeWidth="1.5" />
              <path d="M 14 6 L 19 3 V 17 L 14 14 Z" fill="none" stroke="#67C84A" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="5" cy="8" r="1.5" fill="#00D2D4" />
            </g>

            <text x="80" y="244" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
              SHOOT /
            </text>
            <text x="80" y="258" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
              MEDIA INPUT
            </text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 03. CENTER WORKSTATION: EDITING MONITOR & SEQUENCER TIMELINE              */}
        {/* ========================================================================= */}
        <g filter="url(#cv-monitor-shadow)">
          {/* Monitor Outer Chassis */}
          <rect
            x="200"
            y="66"
            width="340"
            height="244"
            rx="16"
            fill="#020E22"
            stroke="#00D2D4"
            strokeWidth="1.8"
          />

          {/* Monitor Inner Screen Display */}
          <rect
            x="208"
            y="74"
            width="324"
            height="228"
            rx="10"
            fill="url(#cv-screen-bg)"
          />

          {/* ---------------- 3A. VIDEO VIEWPORT CANVAS (TOP HALF) ---------------- */}
          {/* Viewport Frame Brackets ⌜ ⌝ ⌞ ⌟ */}
          <path d="M 224 102 V 90 H 236" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 516 102 V 90 H 504" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 224 160 V 172 H 236" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 516 160 V 172 H 504" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Corporate Cityscape Neon Towers Wireframe Graphic */}
          <g transform="translate(290, 78)" className="cv-city-glow">
            {/* Left High-Rise Building */}
            <path d="M 28 88 V 38 L 52 32 V 88" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
            <line x1="34" y1="44" x2="34" y2="84" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="42" y1="42" x2="42" y2="84" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" />

            {/* Center Skyscraper (Hero Tower in Lime/Cyan) */}
            <polygon points="56,88 56,12 84,2 110,12 110,88" fill="rgba(103,200,74,0.06)" stroke="#67C84A" strokeWidth="1.6" />
            <line x1="84" y1="2" x2="84" y2="88" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="66" y1="18" x2="66" y2="88" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="74" y1="16" x2="74" y2="88" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="94" y1="16" x2="94" y2="88" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="102" y1="18" x2="102" y2="88" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" />
            {[24, 36, 48, 60, 72].map((yB, i) => (
              <line key={i} x1="56" y1={yB} x2="110" y2={yB} stroke="rgba(103, 200, 74, 0.4)" strokeWidth="0.8" />
            ))}

            {/* Right Modern Tower */}
            <path d="M 114 88 V 38 L 138 32 V 88" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
            <line x1="122" y1="42" x2="122" y2="84" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="130" y1="44" x2="130" y2="84" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" />

            {/* Distant skyline silhouettes */}
            <path d="M 6 88 V 64 H 24 V 88 M 142 88 V 60 H 158 V 88" stroke="rgba(0,210,212,0.5)" strokeWidth="1" fill="none" />
            <line x1="0" y1="88" x2="166" y2="88" stroke="#00D2D4" strokeWidth="1" />
          </g>

          {/* Central Play Trigger Button (Glowing Lime with Triangle) */}
          <g className="cv-play">
            <circle cx="370" cy="134" r="19" fill="#001830" stroke="#67C84A" strokeWidth="2.2" />
            <circle cx="370" cy="134" r="14" fill="#67C84A" />
            <polygon points="367,128 377,134 367,140" fill="#010A18" />
          </g>

          {/* ---------------- 3B. VIDEO PLAYER TRANSPORT CONTROLS ---------------- */}
          {/* Skip Back ⏮ */}
          <path d="M 226 185 V 193 M 226 189 L 231 185 V 193 Z" stroke="#CBD5E1" strokeWidth="1" fill="#CBD5E1" />
          {/* Play ▶ */}
          <polygon points="238,185 245,189 238,193" fill="#00D2D4" />
          {/* Skip Forward ⏭ */}
          <path d="M 257 185 V 193 M 257 189 L 252 185 V 193 Z" stroke="#CBD5E1" strokeWidth="1" fill="#CBD5E1" />

          {/* Timecode 00:00/04:30 */}
          <text x="266" y="192" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="monospace">
            00:00/04:30
          </text>

          {/* Scrubber Progress Bar */}
          <line x1="350" y1="189" x2="450" y2="189" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeLinecap="round" />
          <line x1="350" y1="189" x2="396" y2="189" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" />
          <circle cx="396" cy="189" r="3" fill="#00D2D4" />

          {/* Volume Speaker Icon 🔊 */}
          <path d="M 468 186 H 471 L 475 183 V 195 L 471 192 H 468 Z" fill="#CBD5E1" />
          <path d="M 477 186 C 479 188 479 190 477 192" stroke="#CBD5E1" strokeWidth="1" fill="none" />

          {/* Settings Gear ⚙ */}
          <circle cx="492" cy="189" r="3.5" stroke="#CBD5E1" strokeWidth="1.2" fill="none" />
          <circle cx="492" cy="189" r="1.5" fill="#CBD5E1" />

          {/* Fullscreen ⛶ */}
          <path d="M 506 186 H 510 V 190 M 516 186 H 512 V 190 M 506 192 H 510 V 188 M 516 192 H 512 V 188" stroke="#CBD5E1" strokeWidth="1" fill="none" />

          {/* Separator Line */}
          <line x1="208" y1="200" x2="532" y2="200" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* ---------------- 3C. MULTI-TRACK EDITING SEQUENCER TIMELINE ---------------- */}
          {/* TRACK 01: VIDEO (Two Blue / Cyan Clip Blocks) */}
          <g transform="translate(0, 204)">
            {/* Film Strip Icon */}
            <rect x="220" y="2" width="12" height="10" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="224" y1="2" x2="224" y2="12" stroke="#67C84A" strokeWidth="0.8" />
            <line x1="228" y1="2" x2="228" y2="12" stroke="#67C84A" strokeWidth="0.8" />
            <text x="238" y="10" fill="#E2E8F0" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              VIDEO
            </text>

            {/* Video Clip Block 1: Cyan */}
            <rect x="288" y="1" width="58" height="11" rx="2.5" fill="#00D2D4" />
            <line x1="318" y1="3" x2="318" y2="10" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.6" />

            {/* Video Clip Block 2: Deep Sky Blue */}
            <rect x="350" y="1" width="68" height="11" rx="2.5" fill="#0077EE" />

            {/* Video Clip Block 3: Cyan */}
            <rect x="422" y="1" width="82" height="11" rx="2.5" fill="#00D2D4" />
          </g>

          {/* TRACK 02: TITLES & FX (Violet / Magenta Clip Block) */}
          <g transform="translate(0, 222)">
            {/* Aa Icon */}
            <text x="226" y="10" fill="#00D2D4" fontSize="8" fontWeight="900" fontFamily="serif">
              Aa
            </text>
            <text x="238" y="10" fill="#E2E8F0" fontSize="7" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              TITLES &amp; FX
            </text>

            {/* Wide Violet / Purple Clip Block */}
            <rect x="288" y="1" width="216" height="11" rx="2.5" fill="#9333EA" />
          </g>

          {/* TRACK 03: AUDIO (Dynamic Waveform in Emerald/Lime) */}
          <g transform="translate(0, 240)">
            {/* Musical Note Icon */}
            <circle cx="225" cy="10" r="1.8" fill="#67C84A" />
            <circle cx="231" cy="8" r="1.8" fill="#67C84A" />
            <line x1="226.8" y1="10" x2="226.8" y2="3" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="232.8" y1="8" x2="232.8" y2="1.5" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="226.8" y1="3" x2="233" y2="1.5" stroke="#67C84A" strokeWidth="1.8" />
            <text x="238" y="10" fill="#E2E8F0" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              AUDIO
            </text>

            {/* Audio Track Slot with Live Waveform */}
            <rect x="288" y="1" width="216" height="15" rx="3" fill="#031F18" stroke="#10B981" strokeWidth="0.8" />
            <g stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round">
              {[
                { x: 294, h: 4 }, { x: 298, h: 8 }, { x: 302, h: 12 }, { x: 306, h: 6 },
                { x: 310, h: 10 }, { x: 314, h: 5 }, { x: 318, h: 11 }, { x: 322, h: 7 },
                { x: 326, h: 13 }, { x: 330, h: 9 }, { x: 334, h: 5 }, { x: 338, h: 12 },
                { x: 342, h: 8 }, { x: 346, h: 11 }, { x: 350, h: 6 }, { x: 354, h: 13 },
                { x: 358, h: 9 }, { x: 362, h: 5 }, { x: 366, h: 11 }, { x: 370, h: 7 },
                { x: 374, h: 12 }, { x: 378, h: 8 }, { x: 382, h: 13 }, { x: 386, h: 6 },
                { x: 390, h: 10 }, { x: 394, h: 8 }, { x: 398, h: 12 }, { x: 402, h: 5 },
                { x: 406, h: 11 }, { x: 410, h: 7 }, { x: 414, h: 13 }, { x: 418, h: 9 },
                { x: 422, h: 6 }, { x: 426, h: 12 }, { x: 430, h: 8 }, { x: 434, h: 11 },
                { x: 438, h: 5 }, { x: 442, h: 13 }, { x: 446, h: 8 }, { x: 450, h: 10 },
                { x: 454, h: 6 }, { x: 458, h: 12 }, { x: 462, h: 7 }, { x: 466, h: 11 },
                { x: 470, h: 5 }, { x: 474, h: 10 }, { x: 478, h: 8 }, { x: 482, h: 12 },
                { x: 486, h: 6 }, { x: 490, h: 11 }, { x: 494, h: 7 }, { x: 498, h: 4 }
              ].map((bar, i) => (
                <line
                  key={i}
                  x1={bar.x}
                  y1={8.5 - bar.h / 2}
                  x2={bar.x}
                  y2={8.5 + bar.h / 2}
                  className="cv-wave"
                  style={{ animationDelay: `${(i % 4) * 0.18}s` }}
                />
              ))}
            </g>
          </g>

          {/* ---------------- 3D. CYAN ANIMATED PLAYHEAD SCRUBBER NEEDLE ---------------- */}
          {/* Replaced red needle with glowing animated cyan/white scrubber */}
          <g className="cv-playhead-sweep" style={{ transformOrigin: '300px 0' }}>
            <g transform="translate(300, 0)">
              {/* Top Cyan Indicator Flag */}
              <polygon points="-4,194 4,194 0,201" fill="#00E5FF" />
              {/* Vertical Glowing Cyan Needle Line */}
              <line
                x1="0"
                y1="201"
                x2="0"
                y2="266"
                stroke="#00E5FF"
                strokeWidth="1.6"
                style={{ filter: 'drop-shadow(0 0 4px #00E5FF)' }}
              />
            </g>
          </g>
        </g>

        {/* Monitor Base Stand (Under Screen) */}
        <path d="M 354 310 L 350 334 H 390 L 386 310 Z" fill="#02142A" stroke="#00D2D4" strokeWidth="1.4" />
        <ellipse cx="370" cy="334" rx="58" ry="7" fill="#010E1E" stroke="#00D2D4" strokeWidth="1.6" />

        {/* ========================================================================= */}
        {/* 04. DESK PERIPHERALS: REDESIGNED CLAPPERBOARD, LENS, KEYBOARD & HEADPHONES */}
        {/* ========================================================================= */}
        <g>
          {/* Desk Horizontal Baseline */}
          <line x1="36" y1="362" x2="704" y2="362" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.2" />

          {/* PERIPHERAL 1: REDESIGNED CINEMA PRODUCTION CLAPPERBOARD / SLATE */}
          <g transform="translate(48, 286)">
            {/* Clapperboard Slate Body */}
            <rect x="0" y="24" width="94" height="60" rx="4" fill="#021428" stroke="#00D2D4" strokeWidth="1.6" />

            {/* Slate Header Title */}
            <text x="6" y="37" fill="#67C84A" fontSize="7" fontWeight="900" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8px">
              PROD: HEXALEARN
            </text>
            <line x1="6" y1="41" x2="88" y2="41" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="0.8" />

            {/* Scene & Take Fields */}
            <text x="6" y="52" fill="#E2E8F0" fontSize="7" fontWeight="800" fontFamily="monospace">
              SCENE 04
            </text>
            <line x1="48" y1="41" x2="48" y2="60" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="0.8" />
            <text x="54" y="52" fill="#00D2D4" fontSize="7" fontWeight="800" fontFamily="monospace">
              TAKE 01
            </text>
            <line x1="6" y1="60" x2="88" y2="60" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="0.8" />

            {/* Large Center Play Emblem on Slate */}
            <circle cx="47" cy="71" r="9" fill="#021E38" stroke="#00D2D4" strokeWidth="1.4" />
            <polygon points="45,67 52,71 45,75" fill="#00D2D4" />

            {/* Technical Slate Specs */}
            <text x="6" y="80" fill="#64748B" fontSize="6" fontWeight="700" fontFamily="monospace">
              ROLL A1 · 4K 60FPS
            </text>

            {/* Top Hinged Clapper Arm (Bold Diagonal Lime & Obsidian Zebra Chevrons) */}
            <g transform="rotate(-14 0 24)">
              <rect x="0" y="8" width="98" height="15" rx="3" fill="#021428" stroke="#00D2D4" strokeWidth="1.5" />
              {/* Bold Lime Diagonal Stripes */}
              <polygon points="6,23 18,8 26,8 14,23" fill="#67C84A" />
              <polygon points="30,23 42,8 50,8 38,23" fill="#67C84A" />
              <polygon points="54,23 66,8 74,8 62,23" fill="#67C84A" />
              <polygon points="78,23 90,8 96,8 84,23" fill="#67C84A" />
              {/* Steel Hinge Pivot Screw */}
              <circle cx="4" cy="15.5" r="2.5" fill="#00D2D4" />
              <circle cx="4" cy="15.5" r="1.2" fill="#021428" />
            </g>
          </g>

          {/* PERIPHERAL 2: REDESIGNED CINEMA PRIME LENS (50mm T1.5) */}
          <g transform="translate(152, 314)">
            {/* Cylindrical Main Barrel */}
            <rect x="0" y="8" width="48" height="50" rx="6" fill="#021326" stroke="#00D2D4" strokeWidth="1.5" />

            {/* Follow-Focus Knurled Metallic Gear Teeth Ring */}
            <rect x="0" y="16" width="48" height="13" fill="#031E38" stroke="#67C84A" strokeWidth="1" />
            {[3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43].map((kX, i) => (
              <line key={i} x1={kX} y1="17" x2={kX} y2="28" stroke="#67C84A" strokeWidth="1.2" />
            ))}

            {/* Focal Marking & T-Stop Scales */}
            <line x1="6" y1="34" x2="42" y2="34" stroke="#00D2D4" strokeWidth="0.8" />
            <text x="24" y="41" textAnchor="middle" fill="#00D2D4" fontSize="6.5" fontWeight="800" fontFamily="monospace">
              50mm T1.5
            </text>

            {/* Front Optical Spherical Element with Multi-Coating Reflections */}
            <ellipse cx="24" cy="50" rx="16" ry="6" fill="url(#cv-lens-coating)" stroke="#00D2D4" strokeWidth="1.2" />
            <ellipse cx="24" cy="50" rx="10" ry="3.5" fill="none" stroke="#67C84A" strokeWidth="1" />
            {/* Specular White Glint */}
            <circle cx="21" cy="49" r="1.4" fill="#FFFFFF" />
          </g>

          {/* PERIPHERAL 3: DESKTOP CHICLET KEYBOARD (Center Desk) */}
          <g transform="translate(224, 334)">
            {/* Keyboard Chassis */}
            <rect x="0" y="0" width="270" height="24" rx="5" fill="#021226" stroke="#00D2D4" strokeWidth="1.4" />
            {/* Row 1 Keys */}
            {[5, 17, 29, 41, 53, 65, 77, 89, 101, 113, 125, 137, 149, 161, 173, 185, 197, 209, 224, 236, 248, 258].map((kX, i) => (
              <rect key={`r1-${i}`} x={kX} y="3.5" width="8.5" height="4" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            ))}
            {/* Row 2 Keys */}
            {[5, 19, 31, 43, 55, 67, 79, 91, 103, 115, 127, 139, 151, 163, 175, 191, 209, 224, 236, 248, 258].map((kX, i) => (
              <rect key={`r2-${i}`} x={kX} y="9.5" width="9.5" height="4" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            ))}
            {/* Row 3 Keys (with Spacebar) */}
            <rect x="5" y="15.5" width="15" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            <rect x="23" y="15.5" width="12" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            <rect x="38" y="15.5" width="116" height="4.5" rx="1" fill="#052442" stroke="#67C84A" strokeWidth="0.8" />
            <rect x="157" y="15.5" width="14" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            <rect x="174" y="15.5" width="16" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            <rect x="204" y="15.5" width="10" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            <rect x="220" y="15.5" width="20" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
            <rect x="244" y="15.5" width="20" height="4.5" rx="1" fill="#052442" stroke="#00D2D4" strokeWidth="0.6" />
          </g>

          {/* PERIPHERAL 4: WIRELESS MOUSE (Next to Keyboard) */}
          <g transform="translate(506, 335)">
            <path
              d="M 0 11 C 0 4 5 0 14 0 C 23 0 28 4 28 11 C 28 18 23 22 14 22 C 5 22 0 18 0 11 Z"
              fill="#021428"
              stroke="#00D2D4"
              strokeWidth="1.4"
            />
            {/* Center Scroll Wheel */}
            <line x1="14" y1="0" x2="14" y2="7" stroke="#00D2D4" strokeWidth="0.8" />
            <rect x="12.5" y="3.5" width="3" height="5.5" rx="1" fill="#67C84A" />
          </g>

          {/* PERIPHERAL 5: STUDIO MONITORING HEADPHONES (Right Desk) */}
          <g transform="translate(564, 298)">
            {/* Double Headband Arcs */}
            <path
              d="M 6 42 C 6 6 84 6 84 42"
              fill="none"
              stroke="#00D2D4"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 12 42 C 12 14 78 14 78 42"
              fill="none"
              stroke="#67C84A"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Left Earcup */}
            <rect x="0" y="36" width="14" height="26" rx="6" fill="#021428" stroke="#00D2D4" strokeWidth="1.4" />
            <rect x="10" y="38" width="8" height="22" rx="4" fill="#052442" stroke="#67C84A" strokeWidth="1.2" />

            {/* Right Earcup */}
            <rect x="72" y="38" width="8" height="22" rx="4" fill="#052442" stroke="#67C84A" strokeWidth="1.2" />
            <rect x="76" y="36" width="14" height="26" rx="6" fill="#021428" stroke="#00D2D4" strokeWidth="1.4" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 05. RIGHT COLUMN: POST-PRODUCTION STACK & SERVICE ROWS (5 CHIPS)          */}
        {/* ========================================================================= */}
        <g>
          {/* Top Header Badge: POST-PRODUCTION */}
          <rect
            x="556"
            y="66"
            width="148"
            height="26"
            rx="13"
            fill="#031F14"
            stroke="#67C84A"
            strokeWidth="1.4"
          />
          <text
            x="630"
            y="83"
            textAnchor="middle"
            fill="#67C84A"
            fontSize="9"
            fontWeight="900"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="0.8px"
          >
            POST-PRODUCTION
          </text>

          {/* Left Vertical Connection Bus Line with 5 Green Nodal Dots */}
          <line x1="552" y1="114" x2="552" y2="266" stroke="#67C84A" strokeWidth="1.4" />
          <line x1="552" y1="80" x2="552" y2="114" stroke="#67C84A" strokeWidth="1.4" strokeDasharray="2 3" />

          {/* SERVICE CHIP 1: VIDEO EDITING */}
          <g filter="url(#cv-neon-glow)">
            <line x1="552" y1="114" x2="564" y2="114" stroke="#67C84A" strokeWidth="1.4" />
            <circle cx="552" cy="114" r="2.5" fill="#67C84A" />

            <rect x="564" y="100" width="142" height="28" rx="14" fill="url(#cv-card-bg)" stroke="#00D2D4" strokeWidth="1.2" />
            {/* Film Scissors Icon ✂ in Gold */}
            <g transform="translate(575, 107)">
              <circle cx="4" cy="5" r="2.5" fill="none" stroke="#F59E0B" strokeWidth="1.2" />
              <circle cx="4" cy="11" r="2.5" fill="none" stroke="#F59E0B" strokeWidth="1.2" />
              <line x1="6.5" y1="6" x2="16" y2="12" stroke="#F59E0B" strokeWidth="1.2" />
              <line x1="6.5" y1="10" x2="16" y2="4" stroke="#F59E0B" strokeWidth="1.2" />
            </g>
            <text x="599" y="117.5" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              VIDEO EDITING
            </text>
          </g>

          {/* SERVICE CHIP 2: COLOR GRADING */}
          <g filter="url(#cv-neon-glow)">
            <line x1="552" y1="152" x2="564" y2="152" stroke="#67C84A" strokeWidth="1.4" />
            <circle cx="552" cy="152" r="2.5" fill="#67C84A" />

            <rect x="564" y="138" width="142" height="28" rx="14" fill="url(#cv-card-bg)" stroke="#00D2D4" strokeWidth="1.2" />
            {/* 3 Color Grading Venn RGB Wheels */}
            <g transform="translate(575, 144)">
              <circle cx="9" cy="5.5" r="3.5" fill="none" stroke="#FBBF24" strokeWidth="1.2" />
              <circle cx="5.5" cy="10.5" r="3.5" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
              <circle cx="12.5" cy="10.5" r="3.5" fill="none" stroke="#F43F5E" strokeWidth="1.2" />
            </g>
            <text x="599" y="155.5" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              COLOR GRADING
            </text>
          </g>

          {/* SERVICE CHIP 3: AUDIO & VOICEOVER */}
          <g filter="url(#cv-neon-glow)">
            <line x1="552" y1="190" x2="564" y2="190" stroke="#67C84A" strokeWidth="1.4" />
            <circle cx="552" cy="190" r="2.5" fill="#67C84A" />

            <rect x="564" y="176" width="142" height="28" rx="14" fill="url(#cv-card-bg)" stroke="#00D2D4" strokeWidth="1.2" />
            {/* Audio Waveform Bars Icon */}
            <g transform="translate(576, 184)" stroke="#00D2D4" strokeWidth="1.4" strokeLinecap="round">
              <line x1="1" y1="3" x2="1" y2="9" />
              <line x1="4" y1="1" x2="4" y2="11" />
              <line x1="7" y1="4" x2="7" y2="8" />
              <line x1="10" y1="0" x2="10" y2="12" />
              <line x1="13" y1="2" x2="13" y2="10" />
            </g>
            <text x="599" y="193.5" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              AUDIO &amp; VOICEOVER
            </text>
          </g>

          {/* SERVICE CHIP 4: MOTION GRAPHICS & TITLES */}
          <g filter="url(#cv-neon-glow)">
            <line x1="552" y1="228" x2="564" y2="228" stroke="#67C84A" strokeWidth="1.4" />
            <circle cx="552" cy="228" r="2.5" fill="#67C84A" />

            <rect x="564" y="214" width="142" height="28" rx="14" fill="url(#cv-card-bg)" stroke="#00D2D4" strokeWidth="1.2" />
            {/* Typography Serif 'T' Icon in Cyan */}
            <g transform="translate(579, 222)">
              <line x1="0" y1="1" x2="12" y2="1" stroke="#00D2D4" strokeWidth="1.6" />
              <line x1="0" y1="1" x2="0" y2="4" stroke="#00D2D4" strokeWidth="1.4" />
              <line x1="12" y1="1" x2="12" y2="4" stroke="#00D2D4" strokeWidth="1.4" />
              <line x1="6" y1="1" x2="6" y2="12" stroke="#00D2D4" strokeWidth="1.6" />
              <line x1="3" y1="12" x2="9" y2="12" stroke="#00D2D4" strokeWidth="1.4" />
            </g>
            <text x="599" y="226" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              MOTION GRAPHICS
            </text>
            <text x="599" y="237" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              &amp; TITLES
            </text>
          </g>

          {/* SERVICE CHIP 5: FINAL MASTERING & DELIVERY */}
          <g filter="url(#cv-neon-glow)">
            <line x1="552" y1="266" x2="564" y2="266" stroke="#67C84A" strokeWidth="1.4" />
            <circle cx="552" cy="266" r="2.5" fill="#67C84A" />

            <rect x="564" y="252" width="142" height="28" rx="14" fill="url(#cv-card-bg)" stroke="#00D2D4" strokeWidth="1.2" />
            {/* Equalizer Slider Tracks in Lime */}
            <g transform="translate(578, 259)" stroke="#67C84A">
              <line x1="1" y1="3" x2="15" y2="3" strokeWidth="1.2" />
              <circle cx="6" cy="3" r="1.8" fill="#67C84A" />

              <line x1="1" y1="7" x2="15" y2="7" strokeWidth="1.2" />
              <circle cx="11" cy="7" r="1.8" fill="#67C84A" />

              <line x1="1" y1="11" x2="15" y2="11" strokeWidth="1.2" />
              <circle cx="4" cy="11" r="1.8" fill="#67C84A" />
            </g>
            <text x="599" y="264" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              FINAL MASTERING
            </text>
            <text x="599" y="275" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.6px">
              &amp; DELIVERY
            </text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 06. BOTTOM PILLAR VALUE BAR: PEOPLE · CULTURE · CAPABILITIES · IMPACT      */}
        {/* ========================================================================= */}
        <g filter="url(#cv-neon-glow)">
          {/* Main Stadium Capsule Container (Seamlessly Sized & Positioned) */}
          <rect
            x="36"
            y="392"
            width="670"
            height="40"
            rx="20"
            fill="#021428"
            stroke="#00D2D4"
            strokeWidth="1.5"
          />

          {/* Vertical Dividing Rules */}
          <line x1="192" y1="400" x2="192" y2="424" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.2" />
          <line x1="340" y1="400" x2="340" y2="424" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.2" />
          <line x1="504" y1="400" x2="504" y2="424" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.2" />

          {/* PILLAR 1: PEOPLE (Icon + Text) */}
          <g transform="translate(64, 403)">
            {/* Team / People Icon in Lime */}
            <circle cx="12" cy="6" r="3.5" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <path d="M 6 16 C 6 12 9 11 12 11 C 15 11 18 12 18 16" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <circle cx="21" cy="7" r="2.5" fill="none" stroke="#67C84A" strokeWidth="1.2" />
            <path d="M 18 16 C 18 13.5 19.5 12.5 21.5 12.5 C 23.5 12.5 25 13.5 25 16" fill="none" stroke="#67C84A" strokeWidth="1.2" />
            <circle cx="3" cy="7" r="2.5" fill="none" stroke="#67C84A" strokeWidth="1.2" />
            <path d="M -0.5 16 C -0.5 13.5 1 12.5 3 12.5 C 4.5 12.5 5.5 13.5 6 15" fill="none" stroke="#67C84A" strokeWidth="1.2" />

            <text x="36" y="13" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8px">
              PEOPLE
            </text>
          </g>

          {/* PILLAR 2: CULTURE (Handshake Icon + Text) */}
          <g transform="translate(210, 403)">
            {/* Handshake Icon in Lime */}
            <path
              d="M 2 10 L 8 4 L 14 10 L 11 13 L 8 10 L 5 13 Z"
              fill="none"
              stroke="#67C84A"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M 22 10 L 16 4 L 10 10"
              fill="none"
              stroke="#67C84A"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M 11 13 L 13 15 L 16 12" fill="none" stroke="#67C84A" strokeWidth="1.4" />

            <text x="36" y="13" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8px">
              CULTURE
            </text>
          </g>

          {/* PILLAR 3: CAPABILITIES (Gear Icon + Text) */}
          <g transform="translate(358, 403)">
            {/* Gear Icon in Lime */}
            <circle cx="10" cy="9" r="4" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <path
              d="M 10 2 V 4 M 10 14 V 16 M 3 9 H 5 M 15 9 H 17 M 5 4 L 6.5 5.5 M 13.5 12.5 L 15 14 M 5 14 L 6.5 12.5 M 13.5 5.5 L 15 4"
              stroke="#67C84A"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            <text x="26" y="13" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8px">
              CAPABILITIES
            </text>
          </g>

          {/* PILLAR 4: BUSINESS IMPACT (Trending Chart Icon + Text) */}
          <g transform="translate(524, 403)">
            {/* Trending Bar Chart in Lime */}
            <rect x="2" y="11" width="3.5" height="5" rx="0.8" fill="#67C84A" />
            <rect x="8" y="8" width="3.5" height="8" rx="0.8" fill="#67C84A" />
            <rect x="14" y="4" width="3.5" height="12" rx="0.8" fill="#67C84A" />
            <path d="M 2 8 L 9 2 L 15 5 L 20 0.5 M 16 0.5 H 20 V 4.5" fill="none" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            <text x="28" y="13" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8px">
              BUSINESS IMPACT
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default CorporateVideoHeroGraphic;
