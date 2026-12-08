import React, { useState } from 'react';

interface ScormXapiHeroGraphicProps {
  className?: string;
}

/**
 * ScormXapiHeroGraphic
 * High-fidelity vector architecture graphic matching the reference illustration:
 * - Central friendly learning architect guide with polished 3D bob hair, charming face & expressive eyes,
 *   natural arm pose with bent elbows gesturing towards both standards
 * - Top glowing 3D directional arrows: Golden-yellow curving left to SCORM, Cyan-blue curving right to xAPI
 * - Left SCORM Platform: Glowing cyber pedestal, glossy SCORM card with graduation cap badge, 
 *   constellation network, and 6 orbiting feature badges (Video, Manifest, Bar Chart, Media, Quiz, Learner)
 * - Right xAPI Ecosystem: Glowing cyber dais, modern laptop with "{xAPI}" screen, 
 *   and 7 satellite badges arranged completely clear and unobstructed around the laptop
 * - Interactive hover tooltips & dual-standard telemetry inspector
 */
export const ScormXapiHeroGraphic: React.FC<ScormXapiHeroGraphicProps> = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState<'both' | 'scorm' | 'xapi'>('both');
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  return (
    <div
      className={`scorm-xapi-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none'
      }}
      aria-label="HexaLearn SCORM and xAPI course integration dual tracking architecture"
      role="img"
    >
      <style>{`
        @keyframes arrowGlowAmber {
          0%, 100% { filter: drop-shadow(0 0 6px rgba(255, 184, 0, 0.45)) drop-shadow(0 0 16px rgba(255, 140, 0, 0.25)); }
          50% { filter: drop-shadow(0 0 12px rgba(255, 200, 0, 0.85)) drop-shadow(0 0 24px rgba(255, 160, 0, 0.45)); }
        }
        @keyframes arrowGlowTeal {
          0%, 100% { filter: drop-shadow(0 0 6px rgba(0, 210, 212, 0.45)) drop-shadow(0 0 16px rgba(37, 99, 235, 0.25)); }
          50% { filter: drop-shadow(0 0 12px rgba(0, 230, 235, 0.85)) drop-shadow(0 0 24px rgba(56, 189, 248, 0.45)); }
        }
        @keyframes scormCardHover {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes xapiLaptopHover {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes orbitDashFlow {
          from { stroke-dashoffset: 60; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes guideFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        .scorm-gold-arrow {
          animation: arrowGlowAmber 3.2s ease-in-out infinite;
          transform-origin: center;
        }
        .xapi-cyan-arrow {
          animation: arrowGlowTeal 3.2s ease-in-out infinite;
          transform-origin: center;
        }
        .scorm-pedestal-group {
          animation: scormCardHover 4.5s ease-in-out infinite;
        }
        .xapi-laptop-group {
          animation: xapiLaptopHover 4.5s ease-in-out infinite 0.75s;
        }
        .orbit-flow-line {
          animation: orbitDashFlow 8s linear infinite;
        }
        .guide-character-group {
          animation: guideFloat 5s ease-in-out infinite;
        }
        .interactive-badge {
          transform-box: fill-box;
          transform-origin: 50% 50%;
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
          cursor: pointer;
          will-change: transform;
        }
        .interactive-badge:hover {
          transform: scale(1.10);
          filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.95));
        }
      `}</style>

      {/* Main Vector SVG */}
      <svg
        viewBox="0 0 940 400"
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
          {/* Filters */}
          <filter id="heroArrowGlowGold" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="heroArrowGlowCyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="podiumCyanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="softFaceBlush" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>

          <filter id="card3DDepth" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000e29" floodOpacity="0.85" />
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#001438" floodOpacity="0.5" />
          </filter>

          <filter id="badge3DShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#00091d" floodOpacity="0.6" />
          </filter>

          <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <linearGradient id="mainSceneBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#04122d" />
            <stop offset="50%" stopColor="#020a1c" />
            <stop offset="100%" stopColor="#010613" />
          </linearGradient>

          {/* Arrow Gradients */}
          <linearGradient id="goldArrowGrad" x1="100%" y1="10%" x2="0%" y2="90%">
            <stop offset="0%" stopColor="#FFF275" />
            <stop offset="35%" stopColor="#FFB800" />
            <stop offset="100%" stopColor="#FF7700" />
          </linearGradient>

          <linearGradient id="goldArrowBevel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FF9500" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="cyanArrowGrad" x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="40%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <linearGradient id="cyanArrowBevel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0090B0" stopOpacity="0.2" />
          </linearGradient>

          {/* Pedestal Gradients */}
          <linearGradient id="pedestalRimCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0080A0" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#0080A0" />
          </linearGradient>

          <linearGradient id="pedestalBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#03254C" />
            <stop offset="100%" stopColor="#010D20" />
          </linearGradient>

          <linearGradient id="pedestalRimBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          {/* Card Gradients */}
          <linearGradient id="scormCardFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="80%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          <linearGradient id="scormBadgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          {/* Laptop Gradients */}
          <linearGradient id="laptopLidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="laptopScreenFace" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#EDF4FD" />
          </linearGradient>

          <linearGradient id="laptopBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* Refined 3D Avatar Gradients */}
          <linearGradient id="hairBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="35%" stopColor="#1E3A8A" />
            <stop offset="80%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0B132B" />
          </linearGradient>

          <linearGradient id="hairFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="60%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>

          <linearGradient id="hairHighlightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="skinToneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7F2" />
            <stop offset="45%" stopColor="#FDE4D0" />
            <stop offset="85%" stopColor="#FDC49F" />
            <stop offset="100%" stopColor="#F5A376" />
          </linearGradient>

          <radialGradient id="eyeIrisGrad" cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="45%" stopColor="#0284C7" />
            <stop offset="80%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0F172A" />
          </radialGradient>

          <linearGradient id="blouseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F8FAFC" />
            <stop offset="85%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          <linearGradient id="pantsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          {/* Ambient Lighting Radials */}
          <radialGradient id="goldAmbient" cx="28%" cy="20%" r="40%">
            <stop offset="0%" stopColor="#FFB800" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#FF8A00" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#020a1c" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cyanAmbient" cx="72%" cy="20%" r="40%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#0284C7" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#020a1c" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="centerGuideAmbient" cx="50%" cy="55%" r="45%">
            <stop offset="0%" stopColor="#00529B" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#00D2D4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#020a1c" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="scormPodiumAmbient" cx="20%" cy="80%" r="35%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.26" />
            <stop offset="70%" stopColor="#04122d" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="xapiPodiumAmbient" cx="80%" cy="80%" r="35%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.26" />
            <stop offset="70%" stopColor="#04122d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. BACKGROUND CANVAS WITH RICH AMBIENT GLOWS */}
        <rect width="940" height="400" rx="24" fill="url(#mainSceneBg)" stroke="rgba(0, 210, 212, 0.22)" strokeWidth="1.2" />

        {/* Ambient atmospheric radial light pools */}
        <rect width="940" height="400" rx="24" fill="url(#goldAmbient)" />
        <rect width="940" height="400" rx="24" fill="url(#cyanAmbient)" />
        <rect width="940" height="400" rx="24" fill="url(#centerGuideAmbient)" />
        <rect width="940" height="400" rx="24" fill="url(#scormPodiumAmbient)" />
        <rect width="940" height="400" rx="24" fill="url(#xapiPodiumAmbient)" />

        {/* Tech background flow lines */}
        <path
          d="M 40,360 C 140,350 200,310 240,260 C 280,210 320,180 470,180 C 620,180 660,210 700,260 C 740,310 800,350 900,360"
          stroke="rgba(0, 210, 212, 0.12)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 60,375 C 160,365 220,335 270,285 C 320,235 380,210 470,210 C 560,210 620,235 670,285 C 720,335 780,365 880,375"
          stroke="rgba(56, 189, 248, 0.1)"
          strokeWidth="1.2"
          fill="none"
        />

        {/* =========================================================================
            2. TOP 3D DIRECTIONAL GLOW ARROWS
            ========================================================================= */}
        {/* Left Arrow: Curved 3D Golden-Yellow Arrow pointing to SCORM */}
        

        {/* Right Arrow: Curved 3D Cyan-Blue Arrow pointing to xAPI */}
        

        {/* =========================================================================
            3. LEFT SIDE: SCORM ARCHITECTURE & CONSTELLATION
            ========================================================================= */}
        <g
          id="scorm-system"
          className="scorm-pedestal-group"
          style={{
            opacity: activeTab === 'xapi' ? 0.45 : 1,
            transition: 'opacity 0.3s'
          }}
        >
          {/* Cyber Pedestal Dais */}
          <g id="scorm-pedestal">
            <ellipse cx="190" cy="350" rx="130" ry="26" fill="url(#pedestalBaseGrad)" stroke="url(#pedestalRimCyan)" strokeWidth="2.5" filter="url(#podiumCyanGlow)" />
            <ellipse cx="190" cy="342" rx="112" ry="20" fill="#021B3D" stroke="#00D2D4" strokeWidth="1.5" />
            <ellipse cx="190" cy="336" rx="94" ry="14" fill="#00D2D4" fillOpacity="0.28" />
            <ellipse cx="190" cy="336" rx="72" ry="9" fill="#FFFFFF" fillOpacity="0.4" />
          </g>

          {/* Constellation Circuit Splines connecting SCORM card to 6 orbiting feature badges */}
          <g id="scorm-constellation-lines">
            <path d="M 130,270 Q 100,225 82,185" stroke="#00D2D4" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.85" className="orbit-flow-line" />
            <path d="M 170,270 Q 155,200 170,140" stroke="#00D2D4" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.85" className="orbit-flow-line" />
            <path d="M 220,270 Q 255,215 275,185" stroke="#00D2D4" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.85" className="orbit-flow-line" />
            <path d="M 100,310 Q 70,290 52,258" stroke="#00D2D4" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.75" className="orbit-flow-line" />
            <path d="M 160,270 Q 162,255 168,235" stroke="#00D2D4" strokeWidth="1.6" opacity="0.6" />
            <path d="M 270,300 Q 288,285 292,265" stroke="#00D2D4" strokeWidth="1.6" opacity="0.6" />

            <path d="M 82,185 Q 125,150 170,140" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.2" />
            <path d="M 170,140 Q 225,150 275,185" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.2" />
            <path d="M 82,185 Q 55,220 52,258" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />
            <path d="M 275,185 Q 295,225 292,265" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.2" />

            <circle cx="120" cy="165" r="3" fill="#00D2D4" filter="url(#nodeGlow)" />
            <circle cx="225" cy="160" r="3" fill="#00D2D4" filter="url(#nodeGlow)" />
            <circle cx="68" cy="220" r="2.5" fill="#00D2D4" />
            <circle cx="285" cy="225" r="2.5" fill="#00D2D4" />
          </g>

          {/* 6 Circular Feature Badges in the SCORM Arc — WITH HIT BUFFER CIRCLE TO PREVENT JERK */}
          {/* Badge 1: Video / Play Button */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('SCORM video courseware: Embedded streaming and bookmarking')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="82" cy="185" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="82" cy="185" r="19" fill="#FFFFFF" stroke="#00D2D4" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <polygon points="76,177 91,185 76,193" fill="#0284C7" />
          </g>

          {/* Badge 2: Document / Manifest XML */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('imsmanifest.xml: SCORM 1.2/2004 schema packaging')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="170" cy="140" r="28" fill="transparent" pointerEvents="all" />
            <circle cx="170" cy="140" r="20" fill="#FFFFFF" stroke="#00D2D4" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <path d="M 162,130 L 174,130 L 179,135 L 179,150 L 162,150 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" strokeLinejoin="round" />
            <line x1="165" y1="137" x2="173" y2="137" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="165" y1="141" x2="176" y2="141" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="165" y1="145" x2="172" y2="145" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Badge 3: Bar Chart / Analytics */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('LMS completion & mastery score: Raw, min, and max score capture')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="275" cy="185" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="275" cy="185" r="19" fill="#FFFFFF" stroke="#00D2D4" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <rect x="267" y="187" width="3.5" height="7" rx="1" fill="#38BDF8" />
            <rect x="273" y="181" width="3.5" height="13" rx="1" fill="#0284C7" />
            <rect x="279" y="176" width="3.5" height="18" rx="1" fill="#1D4ED8" />
            <line x1="265" y1="195" x2="285" y2="195" stroke="#94A3B8" strokeWidth="1" strokeLinecap="round" />
          </g>

          {/* Badge 4: Media / Landscape Photo */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Rich multimedia assets: HTML5, SVG vectors, and responsive audio')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="52" cy="258" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="52" cy="258" r="18" fill="#FFFFFF" stroke="#00D2D4" strokeWidth="2" filter="url(#badge3DShadow)" />
            <rect x="44" y="250" width="16" height="15" rx="2.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
            <circle cx="48" cy="254" r="1.8" fill="#F59E0B" />
            <polygon points="46,263 50,257 54,263" fill="#0284C7" />
            <polygon points="52,263 56,259 58,263" fill="#38BDF8" />
          </g>

          {/* Badge 5: Quiz / Assessment Checkbox */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Knowledge checks: cmi.interactions and pass/fail branching')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="168" cy="235" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="168" cy="235" r="18" fill="#FFFFFF" stroke="#00D2D4" strokeWidth="2" filter="url(#badge3DShadow)" />
            <rect x="160" y="227" width="16" height="16" rx="3.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
            <path d="M 163,235 L 167,239 L 174,231" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>

          {/* Badge 6: Learner Profile (Positioned safely elevated clear of SCORM card & left hand) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Learner identity: cmi.core.student_id & student_name runtime binding')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="268" cy="232" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="268" cy="232" r="18" fill="#FFFFFF" stroke="#00D2D4" strokeWidth="2" filter="url(#badge3DShadow)" />
            <circle cx="268" cy="228" r="4.2" fill="#0284C7" />
            <path d="M 260,239 C 260,235 264,234 268,234 C 272,234 276,235 276,239 Z" fill="#0284C7" />
          </g>

          {/* THE 3D SCORM CARD (Height reduced to 65 by 5px, badge height reduced to 43 by 5px, full clear mortarboard icon) */}
          <g id="scorm-main-card" filter="url(#card3DDepth)">
            {/* White/Glass Card Surface (Height: 65, reduced by 5 from 70) */}
            <rect x="92" y="276" width="200" height="65" rx="16" fill="url(#scormCardFace)" stroke="rgba(255, 255, 255, 0.95)" strokeWidth="1.6" />
            {/* Inner top glow sheen */}
            <rect x="94" y="278" width="196" height="28" rx="14" fill="#FFFFFF" fillOpacity="0.45" />

            {/* Left 3D Graduation Cap Badge Container (Height: 43, reduced by 5 from 48) */}
            <rect x="106" y="287" width="43" height="43" rx="11" fill="url(#scormBadgeGrad)" stroke="#38BDF8" strokeWidth="1.2" />

            {/* 3D Graduation Mortarboard Illustration — FULL, CLEAR & CRISP CONTRAST */}
            <g id="mortarboard-icon">
              {/* Skullcap / Cap Base (High-contrast crisp white with light blue gradient so it stands out 100%) */}
              <path
                d="M 120,305 C 120,314 135,314 135,305 Z"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="0.8"
              />
              <path
                d="M 121.5,306 C 121.5,312 133.5,312 133.5,306 Z"
                fill="#BAE6FD"
              />

              {/* Diamond Cap Top (Centered at cx=127.5, cy=301.5) */}
              <polygon
                points="127.5,295 143,302 127.5,309 112,302"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="0.8"
              />
              {/* Top bevel shading */}
              <polygon
                points="127.5,296.5 141,302 127.5,307.5 114,302"
                fill="#E0F2FE"
              />

              {/* Golden Tassel Button & Cord */}
              <circle cx="127.5" cy="302" r="2.2" fill="#F59E0B" stroke="#B45309" strokeWidth="0.6" />
              <path
                d="M 127.5,302 C 122,304 117,307 115,313"
                stroke="#F59E0B"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
              {/* Golden Tassel Knot/Fringe */}
              <circle cx="115" cy="314.5" r="1.8" fill="#F59E0B" stroke="#B45309" strokeWidth="0.5" />
            </g>

            {/* Bold SCORM Typography (Perfect vertical center) */}
            <text
              x="164"
              y="318"
              fill="#0A2540"
              fontSize="25"
              fontWeight="900"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="0.04em"
            >
              SCORM
            </text>
          </g>
        </g>

        {/* =========================================================================
            4. RIGHT SIDE: xAPI STATEMENT & TELEMETRY ECOSYSTEM
            (Icons perfectly positioned around the laptop with ZERO clipping/overlap & buffered hit areas)
            ========================================================================= */}
        <g
          id="xapi-system"
          className="xapi-laptop-group"
          style={{
            opacity: activeTab === 'scorm' ? 0.45 : 1,
            transition: 'opacity 0.3s'
          }}
        >
          {/* Cyber Pedestal Dais (Neatly centered under laptop) */}
          <g id="xapi-pedestal">
            <ellipse cx="750" cy="315" rx="98" ry="18" fill="url(#pedestalBaseGrad)" stroke="url(#pedestalRimBlue)" strokeWidth="2.2" filter="url(#podiumCyanGlow)" />
            <ellipse cx="750" cy="308" rx="84" ry="13" fill="#031F47" stroke="#38BDF8" strokeWidth="1.2" />
            <ellipse cx="750" cy="303" rx="68" ry="9" fill="#38BDF8" fillOpacity="0.32" />
          </g>

          {/* Dotted/Dashed Orbit Ellipse encircling the laptop with ample radius */}
          <ellipse
            cx="750"
            cy="245"
            rx="145"
            ry="96"
            stroke="rgba(56, 189, 248, 0.55)"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            fill="none"
            className="orbit-flow-line"
          />

          {/* 7 Circular Satellite Badges in the xAPI Orbit — BUFFERED HIT-AREAS TO PREVENT JERK */}
          {/* Badge 1: User / Actor (Top-Left) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('xAPI actor: Unique mbox/account JSON identifier')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="642" cy="172" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="642" cy="172" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <circle cx="642" cy="168" r="4.2" fill="#0284C7" />
            <path d="M 634,179 C 634,175 638,174 642,174 C 646,174 650,175 650,179 Z" fill="#0284C7" />
          </g>

          {/* Badge 2: Clock / Time Telemetry (Top-Center) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Dwell & interaction time: Timestamp ISO 8601 precision tracking')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="750" cy="132" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="750" cy="132" r="19" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <circle cx="750" cy="132" r="12" fill="none" stroke="#0284C7" strokeWidth="1.8" />
            <line x1="750" y1="132" x2="750" y2="126" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="750" y1="132" x2="755" y2="132" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="750" cy="132" r="1.5" fill="#0284C7" />
          </g>

          {/* Badge 3: Growth / Trend Chart (Top-Right) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Continuous learning analytics: Feeding corporate BI & HR systems')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="858" cy="172" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="858" cy="172" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <rect x="850" y="175" width="3.2" height="6" rx="1" fill="#38BDF8" />
            <rect x="855" y="170" width="3.2" height="11" rx="1" fill="#0284C7" />
            <rect x="860" y="164" width="3.2" height="17" rx="1" fill="#1D4ED8" />
            <path d="M 850,168 L 856,163 L 863,158" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          </g>

          {/* Badge 4: Target / Competency Goal (Far-Right) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Competency mastery goals: Performance criteria alignment')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="895" cy="245" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="895" cy="245" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <circle cx="895" cy="245" r="12" fill="none" stroke="#0284C7" strokeWidth="1.6" />
            <circle cx="895" cy="245" r="7" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
            <circle cx="895" cy="245" r="2.5" fill="#EF4444" />
          </g>

          {/* Badge 5: Lightbulb / Skill Insight (Bottom-Right, fully out in the open below laptop) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('Behavioral insights: Cognitive decision pathways & reflection points')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="858" cy="328" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="858" cy="328" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <path
              d="M 854,328 C 852,326 851,324 851,322 C 851,318 854,315 858,315 C 862,315 865,318 865,322 C 865,324 864,326 862,328 L 861,332 L 855,332 Z"
              fill="#F59E0B"
            />
            <line x1="856" y1="334" x2="860" y2="334" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Badge 6: Gear / API Connector (Bottom-Left, fully out in the open below laptop) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('LRS endpoint connector: REST/OAuth 2.0 streaming pipeline')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="642" cy="328" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="642" cy="328" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <circle cx="642" cy="328" r="9" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="3 2" />
            <circle cx="642" cy="328" r="3.2" fill="#0284C7" />
          </g>

          {/* Badge 7: Document / Statement Payload (Center-Left, completely clear of character hand and laptop) */}
          <g
            className="interactive-badge"
            onMouseEnter={() => setHoveredBadge('xAPI JSON statement: Actor-Verb-Object-Context payload stream')}
            onMouseLeave={() => setHoveredBadge(null)}
          >
            <circle cx="634" cy="242" r="26" fill="transparent" pointerEvents="all" />
            <circle cx="634" cy="242" r="18" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.2" filter="url(#badge3DShadow)" />
            <rect x="626" y="233" width="16" height="18" rx="2.5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
            <line x1="629" y1="238" x2="636" y2="238" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="629" y1="242" x2="639" y2="242" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="629" y1="246" x2="634" y2="246" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* THE 3D LAPTOP COMPUTER (Balanced, centered & elevated) */}
          <g id="xapi-laptop" filter="url(#card3DDepth)">
            {/* Screen Lid Bezel */}
            <rect x="690" y="196" width="120" height="82" rx="8" fill="url(#laptopLidGrad)" stroke="#38BDF8" strokeWidth="1.6" />

            {/* Top Bezel Webcam Dot & Action Circles */}
            <circle cx="750" cy="201" r="1.8" fill="#64748B" />
            <circle cx="698" cy="201" r="1.8" fill="#EF4444" />
            <circle cx="704" cy="201" r="1.8" fill="#F59E0B" />
            <circle cx="710" cy="201" r="1.8" fill="#10B981" />

            {/* Glowing Screen Display */}
            <rect x="696" y="206" width="108" height="66" rx="4" fill="url(#laptopScreenFace)" />

            {/* Code / Editor Header Strip */}
            <rect x="696" y="206" width="108" height="9" rx="3" fill="#F1F5F9" />
            <line x1="701" y1="211" x2="720" y2="211" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" />

            {/* Display Text: {xAPI} */}
            <g transform="translate(750, 248)">
              <text x="-40" y="0" textAnchor="middle" fill="#0284C7" fontSize="24" fontWeight="800" fontFamily="monospace">
                &#123;
              </text>
              <text x="0" y="-1" textAnchor="middle" fill="#0A2540" fontSize="20" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.02em">
                xAPI
              </text>
              <text x="40" y="0" textAnchor="middle" fill="#0284C7" fontSize="24" fontWeight="800" fontFamily="monospace">
                &#125;
              </text>
            </g>

            {/* Bottom Screen Status Bar */}
            <rect x="696" y="264" width="108" height="8" fill="#E2E8F0" />
            <circle cx="703" cy="268" r="1.8" fill="#10B981" />
            <text x="708" y="270" fill="#64748B" fontSize="5.5" fontWeight="700" fontFamily="monospace">LRS CONNECTED</text>

            {/* Laptop Base / Keyboard Chassis */}
            <polygon points="682,278 818,278 830,290 670,290" fill="url(#laptopBodyGrad)" stroke="#38BDF8" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x="738" y="287" width="24" height="1.8" rx="0.9" fill="#94A3B8" />
            <rect x="734" y="280" width="32" height="5" rx="1.2" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
          </g>
        </g>

        {/* =========================================================================
            5. CENTER: LEARNING ARCHITECT GUIDE / AVATAR
            (Polished 3D stylized female character: rounded face, beautiful expressive eyes,
             natural smile, voluminous bob hair, bent elbows & open welcoming palms)
            ========================================================================= */}
        <g id="guide-avatar" className="guide-character-group">
          {/* Subtle Ambient Shadow Under Avatar */}
          <ellipse cx="470" cy="386" rx="52" ry="10" fill="#000e28" opacity="0.75" />

          {/* 1. BACK HAIR LAYER (Volumetric 3D bob resting behind neck & shoulders) */}
          <path
            d="M 434,125 C 418,150 420,185 430,210 C 440,216 448,214 454,208 C 444,182 440,156 442,132 Z"
            fill="url(#hairBaseGrad)"
          />
          <path
            d="M 506,125 C 522,150 520,185 510,210 C 500,216 492,214 486,208 C 496,182 500,156 498,132 Z"
            fill="url(#hairBaseGrad)"
          />

          {/* 2. LOWER BODY: High-Waisted Tailored Navy Trousers */}
          <g id="avatar-legs-waist">
            <path
              d="M 440,300 L 446,386 L 466,386 L 468,330 L 472,386 L 492,386 L 498,300 Z"
              fill="url(#pantsGrad)"
            />
            {/* Belt and Waistband Seam */}
            <rect x="440" y="297" width="58" height="6.5" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="0.8" opacity="0.6" />
            <rect x="464" y="297" width="10" height="6.5" rx="1.5" fill="#CBD5E1" />
            <line x1="455" y1="310" x2="456" y2="382" stroke="#0F172A" strokeWidth="1.2" opacity="0.6" />
            <line x1="482" y1="310" x2="481" y2="382" stroke="#0F172A" strokeWidth="1.2" opacity="0.6" />
          </g>

          {/* 3. UPPER BODY: Fitted White Blouse with NATURAL BENT-ELBOW ARMS */}
          <g id="avatar-torso-blouse">
            {/* Left Arm: Natural bent elbow at side, forearm extending outward-up with open palm (Clear of SCORM card & badge) */}
            <g id="avatar-left-arm">
              {/* Upper Arm / Sleeve */}
              <path
                d="M 444,198 C 438,206 424,226 416,248 C 422,253 432,250 438,242 C 444,226 448,208 450,200 Z"
                fill="url(#blouseGrad)"
              />
              {/* Forearm (Skin) */}
              <path
                d="M 416,248 C 400,244 382,238 364,233 C 362,228 366,223 372,225 C 388,230 408,237 426,244 Z"
                fill="url(#skinToneGrad)"
              />
              {/* Open Palm & Fingers Welcoming SCORM */}
              <g transform="translate(362, 229)">
                <path d="M 0,2 C -6,-2 -12,-5 -17,-7 C -18,-9 -15,-11 -9,-8 C -4,-5 1,-2 3,1 Z" fill="url(#skinToneGrad)" />
                <path d="M -9,-8 C -16,-11 -23,-14 -28,-14 C -29,-16 -26,-18 -20,-16 C -14,-13 -7,-10 -3,-7 Z" fill="url(#skinToneGrad)" />
                <path d="M -7,-5 C -13,-7 -20,-9 -25,-9 C -26,-11 -23,-13 -18,-12 C -12,-10 -6,-6 -2,-4 Z" fill="url(#skinToneGrad)" />
                <path d="M -1,-1 C -3,-5 -4,-10 -2,-12 C 0,-13 1,-10 3,-6 Z" fill="url(#skinToneGrad)" />
              </g>
            </g>

            {/* Right Arm: Natural bent elbow at side, forearm extending outward-up with open palm (Clear of xAPI laptop & badge) */}
            <g id="avatar-right-arm">
              {/* Upper Arm / Sleeve */}
              <path
                d="M 496,198 C 502,206 516,226 524,248 C 518,253 508,250 502,242 C 496,226 492,208 490,200 Z"
                fill="url(#blouseGrad)"
              />
              {/* Forearm (Skin) */}
              <path
                d="M 524,248 C 540,244 558,238 576,233 C 578,228 574,223 568,225 C 552,230 532,237 514,244 Z"
                fill="url(#skinToneGrad)"
              />
              {/* Open Palm & Fingers Welcoming xAPI */}
              <g transform="translate(578, 229)">
                <path d="M 0,2 C 6,-2 12,-5 17,-7 C 18,-9 15,-11 9,-8 C 4,-5 -1,-2 -3,1 Z" fill="url(#skinToneGrad)" />
                <path d="M 9,-8 C 16,-11 23,-14 28,-14 C 29,-16 26,-18 20,-16 C 14,-13 7,-10 3,-7 Z" fill="url(#skinToneGrad)" />
                <path d="M 7,-5 C 13,-7 20,-9 25,-9 C 26,-11 23,-13 18,-12 C 12,-10 6,-6 2,-4 Z" fill="url(#skinToneGrad)" />
                <path d="M 1,-1 C 3,-5 4,-10 2,-12 C 0,-13 -1,-10 -3,-6 Z" fill="url(#skinToneGrad)" />
              </g>
            </g>

            {/* Main Blouse Torso */}
            <path
              d="M 444,195 C 450,188 460,185 470,185 C 480,185 490,188 496,195 C 500,215 500,258 498,300 L 442,300 C 440,258 440,215 444,195 Z"
              fill="url(#blouseGrad)"
            />

            {/* Blouse Seams, Collar & Buttons */}
            <path d="M 458,185 L 470,205 L 482,185" stroke="#CBD5E1" strokeWidth="1.5" fill="none" />
            <line x1="470" y1="205" x2="470" y2="300" stroke="#E2E8F0" strokeWidth="1.4" />
            <circle cx="470" cy="226" r="1.5" fill="#94A3B8" />
            <circle cx="470" cy="250" r="1.5" fill="#94A3B8" />
            <circle cx="470" cy="274" r="1.5" fill="#94A3B8" />

            {/* Neck */}
            <path d="M 461,164 C 461,180 479,180 479,164 Z" fill="url(#skinToneGrad)" />
            <path d="M 461,168 C 465,174 475,174 479,168" stroke="#FDBA74" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>

          {/* 4. HEAD, CHARMING 3D FACE & EXPRESSIVE FEATURES */}
          <g id="avatar-head">
            {/* Cute, Rounded 3D Face Structure */}
            <path
              d="M 439,122 C 435,146 448,172 470,172 C 492,172 505,146 501,122 C 501,98 439,98 439,122 Z"
              fill="url(#skinToneGrad)"
            />

            {/* Soft Peach/Rose Blush */}
            <circle cx="451" cy="148" r="8" fill="#FB7185" opacity="0.38" filter="url(#softFaceBlush)" />
            <circle cx="489" cy="148" r="8" fill="#FB7185" opacity="0.38" filter="url(#softFaceBlush)" />

            {/* Cute Ears with Pearl Studs */}
            <path d="M 439,134 C 434,136 434,148 439,150 Z" fill="url(#skinToneGrad)" />
            <circle cx="437" cy="144" r="1.5" fill="#FFFFFF" />
            <path d="M 501,134 C 506,136 506,148 501,150 Z" fill="url(#skinToneGrad)" />
            <circle cx="503" cy="144" r="1.5" fill="#FFFFFF" />

            {/* Left Eye: Almond shaped, 3D gradient iris, catchlights & soft winged lash */}
            <g id="left-eye">
              <path d="M 447,137 C 450,131 460,131 464,136" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <ellipse cx="456" cy="138.5" rx="6.5" ry="5.2" fill="#FFFFFF" />
              <circle cx="456.5" cy="138.5" r="4.2" fill="url(#eyeIrisGrad)" />
              <circle cx="456.5" cy="138.5" r="2.2" fill="#0B132B" />
              <circle cx="454.8" cy="136.8" r="1.5" fill="#FFFFFF" />
              <circle cx="458" cy="140" r="0.75" fill="#FFFFFF" />
              <path d="M 446,128 C 451,124 461,124 465,127" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </g>

            {/* Right Eye: Almond shaped, 3D gradient iris, catchlights & soft winged lash */}
            <g id="right-eye">
              <path d="M 476,136 C 480,131 490,131 493,137" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <ellipse cx="484" cy="138.5" rx="6.5" ry="5.2" fill="#FFFFFF" />
              <circle cx="483.5" cy="138.5" r="4.2" fill="url(#eyeIrisGrad)" />
              <circle cx="483.5" cy="138.5" r="2.2" fill="#0B132B" />
              <circle cx="481.8" cy="136.8" r="1.5" fill="#FFFFFF" />
              <circle cx="485" cy="140" r="0.75" fill="#FFFFFF" />
              <path d="M 475,127 C 479,124 489,124 494,128" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </g>

            {/* Cute Delicate 3D Button Nose */}
            <path d="M 468,141 C 467.5,145 469,147 470,147 C 471.5,147 472.5,145 472,143" stroke="#F97316" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.65" />
            <circle cx="470" cy="146" r="0.8" fill="#F97316" opacity="0.4" />

            {/* Charming Warm Smile */}
            <g id="avatar-smile">
              <path
                d="M 462,152 C 466,158 474,158 478,152 C 478,158 472,163 462,152 Z"
                fill="#F43F5E"
              />
              <path d="M 464,153 C 467,155 473,155 476,153" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" fill="none" />
              <path d="M 461,151.5 C 465,155.5 475,155.5 479,151.5" stroke="#BE123C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              <circle cx="460" cy="151.5" r="0.7" fill="#BE123C" />
              <circle cx="480" cy="151.5" r="0.7" fill="#BE123C" />
            </g>

            {/* 5. GORGEOUS VOLUMETRIC 3D BOB HAIRSTYLE (Harmonious, rounded & chic) */}
            <g id="hair-front">
              {/* Main Crown & Bob Volume framing cheeks softly with round top */}
              <path
                d="M 440,122 C 432,98 446,72 470,72 C 494,72 508,98 500,122 C 498,142 499,160 496,168 C 492,162 493,146 492,136 C 484,120 464,118 454,124 C 449,128 447,142 445,155 C 442,165 440,158 440,122 Z"
                fill="url(#hairFrontGrad)"
              />
              {/* Left Side Hair Lock curving inward at cheek */}
              <path
                d="M 440,122 C 436,136 434,154 440,165 C 442,160 444,150 444,138 Z"
                fill="#1E3A8A"
              />
              {/* Right Side Hair Lock curving inward at cheek */}
              <path
                d="M 500,122 C 504,136 506,154 500,165 C 498,160 496,150 496,138 Z"
                fill="#1E3A8A"
              />
              {/* Chic Side-Swept Bangs across forehead */}
              <path
                d="M 442,94 C 460,94 482,102 491,118 C 482,114 468,113 454,117 C 448,119 443,122 440,118 Z"
                fill="#2563EB"
              />
              <path
                d="M 438,104 C 452,107 470,111 475,124 C 468,121 458,121 450,123 Z"
                fill="#1D4ED8"
              />
              {/* Radiant Specular Hair Sheen / Cyan Curve */}
              <path
                d="M 452,82 C 464,78 478,79 488,85"
                stroke="url(#hairHighlightGrad)"
                strokeWidth="3.6"
                strokeLinecap="round"
                fill="none"
              />
              {/* Soft Hair Edge Lines */}
              <path d="M 436,135 C 434,148 436,160 440,166" stroke="#172554" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.6" />
              <path d="M 504,135 C 506,148 504,160 500,166" stroke="#172554" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.6" />
            </g>
          </g>
        </g>
      </svg>

      {/* =========================================================================
          6. DUAL TELEMETRY INSPECTOR & INTERACTION FOOTER
          ========================================================================= */}
      <div
        style={{
          width: '100%',
          marginTop: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem'
        }}
      >
        {/* Dynamic Hover Status or Architecture Explainer */}
        <div
          style={{
            padding: '0.65rem 1rem',
            borderRadius: '12px',
            background: 'linear-gradient(145deg, rgba(10, 28, 56, 0.92) 0%, rgba(3, 15, 33, 0.96) 100%)',
            border: '1px solid rgba(0, 210, 212, 0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: hoveredBadge ? '#67C84A' : '#00D2D4',
                boxShadow: `0 0 10px ${hoveredBadge ? '#67C84A' : '#00D2D4'}`,
                flexShrink: 0
              }}
            />
            <span
              style={{
                fontSize: '0.78rem',
                color: hoveredBadge ? '#FFFFFF' : 'rgba(255, 255, 255, 0.88)',
                fontWeight: hoveredBadge ? 700 : 500,
                lineHeight: 1.35,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {hoveredBadge || 'Hover over any satellite node to inspect live SCORM variables & xAPI statement payloads'}
            </span>
          </div>

          {/* Quick Toggle Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => setActiveTab('both')}
              style={{
                padding: '0.22rem 0.55rem',
                borderRadius: '6px',
                border: '1px solid',
                borderColor: activeTab === 'both' ? '#00D2D4' : 'rgba(255, 255, 255, 0.15)',
                backgroundColor: activeTab === 'both' ? 'rgba(0, 210, 212, 0.18)' : 'transparent',
                color: activeTab === 'both' ? '#00D2D4' : 'rgba(255, 255, 255, 0.65)',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Dual View
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('scorm')}
              style={{
                padding: '0.22rem 0.55rem',
                borderRadius: '6px',
                border: '1px solid',
                borderColor: activeTab === 'scorm' ? '#FFB800' : 'rgba(255, 255, 255, 0.15)',
                backgroundColor: activeTab === 'scorm' ? 'rgba(255, 184, 0, 0.18)' : 'transparent',
                color: activeTab === 'scorm' ? '#FFB800' : 'rgba(255, 255, 255, 0.65)',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              SCORM 1.2/2004
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('xapi')}
              style={{
                padding: '0.22rem 0.55rem',
                borderRadius: '6px',
                border: '1px solid',
                borderColor: activeTab === 'xapi' ? '#38BDF8' : 'rgba(255, 255, 255, 0.15)',
                backgroundColor: activeTab === 'xapi' ? 'rgba(56, 189, 248, 0.18)' : 'transparent',
                color: activeTab === 'xapi' ? '#38BDF8' : 'rgba(255, 255, 255, 0.65)',
                fontSize: '0.68rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              xAPI/LRS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
