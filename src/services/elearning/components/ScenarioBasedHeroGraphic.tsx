import React from 'react';

interface ScenarioBasedHeroGraphicProps {
  className?: string;
}

/**
 * ScenarioBasedHeroGraphic
 * High-octane, visually unmistakable Scenario-Based eLearning SVG graphic.
 * 
 * Accurately represents real workplace decision scenarios & collaborative learning:
 * - Features high-fidelity illustrated corporate training scene:
 *   - Confident professional presenter on the right pointing to an interactive presentation whiteboard with charts & analytics
 *   - Collaborative team of 3 participants on modern conference chairs actively engaging, taking notes, and analyzing decisions
 * - Interactive Scenario Overlays:
 *   - Active Decision Branch Prompt & Dialogue
 *   - Optimal Response Validation (+100 PTS) & Consequential Choice Nodes
 * - Top Status Bar: HexaLearn Scenario Engine & Situational Judgment HUD
 * - Dual Bottom Floating Badges:
 *   - Left: Branching Logic (Consequential Workplace Scenarios)
 *   - Right: Decision Mastery (High-Impact Situational Feedback) with official HexaLearn Favicon Logo
 */
export const ScenarioBasedHeroGraphic: React.FC<ScenarioBasedHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`scenario-based-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      aria-label="HexaLearn Scenario-based eLearning Simulation: Collaborative workplace scenario, data presentation board, and branching decision prompts"
      role="img"
    >
      <style>{`
        @keyframes scenarioBeaconPulse {
          0%, 100% { opacity: 0.5; filter: drop-shadow(0 0 4px rgba(0, 210, 212, 0.4)); }
          50% { opacity: 1; filter: drop-shadow(0 0 12px rgba(0, 210, 212, 0.95)); }
        }
        @keyframes chartBarGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(249, 115, 22, 0.3)); }
          50% { filter: drop-shadow(0 0 8px rgba(249, 115, 22, 0.7)); }
        }

        .scenario-beacon-pulse {
          animation: scenarioBeaconPulse 2.8s ease-in-out infinite;
        }
        .chart-bar-glow {
          animation: chartBarGlow 3s ease-in-out infinite;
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
          <filter id="scenGlowCyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="scenGlowGreen" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="scenGlowOrange" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="scenDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000714" floodOpacity="0.85" />
          </filter>

          {/* Canvas Gradients */}
          <linearGradient id="scenCanvasGrad" x1="0" y1="0" x2="0" y2="515" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#04142a" />
            <stop offset="50%" stopColor="#020b18" />
            <stop offset="100%" stopColor="#010712" />
          </linearGradient>

          <linearGradient id="scenRoomWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b2344" />
            <stop offset="50%" stopColor="#061832" />
            <stop offset="100%" stopColor="#020d1c" />
          </linearGradient>

          <linearGradient id="scenFloorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#031226" />
            <stop offset="100%" stopColor="#010712" />
          </linearGradient>

          <linearGradient id="whiteboardGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>

          <linearGradient id="scenOrangeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>

          <linearGradient id="scenGreenGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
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
          fill="url(#scenCanvasGrad)"
          stroke="rgba(0, 210, 212, 0.4)"
          strokeWidth="1.5"
          filter="url(#scenDropShadow)"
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
        {/* 2. TOP STATUS BAR: HEXALEARN SCENARIO ENGINE             */}
        {/* ======================================================== */}
        <g transform="translate(36, 42)">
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

          {/* Left Window Control Indicators (Neutral Monochrome - Color Removed) */}
          <g transform="translate(18, 16)">
            <circle cx="0" cy="0" r="4" fill="rgba(255, 255, 255, 0.22)" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" />
            <circle cx="13" cy="0" r="4" fill="rgba(255, 255, 255, 0.22)" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" />
            <circle cx="26" cy="0" r="4" fill="rgba(255, 255, 255, 0.22)" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" />
          </g>

          {/* Center: HEXALEARN SCENARIO ENGINE with Pulsing Beacons */}
          <g transform="translate(344, 16)">
            <circle cx="-140" cy="0" r="3.5" fill="#00E5FF" className="scenario-beacon-pulse" />
            <circle cx="-140" cy="0" r="7" fill="none" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />
            <text x="0" y="4.5" fill="#00E5FF" fontSize="11.5" fontWeight="900" letterSpacing="0.12em" textAnchor="middle">
              HEXALEARN SCENARIO ENGINE
            </text>
            <circle cx="140" cy="0" r="3.5" fill="#00E5FF" className="scenario-beacon-pulse" />
            <circle cx="140" cy="0" r="7" fill="none" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="0.8" />
          </g>
        </g>

        {/* ======================================================== */}
        {/* 3. CENTER STAGE: WORKPLACE SCENARIO ILLUSTRATION         */}
        {/* ======================================================== */}
        <g transform="translate(36, 84)">
          {/* Room Background Wall */}
          <rect
            x="0"
            y="0"
            width="688"
            height="348"
            rx="12"
            fill="url(#scenRoomWallGrad)"
            stroke="rgba(0, 210, 212, 0.25)"
            strokeWidth="1.2"
          />

          {/* Modern Minimalist Conference Wall Details */}
          {/* Subtle Vertical Acoustic Wall Slats */}
          <g opacity="0.12" stroke="#00D2D4" strokeWidth="1">
            <line x1="80" y1="0" x2="80" y2="288" />
            <line x1="160" y1="0" x2="160" y2="288" />
            <line x1="240" y1="0" x2="240" y2="288" />
            <line x1="320" y1="0" x2="320" y2="288" />
            <line x1="400" y1="0" x2="400" y2="288" />
            <line x1="480" y1="0" x2="480" y2="288" />
            <line x1="560" y1="0" x2="560" y2="288" />
            <line x1="640" y1="0" x2="640" y2="288" />
          </g>

          {/* Wall Clock at Top Center */}
          <g transform="translate(330, 18)">
            <rect x="0" y="0" width="30" height="30" rx="5" fill="#03162e" stroke="#3B82F6" strokeWidth="1.5" />
            <circle cx="15" cy="15" r="1.5" fill="#00D2D4" />
            {/* Clock ticks */}
            <circle cx="15" cy="5" r="0.8" fill="#93C5FD" />
            <circle cx="25" cy="15" r="0.8" fill="#93C5FD" />
            <circle cx="15" cy="25" r="0.8" fill="#93C5FD" />
            <circle cx="5" cy="15" r="0.8" fill="#93C5FD" />
            {/* Clock hands showing 10:10 */}
            <line x1="15" y1="15" x2="9" y2="9" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="15" y1="15" x2="21" y2="11" stroke="#60A5FA" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Conference Room Floor Base */}
          <rect x="0" y="288" width="688" height="60" fill="url(#scenFloorGrad)" />
          <line x1="0" y1="288" x2="688" y2="288" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.5" />

          {/* ======================================================== */}
          {/* PARTICIPANT 3 (LEFT-MOST SEATED MAN)                     */}
          {/* ======================================================== */}
          <g transform="translate(42, 94)">
            {/* Blue Chair */}
            {/* Chair Backrest */}
            <path d="M 32 60 C 22 60, 15 75, 16 110 L 18 128 C 18 135, 24 140, 32 140 H 60 C 65 140, 70 135, 70 128 L 68 110 C 66 75, 60 60, 32 60 Z" fill="#2563EB" opacity="0.85" />
            {/* Chair Seat Cushion */}
            <rect x="18" y="128" width="56" height="12" rx="5" fill="#3B82F6" />
            {/* Chair Legs */}
            <line x1="24" y1="140" x2="16" y2="198" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
            <line x1="68" y1="140" x2="64" y2="198" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
            <line x1="32" y1="140" x2="28" y2="192" stroke="#1D4ED8" strokeWidth="2.5" />
            <line x1="60" y1="140" x2="56" y2="192" stroke="#1D4ED8" strokeWidth="2.5" />

            {/* Man Figure */}
            {/* Head & Hair */}
            <circle cx="56" cy="42" r="11" fill="#FED7AA" />
            {/* Hair (Side profile) */}
            <path d="M 46 40 C 46 28, 64 26, 68 36 C 68 38, 62 38, 60 42 C 58 45, 52 45, 46 40 Z" fill="#1E293B" />
            <polygon points="65,39 68,43 64,43" fill="#FED7AA" /> {/* Ear/nose profile */}

            {/* Upper Body (Crisp White Shirt) */}
            <path d="M 44 54 C 44 54, 54 50, 64 54 C 70 56, 74 65, 74 80 L 75 106 C 75 110, 70 114, 65 114 H 42 C 38 114, 36 110, 36 106 L 37 78 C 37 65, 40 56, 44 54 Z" fill="#FFFFFF" filter="url(#scenDropShadow)" />
            {/* Collar line */}
            <path d="M 52 53 L 56 60 L 60 53" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />

            {/* Arms resting on lap */}
            <path d="M 68 62 L 78 88 L 84 104 C 84 106, 80 108, 76 108 L 60 108" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="80" cy="106" r="4.5" fill="#FED7AA" /> {/* Hand */}

            {/* Navy Pants & Seated Legs */}
            {/* Thighs */}
            <path d="M 40 110 L 88 110 C 95 110, 100 115, 100 124 L 98 140 H 40 Z" fill="#1E3A8A" />
            {/* Lower Legs (bent downwards to floor) */}
            <path d="M 88 124 L 92 188 C 92 192, 88 195, 84 195 L 82 195" fill="none" stroke="#1E3A8A" strokeWidth="13" strokeLinecap="round" />
            {/* Shoes */}
            <path d="M 82 194 H 102 C 104 194, 104 198, 100 200 H 78 Z" fill="#0F172A" />
          </g>

          {/* ======================================================== */}
          {/* PARTICIPANT 2 (MIDDLE SEATED WOMAN WITH TOP BUN)        */}
          {/* ======================================================== */}
          <g transform="translate(148, 102)">
            {/* Blue Chair */}
            <path d="M 28 55 C 20 55, 14 70, 15 105 L 16 123 C 16 130, 22 135, 30 135 H 56 C 61 135, 65 130, 65 123 L 64 105 C 62 70, 56 55, 28 55 Z" fill="#2563EB" opacity="0.85" />
            <rect x="16" y="123" width="54" height="12" rx="5" fill="#3B82F6" />
            <line x1="22" y1="135" x2="16" y2="193" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
            <line x1="62" y1="135" x2="68" y2="193" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />

            {/* Woman Figure */}
            {/* Head & Hair with Bun */}
            <circle cx="50" cy="38" r="10.5" fill="#FED7AA" />
            {/* Hair Bun on top */}
            <ellipse cx="44" cy="22" rx="6" ry="7" fill="#1E293B" />
            {/* Main Hair wrap */}
            <path d="M 42 36 C 42 26, 56 26, 59 34 C 59 36, 56 42, 48 42 Z" fill="#1E293B" />

            {/* Peach / Cream Knit Top */}
            <path d="M 38 48 C 38 48, 48 45, 58 48 C 64 51, 66 60, 66 74 L 66 102 C 66 106, 62 109, 58 109 H 38 C 34 109, 32 106, 32 102 L 32 74 C 32 60, 34 51, 38 48 Z" fill="#FFEDD5" filter="url(#scenDropShadow)" />
            {/* Arms resting */}
            <path d="M 62 58 L 70 82 L 76 98 L 62 102" fill="none" stroke="#FFEDD5" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="74" cy="100" r="4" fill="#FED7AA" />

            {/* Vibrant Orange Pants (from reference image) */}
            <path d="M 36 105 L 78 105 C 84 105, 88 110, 88 118 L 86 135 H 36 Z" fill="url(#scenOrangeGrad)" />
            {/* Lower Legs in Orange Trousers */}
            <path d="M 78 118 L 80 183" fill="none" stroke="#EA580C" strokeWidth="12" strokeLinecap="round" />
            {/* Beige/Mustard Flats */}
            <path d="M 76 186 H 92 C 95 186, 95 190, 90 192 H 72 Z" fill="#FEF08A" />
          </g>

          {/* ======================================================== */}
          {/* PARTICIPANT 1 (RIGHT SEATED WOMAN WITH TABLET/NOTEBOOK)  */}
          {/* ======================================================== */}
          <g transform="translate(254, 110)">
            {/* Blue Chair */}
            <path d="M 28 50 C 20 50, 14 65, 15 100 L 16 118 C 16 125, 22 130, 30 130 H 56 C 61 130, 65 125, 65 118 L 64 100 C 62 65, 56 50, 28 50 Z" fill="#2563EB" opacity="0.85" />
            <rect x="16" y="118" width="54" height="12" rx="5" fill="#3B82F6" />
            <line x1="22" y1="130" x2="18" y2="188" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
            <line x1="62" y1="130" x2="68" y2="188" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />

            {/* Woman Figure */}
            {/* Head & Long Hair */}
            <circle cx="50" cy="34" r="10.5" fill="#FED7AA" />
            {/* Long Dark Hair flowing over shoulder */}
            <path d="M 40 32 C 40 20, 60 20, 62 30 C 62 38, 60 52, 54 58 C 50 62, 44 58, 42 46 Z" fill="#1E293B" />

            {/* White Long-Sleeve Blouse */}
            <path d="M 38 44 C 38 44, 48 41, 58 44 C 64 47, 66 56, 66 70 L 66 98 C 66 102, 62 105, 58 105 H 38 C 34 105, 32 102, 32 98 L 32 70 C 32 56, 34 47, 38 44 Z" fill="#FFFFFF" filter="url(#scenDropShadow)" />

            {/* Arms holding Orange Notebook/Tablet on lap */}
            <path d="M 60 52 L 68 76 L 74 92" fill="none" stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />
            <circle cx="72" cy="94" r="4" fill="#FED7AA" />

            {/* Orange Notebook / Decision Tablet on Lap */}
            <rect x="62" y="90" width="22" height="15" rx="3" fill="#F97316" stroke="#FFFFFF" strokeWidth="0.8" />
            <line x1="66" y1="94" x2="78" y2="94" stroke="#FFFFFF" strokeWidth="0.8" />
            <line x1="66" y1="98" x2="75" y2="98" stroke="#FFFFFF" strokeWidth="0.8" />

            {/* Navy Tailored Trousers (Legs crossed at ankle) */}
            <path d="M 36 100 L 78 100 C 84 100, 88 105, 88 114 L 86 130 H 36 Z" fill="#1E3A8A" />
            {/* Crossed Legs */}
            <path d="M 76 114 L 88 155 L 102 178" fill="none" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
            <path d="M 68 114 L 74 150 L 78 178" fill="none" stroke="#172554" strokeWidth="11" strokeLinecap="round" />
            {/* Dark Flats */}
            <path d="M 98 178 H 112 C 114 178, 114 182, 110 184 H 94 Z" fill="#0F172A" />
            <path d="M 74 178 H 86 C 88 178, 88 182, 85 184 H 70 Z" fill="#0F172A" />
          </g>

          {/* ======================================================== */}
          {/* STANDING EASEL & INTERACTIVE PRESENTATION WHITEBOARD    */}
          {/* ======================================================== */}
          <g transform="translate(405, 66)">
            {/* Tripod Easel Stand Legs */}
            <line x1="68" y1="18" x2="8" y2="230" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="72" y1="18" x2="132" y2="230" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="70" y1="18" x2="70" y2="225" stroke="#1D4ED8" strokeWidth="2.5" />
            {/* Crossbar tray for markers */}
            <line x1="12" y1="165" x2="128" y2="165" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" />

            {/* Main Presentation Whiteboard */}
            <g transform="translate(10, 0)">
              {/* Whiteboard Shell */}
              <rect
                x="0"
                y="0"
                width="120"
                height="155"
                rx="8"
                fill="url(#whiteboardGrad)"
                stroke="#60A5FA"
                strokeWidth="1.8"
                filter="url(#scenDropShadow)"
              />

              {/* Whiteboard Header Text Lines */}
              <rect x="10" y="8" width="60" height="4" rx="2" fill="#1E3A8A" />
              <rect x="10" y="15" width="40" height="2.5" rx="1.2" fill="#94A3B8" />

              {/* Pie Chart (Top-Left) */}
              <g transform="translate(36, 42)">
                <circle cx="0" cy="0" r="18" fill="#93C5FD" />
                {/* Orange 35% Slice */}
                <path d="M 0 0 L 18 0 A 18 18 0 0 1 0 18 Z" fill="#F97316" />
                <circle cx="0" cy="0" r="7" fill="#FFFFFF" />
              </g>

              {/* Bullet / Text Metric Lines (Top-Right) */}
              <g transform="translate(68, 28)">
                <line x1="0" y1="6" x2="42" y2="6" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
                <line x1="0" y1="14" x2="36" y2="14" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="0" y1="22" x2="40" y2="22" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="0" y1="30" x2="28" y2="30" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              {/* Middle Bar Chart */}
              <g transform="translate(12, 70)" className="chart-bar-glow">
                {/* Blue Bars */}
                <rect x="4" y="14" width="4.5" height="16" rx="1.5" fill="#3B82F6" />
                <rect x="12" y="8" width="4.5" height="22" rx="1.5" fill="#3B82F6" />
                <rect x="20" y="12" width="4.5" height="18" rx="1.5" fill="#3B82F6" />
                <rect x="28" y="4" width="4.5" height="26" rx="1.5" fill="#3B82F6" />
                {/* Orange Comparative Bars */}
                <rect x="42" y="10" width="4.5" height="20" rx="1.5" fill="#F97316" />
                <rect x="50" y="6" width="4.5" height="24" rx="1.5" fill="#F97316" />
                <rect x="58" y="14" width="4.5" height="16" rx="1.5" fill="#F97316" />
                <rect x="66" y="2" width="4.5" height="28" rx="1.5" fill="#F97316" />
                {/* Baseline */}
                <line x1="0" y1="31" x2="76" y2="31" stroke="#CBD5E1" strokeWidth="1" />
              </g>

              {/* Bottom Area / Trend Curve Chart */}
              <g transform="translate(10, 108)">
                <rect x="0" y="0" width="100" height="38" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.8" />
                {/* Top Blue Wave Curve */}
                <path d="M 4 20 Q 25 8, 48 16 T 96 12 L 96 24 L 4 24 Z" fill="rgba(59, 130, 246, 0.2)" />
                <path d="M 4 20 Q 25 8, 48 16 T 96 12" fill="none" stroke="#2563EB" strokeWidth="1.5" />
                {/* Bottom Orange Wave Curve */}
                <path d="M 4 32 Q 28 22, 52 28 T 96 24 L 96 36 L 4 36 Z" fill="rgba(249, 115, 22, 0.2)" />
                <path d="M 4 32 Q 28 22, 52 28 T 96 24" fill="none" stroke="#EA580C" strokeWidth="1.5" />
              </g>
            </g>
          </g>

          {/* ======================================================== */}
          {/* STANDING PRESENTER WOMAN (FROM REFERENCE IMAGE)         */}
          {/* ======================================================== */}
          <g transform="translate(555, 52)">
            {/* Long Auburn / Chestnut Hair */}
            <path
              d="
                M 40 40
                C 35 22, 60 16, 68 28
                C 74 36, 76 65, 74 95
                C 72 108, 66 112, 62 110
                C 58 100, 60 85, 58 72
                C 56 60, 48 50, 40 40
                Z
              "
              fill="#9A3412"
            />

            {/* Head & Face (Facing left towards team & board) */}
            <circle cx="50" cy="38" r="11" fill="#FED7AA" />
            {/* Front Bangs / Hair Fringe */}
            <path d="M 40 34 C 40 25, 55 24, 60 32 C 55 35, 48 35, 42 38 Z" fill="#9A3412" />
            <polygon points="41,38 38,42 43,42" fill="#FED7AA" /> {/* Nose profile */}

            {/* White Blouse Inner Top */}
            <path d="M 42 49 L 58 49 L 56 78 L 44 78 Z" fill="#FFFFFF" />

            {/* Tailored Orange / Amber Blazer (Exact match to reference image) */}
            <path
              d="
                M 36 50
                C 36 50, 48 47, 62 50
                C 70 54, 75 64, 76 80
                L 74 125
                C 74 128, 68 132, 62 130
                L 50 115
                L 38 130
                C 32 132, 28 128, 28 125
                L 26 80
                C 26 64, 30 54, 36 50
                Z
              "
              fill="url(#scenOrangeGrad)"
              filter="url(#scenDropShadow)"
            />
            {/* Blazer Lapel Lines */}
            <path d="M 42 50 L 48 78 L 40 92" fill="none" stroke="#C2410C" strokeWidth="1.2" />
            <path d="M 58 50 L 52 78 L 60 92" fill="none" stroke="#C2410C" strokeWidth="1.2" />

            {/* Left Arm relaxing at side */}
            <path d="M 68 56 L 74 88 L 76 118" fill="none" stroke="#EA580C" strokeWidth="9" strokeLinecap="round" />
            <circle cx="76" cy="122" r="4.5" fill="#FED7AA" />

            {/* Right Arm EXTENDING & HOLDING POINTER PEN */}
            {/* Upper arm & forearm extending leftward to the whiteboard */}
            <path d="M 36 58 L 12 74 L -24 82" fill="none" stroke="#EA580C" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Hand */}
            <circle cx="-26" cy="82" r="4" fill="#FED7AA" />
            {/* Pointer Pen pointing to board */}
            <line x1="-26" y1="82" x2="-58" y2="76" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-59" cy="75.8" r="1.5" fill="#EF4444" /> {/* Pointer tip */}

            {/* Navy Tailored Trousers */}
            <path d="M 34 125 H 66 L 70 235 C 70 238, 64 240, 60 240 L 52 175 L 44 240 C 40 240, 34 238, 34 235 Z" fill="#1E3A8A" />
            {/* Left Leg Tapered */}
            <path d="M 40 125 L 36 235" fill="none" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
            {/* Right Leg Tapered */}
            <path d="M 60 125 L 64 235" fill="none" stroke="#172554" strokeWidth="11" strokeLinecap="round" />

            {/* Mustard / Yellow Flats */}
            <path d="M 30 236 H 48 C 50 236, 50 240, 46 242 H 26 Z" fill="#FBBF24" />
            <path d="M 58 236 H 76 C 78 236, 78 240, 74 242 H 54 Z" fill="#FBBF24" />
          </g>

        </g>

        {/* ======================================================== */}
        {/* 4. DUAL PROMINENT BOTTOM FLOATING BADGES                 */}
        {/* ======================================================== */}

        {/* --- LEFT FLOATING BADGE: BRANCHING LOGIC --- */}
        <g transform="translate(68, 422)">
          {/* Main Pill Shell */}
          <rect
            x="0"
            y="0"
            width="315"
            height="68"
            rx="34"
            fill="#021429"
            stroke="#00D2D4"
            strokeWidth="2"
            filter="url(#scenDropShadow)"
          />

          {/* Left Glowing Circle with Decision Tree Branch Icon */}
          <circle cx="44" cy="34" r="28" fill="#011933" stroke="#00D2D4" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Branching Tree Vector Icon */}
          <g transform="translate(44, 34)" filter="url(#scenGlowCyan)">
            {/* Root node */}
            <circle cx="-10" cy="0" r="3.5" fill="#00D2D4" />
            {/* Branches */}
            <path d="M -7 0 L 2 -8 L 10 -8" fill="none" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M -7 0 L 2 8 L 10 8" fill="none" stroke="#00D2D4" strokeWidth="1.8" strokeLinecap="round" />
            {/* Leaf nodes */}
            <circle cx="12" cy="-8" r="3" fill="#67C84A" />
            <circle cx="12" cy="8" r="3" fill="#F97316" />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="800" letterSpacing="0.02em">
            Branching logic:
          </text>
          <text x="88" y="50" fill="#00D2D4" fontSize="12" fontWeight="700">
            Consequential workplace scenarios
          </text>
        </g>

        {/* --- RIGHT FLOATING BADGE: DECISION MASTERY --- */}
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
            filter="url(#scenDropShadow)"
          />

          {/* Left Glowing Circle with Official HexaLearn Favicon Logo */}
          <circle cx="44" cy="34" r="28" fill="#011b15" stroke="#67C84A" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Official HexaLearn Favicon Logo in Circle (Precisely Centered) */}
          <g transform="translate(44, 34)">
            <image
              href={faviconUrl || '/hexalearn-favicon.png'}
              xlinkHref={faviconUrl || '/hexalearn-favicon.png'}
              x="-18"
              y="-18"
              width="36"
              height="36"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="800" letterSpacing="0.02em">
            Decision mastery:
          </text>
          <text x="88" y="50" fill="#67C84A" fontSize="12" fontWeight="700">
            Situational workplace judgment
          </text>
        </g>
      </svg>
    </div>
  );
};
