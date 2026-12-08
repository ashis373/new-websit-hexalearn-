import React from 'react';

interface GamifiedLearningHeroGraphicProps {
  className?: string;
}

/**
 * GamifiedLearningHeroGraphic
 * High-octane, visually unmistakable Serious Games & Gamified Learning SVG graphic.
 * 
 * Instantly conveys "VIDEO GAME & SERIOUS SIMULATION" without text clutter:
 * - Central High-Tech Cyber Game Controller with illuminated D-Pad, glowing ABXY arcade buttons, and analog sticks
 * - Central Game Viewport showing:
 *   - Animated "★ LEVEL UP! ★ +500 XP" banner
 *   - Neon HP (Health/Integrity) and XP (Experience) energy bars
 *   - Isometric 3D Hex Quest Path with animated player beacon
 *   - Combo multiplier: "🔥 x4 COMBO MULTIPLIER"
 * - Left Wing: Live Holographic Mission Radar with animated 360° rotating scanner beam & objective blips
 * - Right Wing: Golden Holographic Achievement Trophy Cup with orbiting sparkle stars & Leaderboard Rank #1
 * - Dual Bottom Floating Badges:
 *   - Left: Game Controller Icon ("GAME MECHANICS: Adaptive Decision Quests")
 *   - Right: Official HexaLearn Favicon Logo ("SERIOUS GAMES: High-Retention Simulation")
 */
