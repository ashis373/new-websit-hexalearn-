import React from 'react';

interface MoodleHeroGraphicProps {
  className?: string;
}

export const MoodleHeroGraphic: React.FC<MoodleHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`moodle-hero-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes moodleFloatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes moodleSignalFlow {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        .moodle-floating-node {
          transition: transform 0.25s ease, filter 0.25s ease;
        }
        .moodle-floating-node:hover {
          filter: drop-shadow(0 10px 20px rgba(249, 115, 22, 0.45)) !important;
        }
        .moodle-conduit {
          stroke-dasharray: 4 6;
          animation: moodleSignalFlow 2s linear infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 760 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 8, 24, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Enterprise Moodle LMS Development Architecture"
      >
        <defs>
          {/* Main Background Canvas Gradient */}
          <linearGradient id="moodleBg" x1="0" y1="0" x2="760" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#02091A" />
            <stop offset="50%" stopColor="#08142D" />
            <stop offset="100%" stopColor="#010714" />
          </linearGradient>

          {/* 3D Floating Squircle Card Background */}
          <linearGradient id="squircleBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F1F5F9" />
          </linearGradient>

          {/* Central Monitor Screen Frame */}
          <linearGradient id="monitorFrame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          {/* Screen Inner Background */}
          <linearGradient id="screenInner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#EEF2F6" />
          </linearGradient>

          {/* Moodle Orange Gradients */}
          <linearGradient id="moodleOrange" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>

          {/* Blue Book Gradient */}
          <linearGradient id="blueBookCover" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          {/* Orange Book Gradient */}
          <linearGradient id="orangeBookCover" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C2410C" />
            <stop offset="50%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>

          {/* Mortarboard Cap Gradients */}
          <linearGradient id="mortarboardGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="50%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="mortarboardBrightGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B4B64" />
            <stop offset="50%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* Drop Shadows */}
          <filter id="monitorShadow" x="-10%" y="-10%" width="120%" height="125%">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#000000" floodOpacity="0.55" />
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#F97316" floodOpacity="0.15" />
          </filter>

          <filter id="nodeShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity="0.35" />
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#F97316" floodOpacity="0.2" />
          </filter>

          <filter id="bookShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="-4" dy="12" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
          </filter>

          <filter id="phoneShadow" x="-15%" y="-10%" width="130%" height="120%">
            <feDropShadow dx="-6" dy="12" stdDeviation="12" floodColor="#000000" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* 1. Base Canvas Background */}
        <rect width="760" height="480" rx="24" fill="url(#moodleBg)" />

        {/* 2. Large Background 3D Radial Sphere Accents */}
        <circle cx="340" cy="220" r="160" fill="#1D4ED8" opacity="0.18" filter="blur(70px)" />
        <circle cx="620" cy="160" r="140" fill="#F97316" opacity="0.16" filter="blur(75px)" />
        <circle cx="120" cy="380" r="120" fill="#00D2D4" opacity="0.12" filter="blur(65px)" />

        {/* Large Decorative 3D Ring behind monitor */}
        <circle cx="350" cy="220" r="145" fill="none" stroke="#2563EB" strokeWidth="24" opacity="0.12" />
        <path d="M 520 60 C 660 120, 720 280, 680 400" stroke="#F97316" strokeWidth="18" fill="none" opacity="0.15" strokeLinecap="round" />

        {/* =========================================================================
            3. CONNECTING CIRCUIT CONDUITS & DATA LINES
        ========================================================================= */}
        {/* Line from Code block to Monitor */}
        <path d="M 180 145 C 220 145, 230 200, 270 200" stroke="#00D2D4" strokeWidth="2" fill="none" className="moodle-conduit" />
        {/* Line from Puzzle block to Monitor */}
        <path d="M 185 275 C 220 275, 235 250, 270 250" stroke="#F97316" strokeWidth="2" fill="none" className="moodle-conduit" />
        {/* Line from Cloud block to Monitor */}
        <path d="M 445 88 C 445 115, 415 115, 415 130" stroke="#38BDF8" strokeWidth="2" fill="none" className="moodle-conduit" />
        {/* Line from Gear block to Monitor */}
        <path d="M 625 109 C 610 125, 580 122, 555 130" stroke="#818CF8" strokeWidth="2" fill="none" className="moodle-conduit" />
        {/* Line from Analytics block to Phone/Monitor */}
        <path d="M 695 185 C 670 185, 650 200, 645 210" stroke="#00D2D4" strokeWidth="2" fill="none" className="moodle-conduit" />

        {/* =========================================================================
            4. FLOATING 3D CAPABILITY SQUIRCLE BLOCKS (Matching Reference Image)
        ========================================================================= */}

        {/* NODE 1: TOP-LEFT CODE BLOCK </ > */}
        <g className="moodle-floating-node" filter="url(#nodeShadow)" transform="translate(140, 85)">
          <rect width="64" height="64" rx="18" fill="url(#squircleBg)" stroke="#E2E8F0" strokeWidth="1.5" />
          <path d="M 23 32 L 29 25 M 23 32 L 29 39" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 41 32 L 35 25 M 41 32 L 35 39" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="33" y1="23" x2="31" y2="41" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* NODE 2: BOTTOM-LEFT ORANGE PUZZLE BLOCK (PLUGINS) */}
        <g className="moodle-floating-node" filter="url(#nodeShadow)" transform="translate(130, 240)">
          <rect width="64" height="64" rx="18" fill="url(#squircleBg)" stroke="#E2E8F0" strokeWidth="1.5" />
          {/* Orange 3D Puzzle Piece */}
          <path
            d="M 24 24 H 30 C 30 22, 32 20, 34 20 C 36 20, 38 22, 38 24 H 44 V 30 C 46 30, 48 32, 48 34 C 48 36, 46 38, 44 38 V 44 H 38 C 38 42, 36 40, 34 40 C 32 40, 30 42, 30 44 H 24 V 38 C 22 38, 20 36, 20 34 C 20 32, 22 30, 24 30 Z"
            fill="url(#moodleOrange)"
          />
        </g>

        {/* NODE 3: TOP-CENTER CLOUD UPLOAD BLOCK */}
        <g className="moodle-floating-node" filter="url(#nodeShadow)" transform="translate(415, 20)">
          <rect width="68" height="68" rx="20" fill="url(#squircleBg)" stroke="#E2E8F0" strokeWidth="1.5" />
          {/* Blue Cloud Icon */}
          <path
            d="M 24 42 C 20 42, 18 39, 18 36 C 18 32, 22 30, 24 30 C 25 24, 30 22, 35 22 C 40 22, 45 25, 46 29 C 49 29, 52 32, 52 35 C 52 39, 49 42, 45 42 Z"
            fill="#3B82F6"
          />
          {/* White Upload Arrow */}
          <path d="M 35 29 L 30 34 H 33 V 40 H 37 V 34 H 40 Z" fill="#FFFFFF" />
        </g>

        {/* NODE 4: TOP-RIGHT SETTINGS GEAR BLOCK */}
        <g className="moodle-floating-node" filter="url(#nodeShadow)" transform="translate(605, 45)">
          <rect width="64" height="64" rx="18" fill="url(#squircleBg)" stroke="#E2E8F0" strokeWidth="1.5" />
          {/* Gear Icon */}
          <path
            d="M 32 23 C 33 23, 34 24, 34 25 L 35 27 C 36 27, 37 28, 38 29 L 40 28 C 41 28, 42 28, 43 29 L 45 31 C 45 32, 45 33, 45 34 L 43 36 C 44 37, 44 38, 45 39 L 47 40 C 48 40, 48 41, 48 42 L 48 44 C 48 45, 47 46, 46 47 L 44 47 C 43 48, 42 49, 41 50 L 42 52 C 42 53, 42 54, 41 55 L 39 57 C 38 57, 37 57, 36 57 L 34 55 C 33 56, 32 56, 31 57 L 30 59 C 30 60, 29 60, 28 60 L 26 60"
            fill="none"
          />
          <circle cx="32" cy="32" r="13" fill="#0F172A" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
          {/* Gear Teeth */}
          <rect x="29.5" y="15" width="5" height="6" rx="2" fill="#0F172A" />
          <rect x="29.5" y="43" width="5" height="6" rx="2" fill="#0F172A" />
          <rect x="15" y="29.5" width="6" height="5" rx="2" fill="#0F172A" />
          <rect x="43" y="29.5" width="6" height="5" rx="2" fill="#0F172A" />
          <rect x="19.5" y="19.5" width="5" height="5" rx="1.5" fill="#0F172A" transform="rotate(45 22 22)" />
          <rect x="39.5" y="39.5" width="5" height="5" rx="1.5" fill="#0F172A" transform="rotate(45 42 42)" />
          <rect x="19.5" y="39.5" width="5" height="5" rx="1.5" fill="#0F172A" transform="rotate(-45 22 42)" />
          <rect x="39.5" y="19.5" width="5" height="5" rx="1.5" fill="#0F172A" transform="rotate(-45 42 22)" />
        </g>

        {/* NODE 5: RIGHT ANALYTICS BAR CHART BLOCK */}
        <g className="moodle-floating-node" filter="url(#nodeShadow)" transform="translate(695, 150)">
          <rect width="64" height="64" rx="18" fill="url(#squircleBg)" stroke="#E2E8F0" strokeWidth="1.5" />
          {/* Blue Bar Chart */}
          <rect x="20" y="35" width="6" height="13" rx="2" fill="#00D2D4" />
          <rect x="29" y="28" width="6" height="20" rx="2" fill="#38BDF8" />
          <rect x="38" y="22" width="6" height="26" rx="2" fill="#2563EB" />
        </g>

        {/* =========================================================================
            5. CENTRAL 3D-STYLE MOODLE DESKTOP / TABLET MONITOR
            x: 270, y: 130, width: 375, height: 260
        ========================================================================= */}
        <g id="moodleCentralScreen" filter="url(#monitorShadow)">
          {/* Monitor Outer Shell with Soft Bezel */}
          <rect x="270" y="130" width="375" height="260" rx="18" fill="url(#monitorFrame)" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Top Window Header Bar */}
          <path d="M 270 148 C 270 138, 278 130, 288 130 H 627 C 637 130, 645 138, 645 148 V 162 H 270 Z" fill="#0E1B38" />
          {/* Window Action Dots */}
          <circle cx="286" cy="146" r="4.5" fill="#EF4444" />
          <circle cx="298" cy="146" r="4.5" fill="#F59E0B" />
          <circle cx="310" cy="146" r="4.5" fill="#10B981" />

          {/* Screen Content Canvas */}
          <rect x="274" y="162" width="367" height="224" fill="url(#screenInner)" />

          {/* =====================================================
              A. LEFT NAVIGATION RAIL
          ===================================================== */}
          <rect x="274" y="162" width="38" height="224" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
          
          {/* Home Icon */}
          <g transform="translate(285, 178)">
            <path d="M 2 8 L 8 2 L 14 8 V 14 H 2 Z" fill="#3B82F6" />
          </g>
          {/* User Icon */}
          <g transform="translate(285, 206)">
            <circle cx="8" cy="4" r="3.5" fill="#94A3B8" />
            <path d="M 2 13 C 2 9.5, 5 8, 8 8 C 11 8, 14 9.5, 14 13 Z" fill="#94A3B8" />
          </g>
          {/* Book / Courses Icon */}
          <g transform="translate(285, 234)">
            <rect x="3" y="2" width="10" height="12" rx="1.5" fill="#F97316" />
            <line x1="5" y1="5" x2="11" y2="5" stroke="#FFFFFF" strokeWidth="1" />
            <line x1="5" y1="8" x2="11" y2="8" stroke="#FFFFFF" strokeWidth="1" />
          </g>
          {/* Analytics Icon */}
          <g transform="translate(285, 262)">
            <rect x="2" y="7" width="2.5" height="6" rx="0.8" fill="#94A3B8" />
            <rect x="6.5" y="4" width="2.5" height="9" rx="0.8" fill="#94A3B8" />
            <rect x="11" y="2" width="2.5" height="11" rx="0.8" fill="#94A3B8" />
          </g>
          {/* Settings Icon */}
          <g transform="translate(285, 290)">
            <circle cx="8" cy="8" r="4.5" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="8" cy="8" r="1.5" fill="#94A3B8" />
          </g>

          {/* =====================================================
              B. MAIN SCREEN HEADER WITH MOODLE LOGO
          ===================================================== */}
          <g transform="translate(324, 172)">
            {/* Black Graduation Cap over 'm' */}
            <polygon points="12,3 2,7 12,11 22,7" fill="#0F172A" />
            <polygon points="7,8 7,13 12,15 17,13 17,8" fill="#0F172A" />
            {/* Cap Tassel */}
            <path d="M 22 7 L 23 12 L 23.5 15" stroke="#F97316" strokeWidth="1.2" strokeLinecap="round" />

            {/* Moodle Orange Typography */}
            <text x="12" y="23" fill="#F97316" fontSize="21" fontWeight="800" fontFamily="sans-serif" letterSpacing="-0.03em">
              moodle
            </text>
          </g>

          {/* =====================================================
              C. MAIN DASHBOARD CONTENT AREA
          ===================================================== */}
          {/* Featured Course Banner Card */}
          <g transform="translate(324, 206)">
            <rect width="190" height="48" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            
            {/* Orange Badge with Graduation Cap */}
            <rect x="8" y="8" width="32" height="32" rx="6" fill="url(#moodleOrange)" />
            <polygon points="24,18 16,22 24,26 32,22" fill="#FFFFFF" />
            <path d="M 20 23.5 V 27 C 20 28.5, 24 30, 24 30 C 24 30, 28 28.5, 28 27 V 23.5" fill="#FFFFFF" />

            {/* Course Title & Progress Bar */}
            <rect x="48" y="12" width="75" height="7" rx="3.5" fill="#0F172A" />
            <rect x="48" y="24" width="130" height="4.5" rx="2" fill="#E2E8F0" />
            <rect x="48" y="24" width="98" height="4.5" rx="2" fill="#F97316" />
            <rect x="48" y="33" width="50" height="5" rx="2.5" fill="#94A3B8" />
          </g>

          {/* 3 Activity Cards in a Row below Banner */}
          <g transform="translate(324, 262)">
            {/* Card 1: Blue Document / Assignment */}
            <rect x="0" y="0" width="58" height="52" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="8" y="8" width="18" height="18" rx="5" fill="#3B82F6" />
            <path d="M 14 13 H 20 M 14 16 H 20 M 14 19 H 18" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
            <rect x="8" y="32" width="40" height="4" rx="2" fill="#64748B" />
            <rect x="8" y="40" width="28" height="3" rx="1.5" fill="#94A3B8" />

            {/* Card 2: Orange Community / Cohorts */}
            <rect x="66" y="0" width="58" height="52" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="74" y="8" width="18" height="18" rx="5" fill="#F97316" />
            <circle cx="83" cy="15" r="3" fill="#FFFFFF" />
            <path d="M 78 22 C 78 19.5, 80.5 19, 83 19 C 85.5 19, 88 19.5, 88 22 Z" fill="#FFFFFF" />
            <rect x="74" y="32" width="40" height="4" rx="2" fill="#64748B" />
            <rect x="74" y="40" width="28" height="3" rx="1.5" fill="#94A3B8" />

            {/* Card 3: Green Growth / Analytics */}
            <rect x="132" y="0" width="58" height="52" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="140" y="8" width="18" height="18" rx="5" fill="#10B981" />
            <rect x="144" y="17" width="2.5" height="5" rx="0.5" fill="#FFFFFF" />
            <rect x="148" y="14" width="2.5" height="8" rx="0.5" fill="#FFFFFF" />
            <rect x="152" y="12" width="2.5" height="10" rx="0.5" fill="#FFFFFF" />
            <rect x="140" y="32" width="40" height="4" rx="2" fill="#64748B" />
            <rect x="140" y="40" width="28" height="3" rx="1.5" fill="#94A3B8" />
          </g>

          {/* =====================================================
              D. RIGHT SIDEBAR PANEL
          ===================================================== */}
          <g transform="translate(524, 172)">
            <rect width="105" height="142" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            
            {/* Course Preview Image Card with Mountains */}
            <rect x="8" y="8" width="89" height="52" rx="6" fill="#3B82F6" />
            <circle cx="24" cy="24" r="6" fill="#FFFFFF" opacity="0.6" />
            <polygon points="12,52 38,28 54,44 68,34 88,52" fill="#2563EB" />
            <polygon points="34,52 48,38 64,52" fill="#1D4ED8" />

            {/* Sidebar Module Item 1 */}
            <circle cx="16" cy="74" r="5" fill="#3B82F6" />
            <rect x="26" y="70" width="54" height="4" rx="2" fill="#0F172A" />
            <rect x="26" y="77" width="38" height="3" rx="1.5" fill="#94A3B8" />

            {/* Sidebar Module Item 2 */}
            <circle cx="16" cy="94" r="5" fill="#3B82F6" />
            <rect x="26" y="90" width="50" height="4" rx="2" fill="#0F172A" />
            <rect x="26" y="97" width="32" height="3" rx="1.5" fill="#94A3B8" />

            {/* Sidebar Module Item 3 */}
            <circle cx="16" cy="114" r="5" fill="#10B981" />
            <rect x="26" y="110" width="58" height="4" rx="2" fill="#0F172A" />
            <rect x="26" y="117" width="42" height="3" rx="1.5" fill="#94A3B8" />
          </g>
        </g>

        {/* =========================================================================
            6. FOREGROUND LEFT: ACADEMIC BOOKS & GRADUATION CAP (MORTARBOARD)
            x: 45 to 260, y: 310 to 455
        ========================================================================= */}
        <g id="academicBooksAndCap" filter="url(#bookShadow)">
          {/* BOTTOM ORANGE HARDCOVER BOOK */}
          {/* Bottom Shadow */}
          <rect x="52" y="426" width="195" height="28" rx="6" fill="#020817" opacity="0.4" />
          {/* Orange Cover Base */}
          <rect x="46" y="410" width="202" height="22" rx="5" fill="url(#orangeBookCover)" />
          {/* Book Spine Edge Accent */}
          <path d="M 46 410 C 44 410, 42 414, 42 421 C 42 428, 44 432, 46 432 Z" fill="#9A3412" />
          {/* White Page Block */}
          <rect x="56" y="413" width="190" height="15" fill="#F8FAFC" />
          <line x1="62" y1="416" x2="242" y2="416" stroke="#E2E8F0" strokeWidth="0.8" />
          <line x1="62" y1="420" x2="242" y2="420" stroke="#E2E8F0" strokeWidth="0.8" />
          <line x1="62" y1="424" x2="242" y2="424" stroke="#E2E8F0" strokeWidth="0.8" />
          {/* Orange Top Cover Rim */}
          <rect x="46" y="408" width="202" height="4" rx="2" fill="#FB923C" />

          {/* TOP ROYAL BLUE HARDCOVER BOOK */}
          <rect x="62" y="380" width="182" height="22" rx="5" fill="url(#blueBookCover)" />
          {/* Blue Spine Edge Accent */}
          <path d="M 62 380 C 60 380, 58 384, 58 391 C 58 398, 60 402, 62 402 Z" fill="#1E3A8A" />
          {/* White Page Block */}
          <rect x="72" y="383" width="170" height="15" fill="#F8FAFC" />
          <line x1="78" y1="386" x2="238" y2="386" stroke="#E2E8F0" strokeWidth="0.8" />
          <line x1="78" y1="390" x2="238" y2="390" stroke="#E2E8F0" strokeWidth="0.8" />
          <line x1="78" y1="394" x2="238" y2="394" stroke="#E2E8F0" strokeWidth="0.8" />
          {/* Blue Top Cover Rim */}
          <rect x="62" y="378" width="182" height="4" rx="2" fill="#60A5FA" />

          {/* =====================================================
              CLASSIC GRADUATION CAP (MORTARBOARD) - HIGH CONTRAST ILLUMINATION
          ===================================================== */}
          {/* Backlight glow behind cap to guarantee high visibility against dark background */}
          <circle cx="155" cy="330" r="70" fill="#38BDF8" opacity="0.3" filter="blur(26px)" />

          {/* Skull Cap Headband resting on book */}
          <path d="M 125 352 C 125 368, 185 368, 185 352 L 182 344 C 182 356, 128 356, 128 344 Z" fill="#1E293B" stroke="#60A5FA" strokeWidth="0.8" />
          <ellipse cx="155" cy="346" rx="28" ry="8" fill="#253549" stroke="#60A5FA" strokeWidth="0.8" />

          {/* Mortarboard Diamond Top (3D Perspective) */}
          <polygon
            points="155,302 225,324 155,346 85,324"
            fill="url(#mortarboardBrightGrad)"
            stroke="#93C5FD"
            strokeWidth="2.2"
          />

          {/* Diamond Edge Thickness */}
          <polygon points="85,324 155,346 155,350 85,328" fill="#1E293B" stroke="#60A5FA" strokeWidth="0.5" />
          <polygon points="155,346 225,324 225,328 155,350" fill="#253549" stroke="#60A5FA" strokeWidth="0.5" />

          {/* Golden Center Button */}
          <ellipse cx="155" cy="324" rx="5" ry="3.2" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="0.8" />

          {/* Flowing Golden/Orange Tassel */}
          <path
            d="M 155 324 C 172 328, 188 335, 192 348 C 195 358, 195 375, 195 385"
            stroke="#FBBF24"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Hanging Tassel Fringe */}
          <rect x="190" y="384" width="10" height="16" rx="3" fill="#F59E0B" />
          <polygon points="190,400 200,400 195,406" fill="#D97706" />
        </g>

        {/* =========================================================================
            7. FOREGROUND RIGHT: MOODLE MOBILE APP SMARTPHONE
            x: 630 to 735, y: 250 to 455
        ========================================================================= */}
        {/* Mobile Smartphone */}
        <g id="moodleSmartphone" filter="url(#phoneShadow)" transform="translate(632, 255)">
          {/* Phone Shell */}
          <rect width="82" height="168" rx="14" fill="#0B132B" stroke="#FFFFFF" strokeWidth="2" />
          
          {/* Phone Screen */}
          <rect x="3.5" y="3.5" width="75" height="161" rx="11" fill="#FFFFFF" />

          {/* Dynamic Island / Notch */}
          <rect x="28" y="7" width="26" height="5" rx="2.5" fill="#000000" />

          {/* Moodle Mobile Header */}
          <g transform="translate(24, 20)">
            {/* Tiny Cap over 'm' */}
            <polygon points="17,3 13,5 17,7 21,5" fill="#0F172A" />
            <text x="17" y="16" fill="#F97316" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
              m
            </text>
          </g>

          {/* Course Card 1: Orange in Mobile */}
          <g transform="translate(10, 42)">
            <rect width="62" height="26" rx="5" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="0.8" />
            <rect x="5" y="5" width="14" height="14" rx="3" fill="#F97316" />
            <polygon points="12,9 8,11 12,13 16,11" fill="#FFFFFF" />
            <rect x="23" y="7" width="30" height="3.5" rx="1.5" fill="#0F172A" />
            <rect x="23" y="13" width="20" height="3" rx="1" fill="#94A3B8" />
          </g>

          {/* Course Card 2: Blue in Mobile */}
          <g transform="translate(10, 74)">
            <rect width="62" height="26" rx="5" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="0.8" />
            <rect x="5" y="5" width="14" height="14" rx="3" fill="#3B82F6" />
            <path d="M 9 10 H 15 M 9 13 H 13" stroke="#FFFFFF" strokeWidth="1" />
            <rect x="23" y="7" width="32" height="3.5" rx="1.5" fill="#0F172A" />
            <rect x="23" y="13" width="18" height="3" rx="1" fill="#94A3B8" />
          </g>

          {/* Activity Item in Mobile */}
          <g transform="translate(10, 106)">
            <rect width="62" height="20" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.6" />
            <circle cx="12" cy="10" r="4" fill="#10B981" />
            <rect x="20" y="8" width="34" height="3.5" rx="1.5" fill="#0F172A" />
          </g>

          {/* Mobile Bottom Navigation Bar */}
          <g transform="translate(10, 134)">
            <rect width="62" height="18" rx="5" fill="#0F172A" />
            <circle cx="15" cy="9" r="3" fill="#F97316" />
            <circle cx="31" cy="9" r="2.5" fill="#64748B" />
            <circle cx="47" cy="9" r="2.5" fill="#64748B" />
            {/* Home Bar */}
            <rect x="20" y="24" width="22" height="1.5" rx="0.75" fill="#0F172A" />
          </g>
        </g>
      </svg>
    </div>
  );
};

