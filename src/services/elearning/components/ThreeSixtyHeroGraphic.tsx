import React from 'react';

interface ThreeSixtyHeroGraphicProps {
  className?: string;
}

/**
 * ThreeSixtyHeroGraphic
 * High-octane, visually unmistakable 360-Degree Interactive eLearning SVG Graphic.
 * 
 * Features:
 * - Central Immersive 360° Cylindrical Spatial Viewport with panoramic horizon, perspective grid, and viewing reticle
 * - Active Interactive Spatial Hotspots (Clickable Callout Cards, Knowledge Check Decision Gate, Scene Transit Portal)
 * - Left Wing: 360° Spatial Radar Mini-Map with active learner FOV gaze cone and spatial audio telemetry
 * - Right Wing: Hotspot Audit Checklist & 100% Scene Exploration Progress Ring
 * - Top Bar: HexaLearn 360° Spatial Engine HUD with 8K HDR Panorama status
 * - Dual Bottom Floating Badges:
 *   - Left: Spatial Exploration (Branching 360° Virtual Tours)
 *   - Right: Interactive Hotspots (Formative Decision Checkpoints) with official HexaLearn Favicon Logo
 */
export const ThreeSixtyHeroGraphic: React.FC<ThreeSixtyHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;
  const panoramaUrl = `${cleanBaseUrl}images/elearning/threesixty_panorama.jpg`;

  return (
    <div
      className={`threesixty-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      aria-label="HexaLearn 360-Degree Interactive eLearning Simulation: Panoramic environment, spatial hotspots, and interactive decision gates"
      role="img"
    >
      <style>{`
        @keyframes fovSweep {
          0%, 100% { transform: rotate(-22deg); }
          50% { transform: rotate(22deg); }
        }
        @keyframes hotspotPulseCyan {
          0% { r: 10px; opacity: 0.8; }
          50% { r: 20px; opacity: 0.15; }
          100% { r: 10px; opacity: 0.8; }
        }
        @keyframes hotspotPulseGreen {
          0% { r: 10px; opacity: 0.8; }
          50% { r: 20px; opacity: 0.15; }
          100% { r: 10px; opacity: 0.8; }
        }
        @keyframes ambientGlowPulse {
          0%, 100% { opacity: 0.45; filter: drop-shadow(0 0 4px rgba(0, 210, 212, 0.4)); }
          50% { opacity: 0.95; filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.9)); }
        }
        @keyframes cardLevitate {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes compassRotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .fov-cone-sweep {
          transform-origin: 50px 50px;
          animation: fovSweep 7s ease-in-out infinite;
        }
        .hotspot-pulse-cyan {
          animation: hotspotPulseCyan 2.4s ease-in-out infinite;
        }
        .hotspot-pulse-green {
          animation: hotspotPulseGreen 2.8s ease-in-out infinite;
        }
        .spatial-neon-pulse {
          animation: ambientGlowPulse 2.8s ease-in-out infinite;
        }
        .interactive-card-float {
          animation: cardLevitate 3.2s ease-in-out infinite;
        }
        .compass-slow-spin {
          transform-origin: 50px 50px;
          animation: compassRotateSlow 40s linear infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 760 515"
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
          {/* Neon Glow Filters */}
          <filter id="panoGlowCyan" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="panoGlowGreen" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="panoGlowGold" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="panoDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000714" floodOpacity="0.85" />
          </filter>

          {/* Canvas & Component Gradients */}
          <linearGradient id="panoCanvasGrad" x1="0" y1="0" x2="0" y2="515" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#04142a" />
            <stop offset="50%" stopColor="#020b18" />
            <stop offset="100%" stopColor="#010712" />
          </linearGradient>

          <linearGradient id="viewportCurvedBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#041630" />
            <stop offset="45%" stopColor="#021f3d" />
            <stop offset="70%" stopColor="#01142a" />
            <stop offset="100%" stopColor="#000a17" />
          </linearGradient>

          <radialGradient id="fovBeamGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#00D2D4" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="panoAccentGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <clipPath id="viewportClip">
            <rect x="0" y="0" width="392" height="340" rx="14" />
          </clipPath>

          <radialGradient id="viewportVignette" cx="50%" cy="50%" r="65%">
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000814" stopOpacity="0.75" />
          </radialGradient>
        </defs>

        {/* ======================================================== */}
        {/* 1. MAIN OUTER HOUSING CONTAINER                         */}
        {/* ======================================================== */}
        <rect
          x="12"
          y="12"
          width="736"
          height="450"
          rx="20"
          fill="url(#panoCanvasGrad)"
          stroke="rgba(0, 210, 212, 0.4)"
          strokeWidth="1.5"
          filter="url(#panoDropShadow)"
        />

        {/* Background Tech Grid Lines */}
        <g opacity="0.05" stroke="#00D2D4" strokeWidth="1">
          <line x1="20" y1="65" x2="740" y2="65" />
          <line x1="20" y1="245" x2="740" y2="245" strokeDasharray="4 4" />
          <line x1="380" y1="20" x2="380" y2="450" strokeDasharray="4 4" />
        </g>

        {/* Tech Corner Framing Marks */}
        <path d="M 22 28 H 34 M 22 28 V 40" stroke="#00D2D4" strokeWidth="1.5" opacity="0.8" />
        <path d="M 738 28 H 726 M 738 28 V 40" stroke="#67C84A" strokeWidth="1.5" opacity="0.8" />
        <path d="M 22 452 H 34 M 22 452 V 440" stroke="#67C84A" strokeWidth="1.5" opacity="0.8" />
        <path d="M 738 452 H 726 M 738 452 V 440" stroke="#00D2D4" strokeWidth="1.5" opacity="0.8" />

        {/* ======================================================== */}
        {/* 2. TOP HUD STATUS BAR (HEXALEARN SPATIAL ENGINE)         */}
        {/* ======================================================== */}
        <g transform="translate(36, 22)">
          <rect
            x="0"
            y="0"
            width="688"
            height="32"
            rx="8"
            fill="rgba(2, 20, 42, 0.9)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* Left Window Control Indicators */}
          <g transform="translate(18, 16)">
            <circle cx="0" cy="0" r="4" fill="#EF4444" opacity="0.8" />
            <circle cx="13" cy="0" r="4" fill="#F59E0B" opacity="0.8" />
            <circle cx="26" cy="0" r="4" fill="#10B981" opacity="0.8" />
          </g>

          {/* Center: HEXALEARN SPATIAL ENGINE with Pulsing Beacons */}
          <g transform="translate(344, 16)">
            <circle cx="-136" cy="0" r="3.5" fill="#00E5FF" className="spatial-neon-pulse" />
            <circle cx="-136" cy="0" r="7" fill="none" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />
            <text x="0" y="4.5" fill="#00E5FF" fontSize="11.5" fontWeight="900" letterSpacing="0.12em" textAnchor="middle">
              HEXALEARN SPATIAL ENGINE
            </text>
            <circle cx="136" cy="0" r="3.5" fill="#00E5FF" className="spatial-neon-pulse" />
            <circle cx="136" cy="0" r="7" fill="none" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />
          </g>
        </g>

        {/* ======================================================== */}
        {/* 3. LEFT WING: SPATIAL RADAR & FOV COMPASS MINI-MAP       */}
        {/* ======================================================== */}
        <g transform="translate(36, 68)">
          <rect
            x="0"
            y="0"
            width="130"
            height="340"
            rx="12"
            fill="rgba(2, 18, 38, 0.75)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Radar Header */}
          <text x="14" y="24" fill="#00D2D4" fontSize="11" fontWeight="900" letterSpacing="0.05em">
            SPATIAL RADAR
          </text>
          <text x="14" y="38" fill="#94A3B8" fontSize="8.5" fontWeight="600">
            360° View compass
          </text>

          {/* Circular 360° Orientation Scope (Center: 65, 110) */}
          <g transform="translate(15, 48)">
            {/* Outer Compass Housing */}
            <circle cx="50" cy="50" r="48" fill="#011022" stroke="#00D2D4" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" strokeDasharray="3 3" />
            <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="8" fill="rgba(0, 210, 212, 0.25)" stroke="#00D2D4" strokeWidth="1.2" />

            {/* Cardinal Direction Notches */}
            <text x="50" y="11" fill="#00D2D4" fontSize="7.5" fontWeight="900" textAnchor="middle">N</text>
            <text x="91" y="52.5" fill="#94A3B8" fontSize="7.5" fontWeight="900" textAnchor="middle">E</text>
            <text x="50" y="94" fill="#94A3B8" fontSize="7.5" fontWeight="900" textAnchor="middle">S</text>
            <text x="9" y="52.5" fill="#00D2D4" fontSize="7.5" fontWeight="900" textAnchor="middle">W</text>

            {/* Crosshairs */}
            <line x1="14" y1="50" x2="86" y2="50" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="0.8" />
            <line x1="50" y1="14" x2="50" y2="86" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="0.8" />

            {/* Rotating FOV Gaze Cone (Learner Looking Angle) */}
            <g className="fov-cone-sweep">
              <path d="M 50 50 L 22 10 A 48 48 0 0 1 78 10 Z" fill="url(#fovBeamGrad)" />
              <line x1="50" y1="50" x2="50" y2="4" stroke="#00D2D4" strokeWidth="2" />
            </g>

            {/* Hotspot Blip Markers on Map */}
            <circle cx="34" cy="30" r="3.5" fill="#00D2D4" className="spatial-neon-pulse" />
            <circle cx="70" cy="62" r="3" fill="#67C84A" />
            <circle cx="28" cy="74" r="3" fill="#FFB800" />
          </g>

          {/* Streamlined Spatial Telemetry (Clean, graphical, less content) */}
          <g transform="translate(13, 168)">
            {/* Metric 1: FOV Aperture */}
            <g transform="translate(0, 0)">
              <rect x="0" y="0" width="104" height="26" rx="6" fill="#011428" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
              <circle cx="12" cy="13" r="3.5" fill="#00D2D4" />
              <text x="22" y="16.5" fill="#ffffff" fontSize="8.5" fontWeight="800">110° FOV</text>
              <text x="96" y="16.5" fill="#00D2D4" fontSize="8" fontWeight="900" textAnchor="end">WIDE</text>
            </g>

            {/* Metric 2: Spatial Audio */}
            <g transform="translate(0, 36)">
              <rect x="0" y="0" width="104" height="26" rx="6" fill="#011428" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" />
              <circle cx="12" cy="13" r="3.5" fill="#67C84A" />
              <text x="22" y="16.5" fill="#ffffff" fontSize="8.5" fontWeight="800">3D Audio</text>
              <text x="96" y="16.5" fill="#67C84A" fontSize="8" fontWeight="900" textAnchor="end">LIVE</text>
            </g>

            {/* Metric 3: Tracking Status */}
            <g transform="translate(0, 72)">
              <rect x="0" y="0" width="104" height="26" rx="6" fill="#011428" stroke="rgba(255, 184, 0, 0.4)" strokeWidth="1" />
              <circle cx="12" cy="13" r="3.5" fill="#FFB800" />
              <text x="22" y="16.5" fill="#ffffff" fontSize="8.5" fontWeight="800">Gyro Pan</text>
              <text x="96" y="16.5" fill="#FFB800" fontSize="8" fontWeight="900" textAnchor="end">ON</text>
            </g>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 4. CENTERPIECE: PANORAMIC 3D CYLINDRICAL VIEWPORT        */}
        {/* ======================================================== */}
        <g transform="translate(178, 68)">
          {/* Outer Curved Viewport Housing */}
          <rect
            x="0"
            y="0"
            width="392"
            height="340"
            rx="14"
            fill="url(#viewportCurvedBg)"
            stroke="#00D2D4"
            strokeWidth="1.8"
            filter="url(#panoDropShadow)"
          />

          {/* ======================================================== */}
          {/* A. 360° PANORAMIC ARCHITECTURAL INTERIOR (LINE ART)      */}
          {/* ======================================================== */}
          <g clipPath="url(#viewportClip)">
            {/* Curved Ceiling Architectural Lighting Cove */}
            <path d="M 0 45 Q 196 68 392 45" fill="none" stroke="#00D2D4" strokeWidth="2.5" opacity="0.8" />
            <path d="M 0 52 Q 196 74 392 52" fill="none" stroke="#FFB800" strokeWidth="1" opacity="0.6" />
            <path d="M 0 38 Q 196 60 392 38" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="4" />

            {/* Panoramic Floor-to-Ceiling Glass Window Mullions */}
            <g stroke="#00D2D4" strokeWidth="1.2" opacity="0.4">
              <line x1="45" y1="42" x2="45" y2="162" />
              <line x1="110" y1="56" x2="110" y2="155" />
              <line x1="196" y1="68" x2="196" y2="148" strokeWidth="1.5" />
              <line x1="282" y1="56" x2="282" y2="155" />
              <line x1="347" y1="42" x2="347" y2="162" />
            </g>

            {/* Distant Vector Skyline Outside Panoramic Windows */}
            <g opacity="0.22" fill="#00D2D4" stroke="#00D2D4" strokeWidth="0.8">
              {/* Left Skyline towers */}
              <rect x="52" y="105" width="18" height="52" rx="1" />
              <rect x="74" y="90" width="22" height="67" rx="1" />
              <polygon points="85,75 87,90 83,90" /> {/* Spire */}
              <circle cx="85" cy="74" r="1.5" fill="#EF4444" /> {/* Tower beacon */}
              <rect x="120" y="115" width="25" height="38" rx="1" />

              {/* Right Skyline towers */}
              <rect x="250" y="110" width="24" height="42" rx="1" />
              <rect x="295" y="85" width="26" height="70" rx="1" />
              <polygon points="308,70 310,85 306,85" />
              <circle cx="308" cy="69" r="1.5" fill="#EF4444" />
              <rect x="325" y="102" width="18" height="58" rx="1" />
            </g>

            {/* Cylindrical 360° Horizon Arc Line */}
            <path d="M 0 162 Q 196 146 392 162" fill="none" stroke="#00D2D4" strokeWidth="1.5" />

            {/* Radial Perspective Floor Grid (Converging to Horizon) */}
            <g stroke="#00D2D4" strokeWidth="1" opacity="0.32">
              <line x1="196" y1="156" x2="18" y2="340" />
              <line x1="196" y1="156" x2="75" y2="340" />
              <line x1="196" y1="156" x2="135" y2="340" />
              <line x1="196" y1="156" x2="196" y2="340" strokeWidth="1.5" />
              <line x1="196" y1="156" x2="257" y2="340" />
              <line x1="196" y1="156" x2="317" y2="340" />
              <line x1="196" y1="156" x2="374" y2="340" />
            </g>

            {/* Concentric 360° Elliptical Floor Depth Rings */}
            <g fill="none" stroke="rgba(0, 210, 212, 0.28)" strokeWidth="1" strokeDasharray="4 4">
              <ellipse cx="196" cy="190" rx="70" ry="18" />
              <ellipse cx="196" cy="225" rx="130" ry="34" />
              <ellipse cx="196" cy="275" rx="190" ry="50" />
            </g>

            {/* ======================================================== */}
            {/* B. LEFT ILLUSTRATED EQUIPMENT: ROBOTIC ARM & WORKSTATION */}
            {/* ======================================================== */}
            <g transform="translate(18, 120)">
              {/* Slanted Workstation Desk Base */}
              <polygon points="12,105 85,105 75,135 2,135" fill="#011832" stroke="#00D2D4" strokeWidth="1.2" />
              <line x1="8" y1="120" x2="78" y2="120" stroke="#00D2D4" strokeWidth="0.8" opacity="0.6" />

              {/* Holographic Monitor Display on Desk */}
              <rect x="14" y="62" width="46" height="32" rx="3" fill="#012242" stroke="#00D2D4" strokeWidth="1.2" />
              {/* Waveform Line on Screen */}
              <path d="M 18 78 L 26 78 L 30 70 L 34 84 L 38 74 L 42 80 L 54 80" fill="none" stroke="#00E5FF" strokeWidth="1.5" />
              {/* Bar Metric Lines */}
              <line x1="18" y1="88" x2="32" y2="88" stroke="#67C84A" strokeWidth="1.5" />
              <line x1="36" y1="88" x2="48" y2="88" stroke="#FFB800" strokeWidth="1.5" />

              {/* High-Tech Articulated Robotic Arm */}
              {/* Base Turret */}
              <rect x="74" y="94" width="22" height="12" rx="3" fill="#021428" stroke="#EA580C" strokeWidth="1.5" />
              <circle cx="85" cy="94" r="5" fill="#EA580C" />

              {/* Lower Boom Arm */}
              <line x1="85" y1="94" x2="72" y2="52" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="72" cy="52" r="4.5" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.5" />

              {/* Upper Articulated Arm */}
              <line x1="72" y1="52" x2="88" y2="24" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
              <circle cx="88" cy="24" r="3.5" fill="#FED7AA" stroke="#EA580C" strokeWidth="1.2" />

              {/* Precision Toolhead & Laser Gripper */}
              <line x1="88" y1="24" x2="78" y2="14" stroke="#00D2D4" strokeWidth="2.5" />
              <path d="M 75 12 L 72 16 M 81 12 L 84 16" stroke="#00D2D4" strokeWidth="1.5" />
              {/* Alignment Laser Beam */}
              <line x1="78" y1="14" x2="52" y2="58" stroke="#EF4444" strokeWidth="1" strokeDasharray="2 2" opacity="0.8" />
            </g>

            {/* ======================================================== */}
            {/* C. RIGHT EQUIPMENT: CONTROL TOWER & INTERACTIVE CONSOLE  */}
            {/* ======================================================== */}
            <g transform="translate(278, 118)">
              {/* Server Tower Rack */}
              <rect x="42" y="8" width="45" height="108" rx="4" fill="#011933" stroke="#00D2D4" strokeWidth="1.2" />
              {/* Server Blades / Slots */}
              <line x1="48" y1="22" x2="81" y2="22" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
              <circle cx="53" cy="22" r="1.5" fill="#67C84A" />
              <line x1="48" y1="36" x2="81" y2="36" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
              <circle cx="53" cy="36" r="1.5" fill="#00D2D4" />
              <line x1="48" y1="50" x2="81" y2="50" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
              <circle cx="53" cy="50" r="1.5" fill="#67C84A" />
              <line x1="48" y1="64" x2="81" y2="64" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
              <circle cx="53" cy="64" r="1.5" fill="#FFB800" />
              <line x1="48" y1="78" x2="81" y2="78" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
              <circle cx="53" cy="78" r="1.5" fill="#00D2D4" />
              <line x1="48" y1="92" x2="81" y2="92" stroke="#00D2D4" strokeWidth="1" opacity="0.6" />
              <circle cx="53" cy="92" r="1.5" fill="#67C84A" />

              {/* Operator Console Desk Surface */}
              <polygon points="2,108 55,108 65,138 12,138" fill="#011f38" stroke="#67C84A" strokeWidth="1.2" />
              {/* Angled Touchscreen Decision Matrix */}
              <polygon points="12,112 45,112 41,128 8,128" fill="#022a18" stroke="#67C84A" strokeWidth="1" />
              <line x1="16" y1="118" x2="38" y2="118" stroke="#67C84A" strokeWidth="1.2" opacity="0.8" />
              <line x1="14" y1="123" x2="33" y2="123" stroke="#67C84A" strokeWidth="1" opacity="0.5" />
            </g>

            {/* ======================================================== */}
            {/* D. TOP 360° AZIMUTH DEGREE COMPASS RULER TAPE            */}
            {/* ======================================================== */}
            <g transform="translate(0, 10)">
              <rect x="25" y="0" width="342" height="20" rx="4" fill="rgba(1, 15, 32, 0.9)" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="0.8" />
              <line x1="30" y1="12" x2="362" y2="12" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="0.8" />

              {/* Degree markers */}
              <text x="50" y="9" fill="#94A3B8" fontSize="7" fontWeight="800" textAnchor="middle">-90°</text>
              <line x1="50" y1="12" x2="50" y2="16" stroke="#00D2D4" strokeWidth="1" />

              <text x="100" y="9" fill="#94A3B8" fontSize="7" fontWeight="800" textAnchor="middle">-45°</text>
              <line x1="100" y1="12" x2="100" y2="15" stroke="#94A3B8" strokeWidth="0.8" />

              <text x="150" y="9" fill="#00E5FF" fontSize="7.5" fontWeight="900" textAnchor="middle">0° [N]</text>
              <line x1="150" y1="12" x2="150" y2="17" stroke="#00E5FF" strokeWidth="1.2" />

              {/* Center Active Gaze Heading */}
              <text x="196" y="9" fill="#FFB800" fontSize="8" fontWeight="900" textAnchor="middle">+45°</text>
              <polygon points="196,11 193,16 199,16" fill="#FFB800" />

              <text x="242" y="9" fill="#00E5FF" fontSize="7.5" fontWeight="900" textAnchor="middle">+90° [E]</text>
              <line x1="242" y1="12" x2="242" y2="17" stroke="#00E5FF" strokeWidth="1.2" />

              <text x="292" y="9" fill="#94A3B8" fontSize="7" fontWeight="800" textAnchor="middle">+135°</text>
              <line x1="292" y1="12" x2="292" y2="15" stroke="#94A3B8" strokeWidth="0.8" />

              <text x="342" y="9" fill="#94A3B8" fontSize="7" fontWeight="800" textAnchor="middle">+180°</text>
              <line x1="342" y1="12" x2="342" y2="16" stroke="#00D2D4" strokeWidth="1" />
            </g>
          </g>

          {/* ======================================================== */}
          {/* E. CENTRAL SPATIAL GAZE RETICLE (360° VIEWPOINT FOCUS)   */}
          {/* ======================================================== */}
          <g transform="translate(196, 145)">
            <circle cx="0" cy="0" r="15" fill="none" stroke="rgba(0, 229, 255, 0.65)" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="0" cy="0" r="3.5" fill="#00E5FF" className="spatial-neon-pulse" />
            <line x1="-18" y1="0" x2="-8" y2="0" stroke="#00E5FF" strokeWidth="1.5" />
            <line x1="8" y1="0" x2="18" y2="0" stroke="#00E5FF" strokeWidth="1.5" />
            <line x1="0" y1="-18" x2="0" y2="-8" stroke="#00E5FF" strokeWidth="1.5" />
            <line x1="0" y1="8" x2="0" y2="18" stroke="#00E5FF" strokeWidth="1.5" />
          </g>

          {/* ======================================================== */}
          {/* F. INTERACTIVE HOTSPOTS ANCHORED TO ILLUSTRATED OBJECTS  */}
          {/* ======================================================== */}

          {/* HOTSPOT 01: ROBOTIC ARM DIAGNOSTIC (CYAN) */}
          <g transform="translate(95, 134)">
            {/* Pulsing Beacon Ring */}
            <circle cx="0" cy="0" r="12" fill="none" stroke="#00D2D4" strokeWidth="1.5" className="hotspot-pulse-cyan" />
            <circle cx="0" cy="0" r="9" fill="#00D2D4" filter="url(#panoGlowCyan)" />
            <text x="0" y="3.5" fill="#001833" fontSize="8.5" fontWeight="900" textAnchor="middle">01</text>
          </g>

          {/* HOTSPOT 02: CONTROL CONSOLE DECISION POINT (GREEN) */}
          <g transform="translate(295, 142)">
            {/* Pulsing Beacon Ring */}
            <circle cx="0" cy="0" r="12" fill="none" stroke="#67C84A" strokeWidth="1.5" className="hotspot-pulse-green" />
            <circle cx="0" cy="0" r="9" fill="#67C84A" filter="url(#panoGlowGreen)" />
            <text x="0" y="3.5" fill="#001a0a" fontSize="8.5" fontWeight="900" textAnchor="middle">02</text>
          </g>

          {/* HOTSPOT 03: 360° FLOOR TRANSIT GATEWAY (GOLD/AMBER) */}
          <g transform="translate(196, 238)">
            {/* Concentric Perspective Floor Portal Rings */}
            <ellipse cx="0" cy="0" rx="30" ry="14" fill="rgba(255, 184, 0, 0.15)" stroke="#FFB800" strokeWidth="1.5" strokeDasharray="3 3" />
            <ellipse cx="0" cy="0" rx="18" ry="8" fill="rgba(255, 184, 0, 0.25)" stroke="#FFB800" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="7.5" fill="#FFB800" filter="url(#panoGlowGold)" />
            <text x="0" y="3" fill="#331e00" fontSize="7" fontWeight="900" textAnchor="middle">03</text>

            {/* Directional Chevron Arrows */}
            <path d="M -8 -8 L 0 -14 L 8 -8" fill="none" stroke="#FFB800" strokeWidth="1.5" strokeLinecap="round" />

            {/* Portal Banner */}
            <g transform="translate(-64, 15)">
              <rect
                x="0"
                y="0"
                width="128"
                height="24"
                rx="12"
                fill="rgba(36, 22, 1, 0.94)"
                stroke="#FFB800"
                strokeWidth="1.2"
              />
              <text x="64" y="15.5" fill="#FFB800" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="0.05em">
                TRANSIT GATEWAY ➔
              </text>
            </g>
          </g>

          {/* ======================================================== */}
          {/* G. BOTTOM VIEWPORT CONTROLLER BAR                        */}
          {/* ======================================================== */}
          <g transform="translate(16, 296)">
            <rect
              x="0"
              y="0"
              width="360"
              height="30"
              rx="8"
              fill="rgba(0, 14, 30, 0.92)"
              stroke="rgba(0, 210, 212, 0.45)"
              strokeWidth="1.2"
            />

            {/* Left Pan Arrow */}
            <path d="M 22 15 L 28 10 V 20 Z" fill="#00D2D4" />

            {/* Center Drag Guide Text */}
            <text x="180" y="19" fill="#ffffff" fontSize="9.5" fontWeight="900" textAnchor="middle" letterSpacing="0.1em">
              ⇄ DRAG TO PAN 360° ENVIRONMENT
            </text>

            {/* Right Pan Arrow */}
            <path d="M 338 15 L 332 10 V 20 Z" fill="#00D2D4" />
          </g>
        </g>

        {/* ======================================================== */}
        {/* 5. RIGHT WING: HOTSPOT AUDIT & EXPLORATION METRICS       */}
        {/* ======================================================== */}
        <g transform="translate(582, 68)">
          <rect
            x="0"
            y="0"
            width="142"
            height="340"
            rx="12"
            fill="rgba(2, 18, 38, 0.75)"
            stroke="rgba(103, 200, 74, 0.35)"
            strokeWidth="1.2"
          />

          {/* Header */}
          <text x="14" y="24" fill="#67C84A" fontSize="11" fontWeight="900" letterSpacing="0.05em">
            EXPLORATION
          </text>
          <text x="14" y="38" fill="#94A3B8" fontSize="8.5" fontWeight="600">
            Hotspot status
          </text>

          {/* 100% Circular Progress Meter (Center: 71, 95) */}
          <g transform="translate(71, 95)">
            <circle cx="0" cy="0" r="34" fill="#011428" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="6" />
            <circle
              cx="0"
              cy="0"
              r="34"
              fill="none"
              stroke="url(#panoAccentGrad)"
              strokeWidth="6"
              strokeDasharray="213"
              strokeDashoffset="0"
              strokeLinecap="round"
              transform="rotate(-90)"
              filter="url(#panoGlowGreen)"
            />
            <text x="0" y="2" fill="#ffffff" fontSize="14" fontWeight="900" textAnchor="middle">
              100%
            </text>
            <text x="0" y="14" fill="#67C84A" fontSize="7.5" fontWeight="800" textAnchor="middle">
              EXPLORED
            </text>
          </g>

          {/* 3 Streamlined Hotspot Status Chips (Less Content, Clean) */}
          <g transform="translate(10, 168)">
            {/* Item 1: Diagnostic */}
            <g transform="translate(0, 0)">
              <rect x="0" y="0" width="122" height="26" rx="6" fill="#011428" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
              <circle cx="13" cy="13" r="3.5" fill="#00D2D4" />
              <text x="24" y="16.5" fill="#ffffff" fontSize="8.5" fontWeight="800">01 · Diagnostic</text>
              <text x="112" y="16.5" fill="#00D2D4" fontSize="8" fontWeight="900" textAnchor="end">✓</text>
            </g>

            {/* Item 2: Decision Quiz */}
            <g transform="translate(0, 36)">
              <rect x="0" y="0" width="122" height="26" rx="6" fill="#011428" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" />
              <circle cx="13" cy="13" r="3.5" fill="#67C84A" />
              <text x="24" y="16.5" fill="#ffffff" fontSize="8.5" fontWeight="800">02 · Decision</text>
              <text x="112" y="16.5" fill="#67C84A" fontSize="8" fontWeight="900" textAnchor="end">✓</text>
            </g>

            {/* Item 3: Gateway */}
            <g transform="translate(0, 72)">
              <rect x="0" y="0" width="122" height="26" rx="6" fill="#011428" stroke="rgba(255, 184, 0, 0.4)" strokeWidth="1" />
              <circle cx="13" cy="13" r="3.5" fill="#FFB800" />
              <text x="24" y="16.5" fill="#ffffff" fontSize="8.5" fontWeight="800">03 · Transit</text>
              <text x="112" y="16.5" fill="#FFB800" fontSize="8" fontWeight="900" textAnchor="end">➔</text>
            </g>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 6. DUAL PROMINENT BOTTOM FLOATING BADGES                 */}
        {/* ======================================================== */}

        {/* --- LEFT FLOATING BADGE: SPATIAL EXPLORATION --- */}
        <g transform="translate(68, 422)">
          {/* Main Pill Shell */}
          <rect
            x="0"
            y="0"
            width="285"
            height="68"
            rx="34"
            fill="#021429"
            stroke="#00D2D4"
            strokeWidth="2"
            filter="url(#panoDropShadow)"
          />

          {/* Left Glowing Circle with 360° Panoramic Camera Icon */}
          <circle cx="44" cy="34" r="28" fill="#011933" stroke="#00D2D4" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* 360 Panoramic VR Vector Icon */}
          <g transform="translate(44, 34)" filter="url(#panoGlowCyan)">
            {/* 360 Elliptical Orbit Ring */}
            <ellipse cx="0" cy="0" rx="16" ry="7" fill="none" stroke="#00D2D4" strokeWidth="1.6" />
            <circle cx="13" cy="4" r="2" fill="#00D2D4" />
            {/* Center Camera Body */}
            <circle cx="0" cy="0" r="6" fill="#002447" stroke="#00D2D4" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="2.5" fill="#00D2D4" />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="900" letterSpacing="0.02em">
            Spatial exploration:
          </text>
          <text x="88" y="50" fill="#00D2D4" fontSize="12" fontWeight="700">
            Branching 360° virtual tours
          </text>
        </g>

        {/* --- RIGHT FLOATING BADGE: INTERACTIVE HOTSPOTS --- */}
        <g transform="translate(396, 422)">
          {/* Main Pill Shell */}
          <rect
            x="0"
            y="0"
            width="308"
            height="68"
            rx="34"
            fill="#021429"
            stroke="#67C84A"
            strokeWidth="2"
            filter="url(#panoDropShadow)"
          />

          {/* Left Glowing Circle with Official HexaLearn Favicon Logo */}
          <circle cx="44" cy="34" r="28" fill="#011b15" stroke="#67C84A" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Official HexaLearn Favicon Logo in Circle (Precisely Centered) */}
          <g transform="translate(44, 34)">
            <image
              href={faviconUrl}
              xlinkHref={faviconUrl}
              x="-16"
              y="-18"
              width="36"
              height="36"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="900" letterSpacing="0.02em">
            Interactive hotspots:
          </text>
          <text x="88" y="50" fill="#67C84A" fontSize="12" fontWeight="800">
            Formative decision checkpoints
          </text>
        </g>
      </svg>
    </div>
  );
};