export const GamifiedLearningHeroGraphic: React.FC<GamifiedLearningHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`gamified-learning-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      aria-label="HexaLearn Serious Games & Gamified Learning Simulation: Cyber game controller, quest radar, XP level up, and achievement trophy"
      role="img"
    >
      <style>{`
        @keyframes gameRadarSweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gameLevelGlow {
          0%, 100% { filter: drop-shadow(0 0 3px rgba(0, 210, 212, 0.4)); }
          50% { filter: drop-shadow(0 0 12px rgba(0, 210, 212, 0.85)); }
        }
        @keyframes gameCoinSpin {
          0%, 100% { transform: scaleX(1) translateY(0px); filter: drop-shadow(0 0 4px rgba(255, 184, 0, 0.4)); }
          50% { transform: scaleX(0.25) translateY(-3px); filter: drop-shadow(0 0 10px rgba(255, 184, 0, 0.8)); }
        }
        @keyframes gameComboPulse {
          0%, 100% { filter: drop-shadow(0 0 3px rgba(255, 120, 0, 0.3)); }
          50% { filter: drop-shadow(0 0 10px rgba(255, 120, 0, 0.85)); }
        }
        @keyframes gameNeonPulse {
          0%, 100% { opacity: 0.5; filter: drop-shadow(0 0 4px rgba(0, 210, 212, 0.4)); }
          50% { opacity: 1; filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.95)); }
        }
        @keyframes gameTrophyShine {
          0%, 100% { filter: drop-shadow(0 0 6px rgba(255, 184, 0, 0.4)); }
          50% { filter: drop-shadow(0 0 18px rgba(255, 184, 0, 0.9)); }
        }

        .game-radar-beam {
          transform-origin: 50px 50px;
          animation: gameRadarSweep 4s linear infinite;
        }
        .game-level-glow {
          animation: gameLevelGlow 2.8s ease-in-out infinite;
        }
        .game-coin-spin {
          transform-origin: center;
          animation: gameCoinSpin 2.4s ease-in-out infinite;
        }
        .game-combo-pulse {
          transform-origin: center;
          animation: gameComboPulse 2s ease-in-out infinite;
        }
        .game-neon-pulse {
          animation: gameNeonPulse 2.5s ease-in-out infinite;
        }
        .game-trophy-glow {
          animation: gameTrophyShine 3s ease-in-out infinite;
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
          <filter id="gameGlowCyan" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="gameGlowGreen" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="gameGlowGold" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="gameGlowRed" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="gameDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000714" floodOpacity="0.85" />
          </filter>

          {/* Gradients */}
          <linearGradient id="gameCanvasGrad" x1="0" y1="0" x2="0" y2="515" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#04142a" />
            <stop offset="50%" stopColor="#020b18" />
            <stop offset="100%" stopColor="#010712" />
          </linearGradient>

          <linearGradient id="gamepadBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b284e" />
            <stop offset="50%" stopColor="#051a34" />
            <stop offset="100%" stopColor="#020d1c" />
          </linearGradient>

          <linearGradient id="gameScreenBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#031024" />
            <stop offset="65%" stopColor="#021733" />
            <stop offset="100%" stopColor="#05284a" />
          </linearGradient>

          <linearGradient id="gridHorizonGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="hpBarGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <linearGradient id="xpBarGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>

          <linearGradient id="trophyGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF2A3" />
            <stop offset="50%" stopColor="#FFB800" />
            <stop offset="100%" stopColor="#E08B00" />
          </linearGradient>

          <linearGradient id="cyberSunGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5353" />
            <stop offset="50%" stopColor="#FFB800" />
            <stop offset="100%" stopColor="#00D2D4" stopOpacity="0.2" />
          </linearGradient>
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
          fill="url(#gameCanvasGrad)"
          stroke="rgba(0, 210, 212, 0.4)"
          strokeWidth="1.5"
          filter="url(#gameDropShadow)"
        />

        {/* Background Blueprint Grid Lines */}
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
        {/* 2. TOP ARCADE / GAME HUD STATUS BAR (CLEAN & READABLE)   */}
        {/* ======================================================== */}
        <g transform="translate(36, 24)">
          {/* Header Bar Shell */}
          <rect
            x="0"
            y="0"
            width="688"
            height="32"
            rx="8"
            fill="rgba(2, 20, 42, 0.9)"
            stroke="rgba(0, 210, 212, 0.5)"
            strokeWidth="1.2"
          />

          {/* Left: Simulation Engine Live Status */}
          <g transform="translate(16, 9)">
            <circle cx="6" cy="7" r="4.5" fill="#00D2D4" className="game-neon-pulse" />
            <text x="18" y="10.5" fill="#00D2D4" fontSize="9.5" fontWeight="900" letterSpacing="0.06em">
              HEXALEARN SIMULATION ENGINE
            </text>
            <rect x="206" y="-1" width="62" height="17" rx="8" fill="rgba(0, 210, 212, 0.18)" stroke="#00D2D4" strokeWidth="1" />
            <text x="237" y="10.5" fill="#ffffff" fontSize="8.5" fontWeight="900" textAnchor="middle">
              LEVEL 05
            </text>
          </g>

          {/* Center: Active Scenario Title */}
          <text x="372" y="20" fill="#ffffff" fontSize="9.8" fontWeight="900" textAnchor="middle" letterSpacing="0.08em">
            SERIOUS GAME SCENARIO RUN
          </text>

          {/* Right: High Score & Points */}
          <g transform="translate(528, 6)">
            <rect x="0" y="0" width="148" height="20" rx="10" fill="rgba(255, 184, 0, 0.18)" stroke="#FFB800" strokeWidth="1.2" />
            <circle cx="14" cy="10" r="4.5" fill="#FFB800" />
            <text x="14" y="13" fill="#021429" fontSize="7" fontWeight="900" textAnchor="middle">★</text>
            <text x="82" y="14" fill="#FFB800" fontSize="9.5" fontWeight="900" textAnchor="middle" letterSpacing="0.04em">
              14,850 PTS · 98% SCORE
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 3. LEFT WING: HOLOGRAPHIC MISSION QUEST RADAR (MINI-MAP) */}
        {/* ======================================================== */}
        <g transform="translate(36, 68)">
          <rect
            x="0"
            y="0"
            width="128"
            height="340"
            rx="12"
            fill="rgba(2, 18, 38, 0.75)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Radar Header */}
          <text x="14" y="24" fill="#00D2D4" fontSize="11" fontWeight="900" letterSpacing="0.05em">
            QUEST RADAR
          </text>
          <text x="14" y="38" fill="#94A3B8" fontSize="8.5" fontWeight="600">
            Real-time Mini-Map
          </text>

          {/* Circular Radar Screen (Center: 64, 110) */}
          <g transform="translate(14, 48)">
            {/* Radar Scope Background */}
            <circle cx="50" cy="50" r="48" fill="#011022" stroke="#00D2D4" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="0.8" strokeDasharray="3 3" />
            <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="8" fill="rgba(0, 210, 212, 0.25)" stroke="#00D2D4" strokeWidth="1.2" />

            {/* Crosshairs */}
            <line x1="2" y1="50" x2="98" y2="50" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />
            <line x1="50" y1="2" x2="50" y2="98" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />

            {/* Rotating Radar Scanner Beam */}
            <g style={{ transformOrigin: '50px 50px' }} className="game-radar-beam">
              <path d="M 50 50 L 84 16 A 48 48 0 0 0 50 2 Z" fill="rgba(0, 210, 212, 0.28)" />
              <line x1="50" y1="50" x2="50" y2="2" stroke="#00D2D4" strokeWidth="2" />
            </g>

            {/* Radar Blips (Objective Targets) */}
            <circle cx="68" cy="30" r="3.5" fill="#67C84A" className="game-neon-pulse" />
            <circle cx="32" cy="65" r="3" fill="#FFB800" />
            <circle cx="72" cy="74" r="2.5" fill="#00D2D4" />
          </g>

          {/* Radar Telemetry Metrics (High Contrast & Readable) */}
          <g transform="translate(12, 162)">
            {/* Status 1: Objective */}
            <rect x="0" y="0" width="104" height="32" rx="6" fill="#011428" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
            <text x="8" y="13" fill="#94A3B8" fontSize="8" fontWeight="700">MISSION OBJECTIVE</text>
            <text x="8" y="25" fill="#ffffff" fontSize="9.5" fontWeight="900">Crisis resolved ✓</text>

            {/* Status 2: Safety Margin */}
            <rect x="0" y="38" width="104" height="32" rx="6" fill="#011428" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" />
            <text x="8" y="51" fill="#94A3B8" fontSize="8" fontWeight="700">SAFETY MARGIN</text>
            <text x="8" y="63" fill="#67C84A" fontSize="9.5" fontWeight="900">100% locked</text>

            {/* Status 3: XP Multiplier */}
            <rect x="0" y="76" width="104" height="32" rx="6" fill="#011428" stroke="rgba(255, 184, 0, 0.4)" strokeWidth="1" />
            <text x="8" y="89" fill="#94A3B8" fontSize="8" fontWeight="700">XP MULTIPLIER</text>
            <text x="8" y="101" fill="#FFB800" fontSize="9.5" fontWeight="900">x4 active 🔥</text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 4. CENTERPIECE: CYBER GAME CONTROLLER & HUD SCREEN       */}
        {/* ======================================================== */}
        <g id="game-controller-center" transform="translate(180, 64)">
          {/* Outer Gamepad Body Shell with Winged Grips */}
          <path
            d="
              M 70 50
              C 120 40, 280 40, 330 50
              C 370 58, 400 95, 395 170
              C 390 240, 360 300, 315 310
              C 275 320, 260 260, 240 250
              C 220 240, 180 240, 160 250
              C 140 260, 125 320, 85 310
              C 40 300, 10 240, 5 170
              C 0 95, 30 58, 70 50
              Z
            "
            fill="url(#gamepadBodyGrad)"
            stroke="rgba(0, 210, 212, 0.55)"
            strokeWidth="2"
            filter="url(#gameDropShadow)"
          />

          {/* Shoulder Trigger Bumpers (L1 / R1) */}
          <rect x="75" y="32" width="70" height="13" rx="4" fill="#021c38" stroke="#00D2D4" strokeWidth="1.2" />
          <text x="110" y="42" fill="#00D2D4" fontSize="8" fontWeight="900" textAnchor="middle">L1 TRIGGER</text>

          <rect x="255" y="32" width="70" height="13" rx="4" fill="#021c38" stroke="#67C84A" strokeWidth="1.2" />
          <text x="290" y="42" fill="#67C84A" fontSize="8" fontWeight="900" textAnchor="middle">R1 TRIGGER</text>

          {/* Grip Texture Ribs (Left & Right) */}
          <g stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1.5">
            <line x1="26" y1="180" x2="38" y2="190" />
            <line x1="28" y1="195" x2="42" y2="205" />
            <line x1="32" y1="210" x2="48" y2="220" />

            <line x1="374" y1="180" x2="362" y2="190" />
            <line x1="372" y1="195" x2="358" y2="205" />
            <line x1="368" y1="210" x2="352" y2="220" />
          </g>

          {/* -------------------------------------------------------- */}
          {/* LEFT CONTROLS: 8-WAY D-PAD & ANALOG THUMBSTICK           */}
          {/* -------------------------------------------------------- */}
          {/* D-Pad Cross (Center: 58, 115) */}
          <g transform="translate(58, 115)">
            {/* Background cross plate */}
            <path
              d="
                M -7 -22 H 7 V -7 H 22 V 7 H 7 V 22 H -7 V 7 H -22 V -7 H -7 Z
              "
              fill="#011226"
              stroke="#00D2D4"
              strokeWidth="1.5"
              filter="url(#gameGlowCyan)"
            />
            {/* Directional Arrow Glyphs */}
            <polygon points="0,-18 -4,-12 4,-12" fill="#00D2D4" />
            <polygon points="0,18 -4,12 4,12" fill="#00D2D4" />
            <polygon points="-18,0 -12,-4 -12,4" fill="#00D2D4" />
            <polygon points="18,0 12,-4 12,4" fill="#00D2D4" />
            <circle cx="0" cy="0" r="3" fill="#002244" />
          </g>

          {/* Left Analog Thumbstick (Center: 75, 205) */}
          <g transform="translate(75, 205)">
            <circle cx="0" cy="0" r="22" fill="#011022" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="16" fill="#021c38" stroke="#00D2D4" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="9" fill="#042a54" />
            {/* Grip ridges */}
            <circle cx="0" cy="-5" r="1.5" fill="#00D2D4" />
            <circle cx="0" cy="5" r="1.5" fill="#00D2D4" />
            <circle cx="-5" cy="0" r="1.5" fill="#00D2D4" />
            <circle cx="5" cy="0" r="1.5" fill="#00D2D4" />
          </g>

          {/* -------------------------------------------------------- */}
          {/* RIGHT CONTROLS: ARCADE ACTION BUTTONS [XYAB]             */}
          {/* -------------------------------------------------------- */}
          {/* 4-Button Diamond Cluster (Center: 342, 115) */}
          <g transform="translate(342, 115)">
            {/* Top Button [ Y ] - Amber */}
            <circle cx="0" cy="-17" r="9" fill="#1f1802" stroke="#FFB800" strokeWidth="1.8" />
            <text x="0" y="-13.5" fill="#FFB800" fontSize="9.5" fontWeight="900" textAnchor="middle">Y</text>

            {/* Left Button [ X ] - Cyan */}
            <circle cx="-17" cy="0" r="9" fill="#011b2b" stroke="#00D2D4" strokeWidth="1.8" />
            <text x="-17" y="3.5" fill="#00D2D4" fontSize="9.5" fontWeight="900" textAnchor="middle">X</text>

            {/* Right Button [ B ] - Red/Coral */}
            <circle cx="17" cy="0" r="9" fill="#24070a" stroke="#FF5353" strokeWidth="1.8" />
            <text x="17" y="3.5" fill="#FF5353" fontSize="9.5" fontWeight="900" textAnchor="middle">B</text>

            {/* Bottom Button [ A ] - Green */}
            <circle cx="0" cy="17" r="9" fill="#021a10" stroke="#67C84A" strokeWidth="2" filter="url(#gameGlowGreen)" />
            <text x="0" y="20.5" fill="#67C84A" fontSize="10" fontWeight="900" textAnchor="middle">A</text>
          </g>

          {/* Right Analog Thumbstick (Center: 325, 205) */}
          <g transform="translate(325, 205)">
            <circle cx="0" cy="0" r="22" fill="#011022" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="16" fill="#021e14" stroke="#67C84A" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="9" fill="#032e1f" />
            {/* Grip ridges */}
            <circle cx="0" cy="-5" r="1.5" fill="#67C84A" />
            <circle cx="0" cy="5" r="1.5" fill="#67C84A" />
            <circle cx="-5" cy="0" r="1.5" fill="#67C84A" />
            <circle cx="5" cy="0" r="1.5" fill="#67C84A" />
          </g>

          {/* -------------------------------------------------------- */}
          {/* CENTER DISPLAY SCREEN (THE SERIOUS GAME ARENA VIEWPORT)  */}
          {/* -------------------------------------------------------- */}
          <g transform="translate(95, 62)">
            {/* Screen Frame Housing */}
            <rect
              x="0"
              y="0"
              width="210"
              height="180"
              rx="10"
              fill="url(#gameScreenBg)"
              stroke="#00D2D4"
              strokeWidth="2"
            />

            {/* Screen Top Status Bars (HP & XP Energy Bars - Crisp & Large) */}
            <g transform="translate(10, 8)">
              {/* HP Bar */}
              <text x="0" y="8" fill="#67C84A" fontSize="8" fontWeight="900">HP</text>
              <rect x="16" y="1" width="70" height="7" rx="3.5" fill="rgba(255, 255, 255, 0.15)" />
              <rect x="16" y="1" width="70" height="7" rx="3.5" fill="url(#hpBarGrad)" />
              <text x="91" y="8" fill="#67C84A" fontSize="7.5" fontWeight="900">100%</text>

              {/* XP Bar */}
              <text x="114" y="8" fill="#FFB800" fontSize="8" fontWeight="900">XP</text>
              <rect x="130" y="1" width="44" height="7" rx="3.5" fill="rgba(255, 255, 255, 0.15)" />
              <rect x="130" y="1" width="34" height="7" rx="3.5" fill="url(#xpBarGrad)" />
              <text x="180" y="8" fill="#FFB800" fontSize="7.5" fontWeight="900">LVL 5</text>
            </g>

            {/* Screen Isometric Mission Path (Hexagonal Level Tiles) */}
            <g transform="translate(15, 26)">
              {/* Path connector line */}
              <path d="M 25 22 L 70 12 L 115 28 L 160 14" fill="none" stroke="#00D2D4" strokeWidth="2" strokeDasharray="3 3" />

              {/* Tile 1: Stage 1 (Passed) */}
              <g transform="translate(25, 22)">
                <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#021c11" stroke="#67C84A" strokeWidth="1.2" />
                <path d="M -3 0 L -1 2 L 4 -3" fill="none" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" />
                <text x="0" y="17" fill="#CBD5E1" fontSize="7.5" fontWeight="800" textAnchor="middle">STAGE 1</text>
              </g>

              {/* Tile 2: Stage 2 (Passed) */}
              <g transform="translate(70, 12)">
                <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#021c11" stroke="#67C84A" strokeWidth="1.2" />
                <path d="M -3 0 L -1 2 L 4 -3" fill="none" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" />
                <text x="0" y="17" fill="#CBD5E1" fontSize="7.5" fontWeight="800" textAnchor="middle">STAGE 2</text>
              </g>

              {/* Tile 3: Stage 3 (ACTIVE PLAYER BEACON) */}
              <g transform="translate(115, 28)">
                <circle cx="0" cy="0" r="14" fill="rgba(0, 210, 212, 0.25)" className="game-neon-pulse" />
                <polygon points="0,-11 10,-5 10,5 0,11 -10,5 -10,-5" fill="#011b2e" stroke="#00D2D4" strokeWidth="2" />
                <polygon points="1,-5 -3,0 0,0 -1,5 4,-1 0,-1" fill="#00D2D4" />
                <text x="0" y="18" fill="#00D2D4" fontSize="8" fontWeight="900" textAnchor="middle">ACTIVE</text>
              </g>

              {/* Tile 4: Boss / Mastery Gate (Target) */}
              <g transform="translate(160, 14)">
                <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#1c1402" stroke="#FFB800" strokeWidth="1.4" />
                <path d="M -3 2 L 0 -3 L 3 2 Z" fill="#FFB800" />
                <text x="0" y="17" fill="#FFB800" fontSize="7.5" fontWeight="900" textAnchor="middle">BOSS</text>
              </g>
            </g>

            {/* Glowing Big Game Event: "LEVEL UP!" Banner (Large & High Contrast) */}
            <g transform="translate(15, 88)" className="game-level-glow">
              <rect
                x="0"
                y="0"
                width="180"
                height="40"
                rx="8"
                fill="rgba(0, 28, 54, 0.95)"
                stroke="#00D2D4"
                strokeWidth="1.5"
                filter="url(#gameGlowCyan)"
              />
              <text x="90" y="17" fill="#ffffff" fontSize="11" fontWeight="900" textAnchor="middle" letterSpacing="0.08em">
                ★ LEVEL UP! +500 XP ★
              </text>
              <text x="90" y="31" fill="#67C84A" fontSize="8.5" fontWeight="900" textAnchor="middle" letterSpacing="0.04em">
                SKILL MASTERED: DECISION TRIAGE
              </text>
            </g>

            {/* Combo Multiplier Pill at bottom of screen */}
            <g transform="translate(38, 142)" className="game-combo-pulse">
              <rect x="0" y="0" width="134" height="24" rx="12" fill="rgba(255, 120, 0, 0.22)" stroke="#ff9030" strokeWidth="1.2" />
              <text x="67" y="16" fill="#FFA336" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="0.05em">
                x4 COMBO MULTIPLIER
              </text>
            </g>
          </g>

          {/* Center Nexus Home Button: Official HexaLearn Favicon Emblem */}
          <g transform="translate(200, 260)">
            <circle cx="0" cy="0" r="22" fill="#011427" stroke="url(#hpBarGrad)" strokeWidth="2" filter="url(#gameGlowCyan)" />
            <circle cx="0" cy="0" r="26" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" strokeDasharray="3 3" />
            <image
              href={faviconUrl}
              xlinkHref={faviconUrl}
              x="-13"
              y="-15"
              width="30"
              height="30"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* ======================================================== */}
        {/* 5. RIGHT WING: ACHIEVEMENT TROPHY & LEADERBOARD PODIUM    */}
        {/* ======================================================== */}
        <g transform="translate(596, 68)">
          <rect
            x="0"
            y="0"
            width="128"
            height="340"
            rx="12"
            fill="rgba(2, 18, 38, 0.75)"
            stroke="rgba(255, 184, 0, 0.35)"
            strokeWidth="1.2"
          />

          {/* Trophy Header */}
          <text x="14" y="24" fill="#FFB800" fontSize="11" fontWeight="900" letterSpacing="0.05em">
            ACHIEVEMENTS
          </text>
          <text x="14" y="38" fill="#94A3B8" fontSize="8.5" fontWeight="600">
            Mastery Showcase
          </text>

          {/* Golden Trophy Vector Cup (Center: 64, 105) */}
          <g transform="translate(64, 96)" className="game-trophy-glow">
            {/* Ambient Aura */}
            <circle cx="0" cy="0" r="32" fill="rgba(255, 184, 0, 0.15)" />

            {/* Trophy Cup Body */}
            <path
              d="
                M -16 -20
                H 16
                V -6
                C 16 8, -16 8, -16 -6
                Z
              "
              fill="url(#trophyGoldGrad)"
              stroke="#FFF2A3"
              strokeWidth="1.2"
            />
            {/* Handles */}
            <path d="M -16 -16 C -24 -16, -24 -4, -16 -4" fill="none" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 16 -16 C 24 -16, 24 -4, 16 -4" fill="none" stroke="#FFB800" strokeWidth="2.5" strokeLinecap="round" />
            {/* Stem & Base */}
            <rect x="-3" y="2" width="6" height="10" fill="#E08B00" />
            <rect x="-14" y="12" width="28" height="6" rx="2" fill="url(#trophyGoldGrad)" />
            {/* Star on Cup */}
            <polygon points="0,-14 2,-9 7,-9 3,-6 5,-1 0,-4 -5,-1 -3,-6 -7,-9 -2,-9" fill="#ffffff" />
          </g>

          {/* Trophy Label */}
          <text x="64" y="142" fill="#ffffff" fontSize="10.5" fontWeight="900" textAnchor="middle">
            MASTER ARCHITECT
          </text>
          <text x="64" y="156" fill="#FFB800" fontSize="9.5" fontWeight="800" textAnchor="middle">
            🏆 GOLD TROPHY
          </text>

          {/* Achievement Badges List (Crisp, High Contrast, Legible) */}
          <g transform="translate(12, 170)">
            {/* Badge 1: Crisis Shield */}
            <g transform="translate(0, 0)">
              <rect x="0" y="0" width="104" height="32" rx="6" fill="#011428" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1" />
              <circle cx="16" cy="16" r="9.5" fill="#00223e" stroke="#00D2D4" strokeWidth="1" />
              <path d="M 12 12 H 20 V 17 A 4 4 0 0 1 16 21 A 4 4 0 0 1 12 17 Z" fill="#00D2D4" />
              <text x="31" y="14" fill="#ffffff" fontSize="9.5" fontWeight="900">Crisis shield</text>
              <text x="31" y="25" fill="#00D2D4" fontSize="8.5" fontWeight="800">100% Protocol</text>
            </g>

            {/* Badge 2: Speed Runner */}
            <g transform="translate(0, 38)">
              <rect x="0" y="0" width="104" height="32" rx="6" fill="#011428" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" />
              <circle cx="16" cy="16" r="9.5" fill="#021f12" stroke="#67C84A" strokeWidth="1" />
              <polygon points="17,10 13,16 16,16 15,22 20,15 17,15" fill="#67C84A" />
              <text x="31" y="14" fill="#ffffff" fontSize="9.5" fontWeight="900">Speed runner</text>
              <text x="31" y="25" fill="#67C84A" fontSize="8.5" fontWeight="800">&lt; 30s Record</text>
            </g>

            {/* Badge 3: Rank #1 Cohort */}
            <g transform="translate(0, 76)">
              <rect x="0" y="0" width="104" height="32" rx="6" fill="#011428" stroke="rgba(255, 184, 0, 0.45)" strokeWidth="1" />
              <circle cx="16" cy="16" r="9.5" fill="#1f1802" stroke="#FFB800" strokeWidth="1" />
              <polygon points="11,20 21,20 21,18 19,12 16,15 13,12 11,18" fill="#FFB800" />
              <text x="31" y="14" fill="#ffffff" fontSize="9.5" fontWeight="900">Rank #1 cohort</text>
              <text x="31" y="25" fill="#FFB800" fontSize="8.5" fontWeight="800">Top 1% learner</text>
            </g>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 6. DUAL PROMINENT BOTTOM FLOATING BADGES                 */}
        {/* ======================================================== */}

        {/* --- LEFT FLOATING BADGE: GAME MECHANICS --- */}
        <g transform="translate(68, 422)">
          {/* Main Pill Shell */}
          <rect
            x="0"
            y="0"
            width="282"
            height="68"
            rx="34"
            fill="#021429"
            stroke="#00D2D4"
            strokeWidth="2"
            filter="url(#gameDropShadow)"
          />

          {/* Left Glowing Circle with Gamepad Controller Icon */}
          <circle cx="44" cy="34" r="28" fill="#011933" stroke="#00D2D4" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Gamepad Vector Icon */}
          <g transform="translate(44, 34)" filter="url(#gameGlowCyan)">
            <path
              d="M -14 -6 C -14 -12, 14 -12, 14 -6 C 16 2, 18 10, 11 12 C 7 13, 5 7, 0 7 C -5 7, -7 13, -11 12 C -18 10, -16 2, -14 -6 Z"
              fill="#00223e"
              stroke="#00D2D4"
              strokeWidth="1.8"
            />
            {/* D-pad cross */}
            <path d="M -8 -4 V 0 M -10 -2 H -6" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
            {/* Action buttons */}
            <circle cx="6" cy="-4" r="1.3" fill="#67C84A" />
            <circle cx="9" cy="-1" r="1.3" fill="#67C84A" />
            <circle cx="7" cy="2" r="1.3" fill="#67C84A" />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="900" letterSpacing="0.02em">
            Game mechanics:
          </text>
          <text x="88" y="50" fill="#00D2D4" fontSize="12" fontWeight="700">
            Adaptive decision quests
          </text>
        </g>

        {/* --- RIGHT FLOATING BADGE: SERIOUS GAMES --- */}
        <g transform="translate(396, 422)">
          {/* Main Pill Shell */}
          <rect
            x="0"
            y="0"
            width="310"
            height="68"
            rx="34"
            fill="#021429"
            stroke="#67C84A"
            strokeWidth="2"
            filter="url(#gameDropShadow)"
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
            Serious games:
          </text>
          <text x="88" y="50" fill="#67C84A" fontSize="12" fontWeight="800">
            High-retention simulation
          </text>
        </g>
      </svg>
    </div>
  );
};
