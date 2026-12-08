import React from 'react';

interface BlendedLearningHeroGraphicProps {
  className?: string;
}

/**
 * BlendedLearningHeroGraphic
 * High-clarity, high-impact SVG architecture illustration for Blended Learning Solutions.
 * 
 * Includes:
 * - Dynamic animated energy stream lines flowing across modalities.
 * - Rotating cosmic orbital constellation with planetary energy nodes around the HexaLearn logo.
 * - Live animated audio equalizer waveforms in the Facilitator module.
 * - Large, high-contrast, crystal-clear typography with zero overlaps.
 */
export const BlendedLearningHeroGraphic: React.FC<BlendedLearningHeroGraphicProps> = ({
  className = ''
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`blended-learning-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '720px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      aria-label="Blended learning hybrid architecture connecting digital self-paced modules, live facilitated workshops, and workplace application"
      role="img"
    >
      <svg
        viewBox="0 0 780 460"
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
          <style>{`
            @keyframes dashFlowForward {
              from { stroke-dashoffset: 48; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes dashFlowReverse {
              from { stroke-dashoffset: 0; }
              to { stroke-dashoffset: 48; }
            }
            @keyframes spinOrbitClockwise {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes spinOrbitCounter {
              from { transform: rotate(360deg); }
              to { transform: rotate(0deg); }
            }
            @keyframes pulseBreathing {
              0%, 100% { opacity: 0.85; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.04); }
            }
            @keyframes floatGentle {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-4px); }
            }
            @keyframes floatOpposite {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(4px); }
            }
            @keyframes liveBlink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0.35; }
            }
            @keyframes eqBar1 { 0%, 100% { transform: scaleY(0.4); } 50% { transform: scaleY(1.3); } }
            @keyframes eqBar2 { 0%, 100% { transform: scaleY(1.2); } 50% { transform: scaleY(0.3); } }
            @keyframes eqBar3 { 0%, 100% { transform: scaleY(0.5); } 50% { transform: scaleY(1.5); } }
            @keyframes eqBar4 { 0%, 100% { transform: scaleY(1.4); } 50% { transform: scaleY(0.5); } }
            @keyframes eqBar5 { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1.2); } }
            @keyframes eqBar6 { 0%, 100% { transform: scaleY(0.8); } 50% { transform: scaleY(0.4); } }

            .anim-stream-cyan {
              stroke-dasharray: 8 10;
              animation: dashFlowForward 1.8s linear infinite;
            }
            .anim-stream-green {
              stroke-dasharray: 8 10;
              animation: dashFlowForward 1.5s linear infinite;
            }
            .anim-stream-long {
              stroke-dasharray: 10 14;
              animation: dashFlowForward 2.4s linear infinite;
            }
            .anim-orbit-spin {
              transform-origin: 0 0;
              animation: spinOrbitClockwise 20s linear infinite;
            }
            .anim-orbit-counter {
              transform-origin: 0 0;
              animation: spinOrbitCounter 15s linear infinite;
            }
            .floating-card-left {
              /* floating animation removed per review sheet */
            }
            .floating-card-right {
              /* floating animation removed per review sheet */
            }
            .live-pulse-dot {
              animation: liveBlink 1.8s ease-in-out infinite;
            }
            .eq-1 { transform-origin: center bottom; animation: eqBar1 0.9s ease-in-out infinite; }
            .eq-2 { transform-origin: center bottom; animation: eqBar2 1.1s ease-in-out infinite; }
            .eq-3 { transform-origin: center bottom; animation: eqBar3 0.8s ease-in-out infinite; }
            .eq-4 { transform-origin: center bottom; animation: eqBar4 1.2s ease-in-out infinite; }
            .eq-5 { transform-origin: center bottom; animation: eqBar5 1.0s ease-in-out infinite; }
            .eq-6 { transform-origin: center bottom; animation: eqBar6 0.7s ease-in-out infinite; }
          `}</style>

          {/* Neon Glow Filters */}
          <filter id="hero-glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="hero-glow-green" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="card-drop-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#000614" floodOpacity="0.88" />
          </filter>

          {/* Ambient Lighting Gradients */}
          <radialGradient id="ambient-cyan-glow" cx="24%" cy="32%" r="45%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.25" />
            <stop offset="65%" stopColor="#002b66" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ambient-green-glow" cx="76%" cy="32%" r="45%">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#003322" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ambient-center-glow" cx="50%" cy="45%" r="40%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.08" />
            <stop offset="85%" stopColor="#001838" stopOpacity="0" />
          </radialGradient>

          {/* Glass Card Surface Gradients */}
          <linearGradient id="glass-card-bg-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#021c3b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#011024" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="glass-card-bg-accent" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#032738" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#011420" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="screen-inner-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#011733" />
            <stop offset="100%" stopColor="#000c1e" />
          </linearGradient>

          <linearGradient id="gradient-cyan-to-green" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="gradient-green-to-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>
        </defs>

        {/* ========================================================= */}
        {/* 1. ATMOSPHERIC AMBIENT GLOWS & BACKGROUND GRID            */}
        {/* ========================================================= */}
        <circle cx="180" cy="180" r="220" fill="url(#ambient-cyan-glow)" />
        <circle cx="600" cy="180" r="220" fill="url(#ambient-green-glow)" />
        <circle cx="390" cy="200" r="200" fill="url(#ambient-center-glow)" />

        {/* Ambient Technical Line Grid */}
        <g opacity="0.14">
          <line x1="20" y1="110" x2="760" y2="110" stroke="#00D2D4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="20" y1="260" x2="760" y2="260" stroke="#00D2D4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="140" y1="20" x2="140" y2="440" stroke="#00D2D4" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="390" y1="20" x2="390" y2="440" stroke="#67C84A" strokeWidth="0.8" strokeDasharray="4 4" />
          <line x1="640" y1="20" x2="640" y2="440" stroke="#00D2D4" strokeWidth="0.8" strokeDasharray="4 4" />
        </g>

        {/* ========================================================= */}
        {/* 2. DYNAMIC BACKGROUND ANIMATION LINES (FLOWING ENERGY)    */}
        {/* ========================================================= */}
        {/* Wave 1: Sinuous background energy wave linking entire system */}
        <path
          d="M 30,230 C 160,130 260,250 390,190 C 520,130 620,250 750,150"
          stroke="#00D2D4"
          strokeWidth="1.8"
          fill="none"
          opacity="0.3"
        />
        <path
          d="M 30,230 C 160,130 260,250 390,190 C 520,130 620,250 750,150"
          stroke="url(#gradient-cyan-to-green)"
          strokeWidth="2.2"
          fill="none"
          className="anim-stream-long"
          filter="url(#hero-glow-cyan)"
        />

        {/* Wave 2: Lower looping connector to Workplace Deck */}
        <path
          d="M 120,285 C 200,345 310,345 390,345 C 470,345 580,345 660,285"
          stroke="#67C84A"
          strokeWidth="1.8"
          strokeDasharray="6 8"
          fill="none"
          className="anim-stream-green"
          opacity="0.5"
        />

        {/* Direct Connector Left: Digital Pre-work ➔ Center Nexus */}
        <path
          d="M 283,190 L 336,190"
          stroke="#00D2D4"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.25"
        />
        <path
          d="M 283,190 L 336,190"
          stroke="#00D2D4"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="anim-stream-cyan"
          filter="url(#hero-glow-cyan)"
        />

        {/* Direct Connector Right: Center Nexus ➔ Live Workshop */}
        <path
          d="M 444,190 L 495,190"
          stroke="#67C84A"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.25"
        />
        <path
          d="M 444,190 L 495,190"
          stroke="#67C84A"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="anim-stream-green"
          filter="url(#hero-glow-green)"
        />

        {/* Direct Connector Down: Center Nexus ➔ Workplace Application */}
        <path
          d="M 390,244 L 390,325"
          stroke="url(#gradient-cyan-to-green)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.25"
        />
        <path
          d="M 390,244 L 390,325"
          stroke="url(#gradient-cyan-to-green)"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="anim-stream-cyan"
        />

        {/* ========================================================= */}
        {/* 3. TOP CENTER PILL BADGE: NO OVERLAPS                    */}
        {/* ========================================================= */}
        <g transform="translate(390, 28)">
          <rect
            x="-145"
            y="0"
            width="290"
            height="32"
            rx="16"
            fill="#011838"
            stroke="url(#gradient-cyan-to-green)"
            strokeWidth="1.5"
            filter="url(#hero-glow-cyan)"
          />
          <circle cx="-120" cy="16" r="4.5" fill="#67C84A" className="live-pulse-dot" />
          <text
            x="-106"
            y="21"
            fill="#ffffff"
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)"
            letterSpacing="0.08em"
          >
            Integrated blended architecture
          </text>
        </g>

        {/* ========================================================= */}
        {/* 4. DEAD CENTER FUSION NEXUS WITH ROTATING ORBITS & LOGO  */}
        {/* ========================================================= */}
        <g transform="translate(390, 190)">
          {/* Rotating Outer Orbital Constellation Ring */}
          <g className="anim-orbit-spin">
            <circle cx="0" cy="0" r="54" stroke="url(#gradient-cyan-to-green)" strokeWidth="1.8" strokeDasharray="6 6" fill="none" opacity="0.9" />
            {/* Orbiting Planetary Beacons */}
            <circle cx="0" cy="-54" r="3.5" fill="#00D2D4" filter="url(#hero-glow-cyan)" />
            <circle cx="47" cy="27" r="3.5" fill="#67C84A" filter="url(#hero-glow-green)" />
            <circle cx="-47" cy="27" r="3" fill="#38BDF8" filter="url(#hero-glow-cyan)" />
          </g>

          {/* Counter-Rotating Precision Ring */}
          <g className="anim-orbit-counter">
            <circle cx="0" cy="0" r="44" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.4" strokeDasharray="3 5" fill="none" />
            <circle cx="31" cy="-31" r="2.5" fill="#67C84A" />
            <circle cx="-31" cy="31" r="2.5" fill="#00D2D4" />
          </g>

          {/* Glowing Nexus Core Circle */}
          <circle cx="0" cy="0" r="36" fill="#001428" stroke="url(#gradient-green-to-cyan)" strokeWidth="2.5" filter="url(#hero-glow-cyan)" />

          {/* Official HexaLearn Favicon Logo in Center (precisely centered) */}
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="-14"
            y="-20"
            width="33"
            height="44"
            preserveAspectRatio="none"
          />

          {/* Bottom Nexus Badge: Synchronized path */}
          <g transform="translate(0, 82)">
            <rect
              x="-75"
              y="0"
              width="150"
              height="24"
              rx="12"
              fill="#001428"
              stroke="#00D2D4"
              strokeWidth="1.4"
              filter="url(#card-drop-shadow)"
            />
            <text
              x="0"
              y="16"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)"
              letterSpacing="0.06em"
            >
              Synchronized path
            </text>
          </g>
        </g>

        {/* ========================================================= */}
        {/* 5. LEFT CARD: 01 · DIGITAL LEARNING (HIGH CLARITY)       */}
        {/* ========================================================= */}
        <g className="floating-card-left" filter="url(#card-drop-shadow)">
          {/* Main Card Container */}
          <rect
            x="15"
            y="75"
            width="268"
            height="215"
            rx="18"
            fill="url(#glass-card-bg-dark)"
            stroke="rgba(0, 210, 212, 0.6)"
            strokeWidth="2"
          />

          {/* Header Row */}
          <rect x="16" y="76" width="266" height="42" rx="17" fill="#011b38" />
          <line x1="15" y1="118" x2="283" y2="118" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />

          {/* Traffic Control Dots */}
          <circle cx="34" cy="97" r="4.5" fill="#ff5f56" />
          <circle cx="46" cy="97" r="4.5" fill="#ffbd2e" />
          <circle cx="58" cy="97" r="4.5" fill="#27c93f" />

          {/* Card Title */}
          <text x="72" y="101" fill="#00D2D4" fontSize="10.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)" letterSpacing="0.04em">
            01 · Digital pre-work
          </text>
          <rect x="206" y="87" width="66" height="20" rx="5" fill="rgba(0, 210, 212, 0.16)" stroke="#00D2D4" strokeWidth="1" />
          <text x="214" y="101" fill="#38BDF8" fontSize="9" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
            Self-paced
          </text>

          {/* Graphic Feature: Sleek Laptop / Courseware Canvas */}
          <g transform="translate(32, 132)">
            {/* Screen Bezel */}
            <rect x="0" y="0" width="234" height="110" rx="10" fill="url(#screen-inner-bg)" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.2" />

            {/* Course Title (Large & Readable) */}
            <text x="14" y="26" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif)">
              Foundations & core modules
            </text>
            <text x="14" y="44" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
              Interactive SCORM 2004 courseware
            </text>

            {/* Prominent Play & Audio Wave Graphic */}
            <g transform="translate(14, 58)">
              <circle cx="20" cy="20" r="18" fill="#002d4a" stroke="#00D2D4" strokeWidth="2" filter="url(#hero-glow-cyan)" />
              <polygon points="17,12 28,20 17,28" fill="#67C84A" />

              {/* Progress Bar & Value */}
              <text x="50" y="15" fill="#ffffff" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
                Course progress
              </text>
              <rect x="50" y="22" width="145" height="8" rx="4" fill="#021c38" />
              <rect x="50" y="22" width="145" height="8" rx="4" fill="url(#gradient-cyan-to-green)" />
              <text x="162" y="15" fill="#67C84A" fontSize="11.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
                100%
              </text>
            </g>
          </g>

          {/* Beveled Laptop Stand */}
          <path d="M 42 278 L 256 278" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* ========================================================= */}
        {/* 6. RIGHT CARD: 02 · LIVE FACILITATION (HIGH CLARITY)     */}
        {/* ========================================================= */}
        <g className="floating-card-right" filter="url(#card-drop-shadow)">
          {/* Main Card Container */}
          <rect
            x="495"
            y="75"
            width="268"
            height="215"
            rx="18"
            fill="url(#glass-card-bg-accent)"
            stroke="rgba(103, 200, 74, 0.6)"
            strokeWidth="2"
          />

          {/* Header Row */}
          <rect x="496" y="76" width="266" height="42" rx="17" fill="#01222e" />
          <line x1="495" y1="118" x2="763" y2="118" stroke="rgba(103, 200, 74, 0.25)" strokeWidth="1" />

          {/* Live Indicator */}
          <circle cx="514" cy="97" r="4.5" fill="#ef4444" className="live-pulse-dot" />
          <text x="524" y="101" fill="#ef4444" fontSize="10" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)" letterSpacing="0.08em">
            LIVE
          </text>

          {/* Card Title */}
          <text x="558" y="101" fill="#67C84A" fontSize="10.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)" letterSpacing="0.04em">
            02 · Facilitated lab
          </text>

          <rect x="686" y="87" width="66" height="20" rx="5" fill="rgba(103, 200, 74, 0.16)" stroke="#67C84A" strokeWidth="1" />
          <text x="693" y="101" fill="#67C84A" fontSize="9" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
            Interactive
          </text>

          {/* Graphic Feature: Virtual Classroom Stage */}
          <g transform="translate(512, 132)">
            {/* Screen Bezel */}
            <rect x="0" y="0" width="234" height="110" rx="10" fill="url(#screen-inner-bg)" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1.2" />

            {/* Stage Title */}
            <text x="14" y="26" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif)">
              Instructor-Led Workshop
            </text>
            <text x="14" y="44" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
              Cohort coaching & practice
            </text>

            {/* Live Audio Equalizer Waveform & Instructor Tag */}
            <g transform="translate(14, 58)">
              <rect x="0" y="0" width="206" height="40" rx="8" fill="#012433" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
              <text x="14" y="24" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
                Lead facilitator
              </text>

              {/* Dynamic Animated Waveform Bars */}
              {/* <g transform="translate(125, 14)">
                <line x1="0" y1="4" x2="0" y2="12" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" className="eq-1" />
                <line x1="6" y1="1" x2="6" y2="15" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" className="eq-2" />
                <line x1="12" y1="5" x2="12" y2="11" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" className="eq-3" />
                <line x1="18" y1="0" x2="18" y2="16" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" className="eq-4" />
                <line x1="24" y1="3" x2="24" y2="13" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" className="eq-5" />
                <line x1="30" y1="6" x2="30" y2="10" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" className="eq-6" />
              </g> */}

              {/* Active Status Badge */}
              <circle cx="162" cy="20" r="4.5" fill="#67C84A" />
              <text x="170" y="23.5" fill="#67C84A" fontSize="8.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
                ON
              </text>
            </g>
          </g>

          {/* Beveled Stand Highlight */}
          <path d="M 522 278 L 736 278" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* ========================================================= */}
        {/* 7. LOWER DECK: 03 · WORKPLACE MASTERY (SPACIOUS 2-LINE)   */}
        {/* ========================================================= */}
        <g transform="translate(100, 325)" filter="url(#card-drop-shadow)">
          {/* Main Deck Container */}
          <rect
            x="0"
            y="0"
            width="580"
            height="95"
            rx="18"
            fill="url(#glass-card-bg-dark)"
            stroke="rgba(0, 210, 212, 0.55)"
            strokeWidth="1.8"
          />

          {/* Top Border Highlight */}
          <path d="M 0 18 Q 0 0 18 0 L 562 0 Q 580 0 580 18 L 580 34 L 0 34 Z" fill="#011b36" />
          <line x1="0" y1="34" x2="580" y2="34" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />

          {/* LINE 1: Header Row */}
          <circle cx="24" cy="17" r="5" fill="#67C84A" />
          <text x="38" y="21" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)" letterSpacing="0.04em">
            03 · Workplace application & retention
          </text>
          <rect x="445" y="7" width="120" height="20" rx="5" fill="rgba(103, 200, 74, 0.16)" stroke="#67C84A" strokeWidth="1" />
          <text x="456" y="20.5" fill="#67C84A" fontSize="9.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
            Verified xAPI & LMS
          </text>

          {/* LINE 2: Two High-Clarity Metric Cards */}
          {/* Metric 1: Retention */}
          <g transform="translate(18, 44)">
            <rect x="0" y="0" width="265" height="40" rx="8" fill="rgba(0, 24, 52, 0.9)" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1.2" />
            <circle cx="20" cy="20" r="10" fill="#002d1d" stroke="#67C84A" strokeWidth="1.5" />
            <path d="M 15 20 L 18.5 23.5 L 24 16.5" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="38" y="19" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif)">
              Skill retention:
            </text>
            <text x="128" y="19" fill="#67C84A" fontSize="12" fontWeight="900" fontFamily="var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif)">
              +74% Mastery
            </text>
            <text x="38" y="32" fill="#94a3b8" fontSize="9.5" fontWeight="600" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
              Sustained 12-week on-the-job transfer
            </text>
          </g>

          {/* Metric 2: Transfer */}
          <g transform="translate(297, 44)">
            <rect x="0" y="0" width="265" height="40" rx="8" fill="rgba(0, 24, 52, 0.9)" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
            <circle cx="20" cy="20" r="10" fill="#002b3d" stroke="#00D2D4" strokeWidth="1.5" />
            <path d="M 15 20 L 18.5 23.5 L 24 16.5" stroke="#00D2D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="38" y="19" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily="var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif)">
              Workplace transfer:
            </text>
            <text x="156" y="19" fill="#00D2D4" fontSize="11" fontWeight="900" fontFamily="var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif)">
              Active sync
            </text>
            <text x="38" y="32" fill="#94a3b8" fontSize="9.5" fontWeight="600" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
              Job-aids & manager sign-off verified
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
