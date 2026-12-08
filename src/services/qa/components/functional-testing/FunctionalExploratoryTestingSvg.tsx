import React from 'react';

interface FunctionalExploratoryTestingSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

export const FunctionalExploratoryTestingSvg: React.FC<FunctionalExploratoryTestingSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`functional-exploratory-testing-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '680px',
        margin: '0 auto',
        borderRadius: '20px',
        boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.7), 0 0 50px rgba(0, 210, 212, 0.15)',
        border: '1.5px solid rgba(0, 210, 212, 0.35)',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 90% 80% at 50% 20%, rgba(6, 26, 56, 0.95) 0%, rgba(2, 12, 28, 0.98) 100%)',
        backdropFilter: 'blur(16px)',
        position: 'relative',
        ...style
      }}
    >
      <style>{`
        @keyframes fetGearCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fetGearCCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes fetFlowDash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes fetPulseNode {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.35); opacity: 1; }
        }
        @keyframes fetGlowPulse {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.75; }
        }
        .fet-gear-green {
          transform-origin: 330px 183px;
        }
        .fet-gear-cyan {
          transform-origin: 355px 191px;
        }
        .fet-flow-wire {
          stroke-dasharray: 6 4;
        }
        .fet-pulse-dot {
        }
        .fet-glow-aura {
        }
      `}</style>

      <svg
        viewBox="0 0 980 560"
        width="100%"
        height="100%"
        style={{ display: 'block', height: 'auto', userSelect: 'none' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Card Shadows in Dark Cyan Glow */}
          <filter id="fetDarkCardShadow" x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.55" />
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#00d2d4" floodOpacity="0.16" />
          </filter>

          <filter id="fetLaptopShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000000" floodOpacity="0.75" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#00d2d4" floodOpacity="0.25" />
          </filter>

          <filter id="fetLensGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#00d2d4" floodOpacity="0.8" />
          </filter>

          {/* Gradients */}
          <linearGradient id="fetLaptopLidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081e3a" />
            <stop offset="100%" stopColor="#030c18" />
          </linearGradient>

          <linearGradient id="fetLaptopBaseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="35%" stopColor="#122640" />
            <stop offset="100%" stopColor="#071220" />
          </linearGradient>

          <linearGradient id="fetScreenHeaderGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          <linearGradient id="fetAreaWaveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
          </linearGradient>

          <radialGradient id="fetLensReflect" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#002b4d" stopOpacity="0.65" />
          </radialGradient>

          {/* Circuit Arrowhead */}
          <marker
            id="fetCircuitArrow"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <polygon points="0,1 8,4 0,7" fill="#00d2d4" />
          </marker>
        </defs>

        {/* Blueprint Grid in Dark Blue */}
        <g opacity="0.35">
          <pattern id="fetGridPattern" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#0ea5e9" strokeWidth="0.6" strokeOpacity="0.4" />
          </pattern>
          <rect width="980" height="560" fill="url(#fetGridPattern)" />
        </g>

        {/* Ambient Glowing Aura behind Central Laptop */}
        <ellipse cx="480" cy="300" rx="230" ry="140" fill="radial-gradient(circle, rgba(0, 210, 212, 0.16) 0%, transparent 70%)" className="fet-glow-aura" />

        {/* =========================================================================
            CIRCUIT INTERCONNECT BUS & WIRES
        ========================================================================= */}
        <g stroke="#00d2d4" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" className="fet-flow-wire">
          {/* Accessibility Node -> Vertical Junction */}
          <path d="M 160 95 L 210 95 L 210 220" />
          {/* Error Conditions Node -> Vertical Junction */}
          <path d="M 160 365 L 210 365 L 210 220" />

          {/* Horizontal Entry into Laptop: lands right at left bezel x=243 */}
          <path d="M 210 220 L 243 220" markerEnd="url(#fetCircuitArrow)" />

          {/* Upward Branch to Checklist Board: lands at bottom edge y=116 */}
          <path d="M 210 150 L 375 150 L 375 116" markerEnd="url(#fetCircuitArrow)" />

          {/* Mainline functions Node -> Laptop Right: lands at right bezel x=717 */}
          <path d="M 815 185 L 717 185" markerEnd="url(#fetCircuitArrow)" />

          {/* Basic Usability Node -> Laptop Right: lands at right bezel x=717 */}
          <path d="M 815 405 L 717 405" markerEnd="url(#fetCircuitArrow)" />

          {/* Top Dashboard Connection: lands at laptop top bezel y=173 */}
          <path d="M 545 160 L 545 173" markerEnd="url(#fetCircuitArrow)" />
        </g>

        {/* Circuit Junction Node Dots with Pulsing Animation */}
        <g>
          <circle cx="210" cy="95" r="5" fill="#10b981" stroke="#ffffff" strokeWidth="1.6" className="fet-pulse-dot" style={{ transformOrigin: '210px 95px' }} />
          <circle cx="210" cy="220" r="6" fill="#00d2d4" stroke="#ffffff" strokeWidth="2" className="fet-pulse-dot" style={{ transformOrigin: '210px 220px' }} />
          <circle cx="210" cy="365" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.6" className="fet-pulse-dot" style={{ transformOrigin: '210px 365px' }} />
          <circle cx="375" cy="150" r="4.5" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.6" className="fet-pulse-dot" style={{ transformOrigin: '375px 150px' }} />
          <circle cx="810" cy="185" r="5" fill="#10b981" stroke="#ffffff" strokeWidth="1.6" className="fet-pulse-dot" style={{ transformOrigin: '810px 185px' }} />
          <circle cx="810" cy="405" r="5" fill="#00d2d4" stroke="#ffffff" strokeWidth="1.6" className="fet-pulse-dot" style={{ transformOrigin: '810px 405px' }} />
        </g>

        {/* =========================================================================
            TOP-LEFT: CHECKLIST / ACCEPTANCE MATRIX BOARD (Dark Glass)
        ========================================================================= */}
        <g transform="translate(360, 22)" filter="url(#fetDarkCardShadow)">
          <rect width="140" height="92" rx="10" fill="#06162d" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />

          {/* Check Item 1 (Blue) */}
          <g transform="translate(14, 16)">
            <rect width="18" height="18" rx="4" fill="#0284c7" />
            <path d="M 4 9 L 7.5 12.5 L 14 5" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="26" y1="6" x2="105" y2="6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="26" y1="13" x2="80" y2="13" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Check Item 2 (Green) */}
          <g transform="translate(14, 40)">
            <rect width="18" height="18" rx="4" fill="#10b981" />
            <path d="M 4 9 L 7.5 12.5 L 14 5" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="26" y1="6" x2="100" y2="6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="26" y1="13" x2="70" y2="13" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Check Item 3 (Amber/Cyan) */}
          <g transform="translate(14, 64)">
            <rect width="18" height="18" rx="4" fill="#f59e0b" />
            <path d="M 4 9 L 7.5 12.5 L 14 5" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="26" y1="6" x2="95" y2="6" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="26" y1="13" x2="65" y2="13" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>

        {/* =========================================================================
            TOP-RIGHT: TEST ANALYTICS DASHBOARD (Dark Glass)
        ========================================================================= */}
        <g transform="translate(520, 15)" filter="url(#fetDarkCardShadow)">
          <rect width="255" height="145" rx="12" fill="#06162d" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />

          {/* Window Control Header */}
          <circle cx="15" cy="14" r="3" fill="#ef4444" />
          <circle cx="24" cy="14" r="3" fill="#f59e0b" />
          <circle cx="33" cy="14" r="3" fill="#10b981" />
          <line x1="48" y1="14" x2="110" y2="14" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" strokeLinecap="round" />

          {/* Bar Chart */}
          <g transform="translate(15, 30)">
            <rect width="55" height="48" rx="5" fill="#030b18" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />
            <rect x="8" y="24" width="7" height="20" rx="1.5" fill="#0284c7" />
            <rect x="18" y="14" width="7" height="30" rx="1.5" fill="#10b981" />
            <rect x="28" y="20" width="7" height="24" rx="1.5" fill="#00d2d4" />
            <rect x="38" y="10" width="7" height="34" rx="1.5" fill="#38bdf8" />
          </g>

          {/* Horizontal Metric Tracks */}
          <g transform="translate(80, 30)">
            <rect width="80" height="48" rx="5" fill="#030b18" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />
            <rect x="8" y="10" width="64" height="6" rx="3" fill="#0b2444" />
            <rect x="8" y="10" width="48" height="6" rx="3" fill="#10b981" />
            <rect x="8" y="22" width="64" height="6" rx="3" fill="#0b2444" />
            <rect x="8" y="22" width="36" height="6" rx="3" fill="#0284c7" />
            <rect x="8" y="34" width="64" height="6" rx="3" fill="#0b2444" />
            <rect x="8" y="34" width="56" height="6" rx="3" fill="#00d2d4" />
          </g>

          {/* Donut Charts */}
          <g transform="translate(170, 30)">
            <rect width="70" height="48" rx="5" fill="#030b18" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />
            <circle cx="22" cy="24" r="14" fill="none" stroke="#0b2444" strokeWidth="4.5" />
            <circle
              cx="22"
              cy="24"
              r="14"
              fill="none"
              stroke="#10b981"
              strokeWidth="4.5"
              strokeDasharray="65 100"
              transform="rotate(-90 22 24)"
            />
            <circle cx="50" cy="24" r="12" fill="none" stroke="#0b2444" strokeWidth="4" />
            <circle
              cx="50"
              cy="24"
              r="12"
              fill="none"
              stroke="#00d2d4"
              strokeWidth="4"
              strokeDasharray="50 100"
              transform="rotate(-90 50 24)"
            />
          </g>

          {/* Layered Area Waveform */}
          <g transform="translate(15, 88)">
            <rect width="145" height="46" rx="5" fill="#020814" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />
            <path
              d="M 6 36 Q 25 15 48 24 T 95 18 T 138 28 L 138 42 L 6 42 Z"
              fill="url(#fetAreaWaveGrad)"
            />
            <path
              d="M 6 36 Q 25 15 48 24 T 95 18 T 138 28"
              fill="none"
              stroke="#00d2d4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="48" cy="24" r="2.5" fill="#10b981" />
            <circle cx="95" cy="18" r="2.5" fill="#0284c7" />
          </g>

          {/* Pie Chart */}
          <g transform="translate(170, 88)">
            <rect width="70" height="46" rx="5" fill="#030b18" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1" />
            <g transform="translate(35, 23)">
              <path d="M 0 0 L 0 -16 A 16 16 0 0 1 15 5 Z" fill="#10b981" />
              <path d="M 0 0 L 15 5 A 16 16 0 0 1 -10 12 Z" fill="#00d2d4" />
              <path d="M 0 0 L -10 12 A 16 16 0 0 1 0 -16 Z" fill="#f59e0b" />
            </g>
          </g>
        </g>

        {/* =========================================================================
            NODE 1: TOP-LEFT "ACCESSIBILITY"
        ========================================================================= */}
        <g transform="translate(25, 45)" filter="url(#fetDarkCardShadow)">
          <rect width="135" height="100" rx="14" fill="#06162d" stroke="rgba(16, 185, 129, 0.35)" strokeWidth="1.5" />

          {/* Accessibility Icon */}
          <g transform="translate(67, 38)">
            <circle cx="0" cy="-14" r="14" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="0" cy="-14" r="8" fill="#10b981" opacity="0.25" />
            <circle cx="0" cy="-14" r="4" fill="#10b981" />

            <line x1="-12" y1="-14" x2="-20" y2="-14" stroke="#00d2d4" strokeWidth="1.8" />
            <circle cx="-20" cy="-14" r="2.5" fill="#00d2d4" />
            <line x1="12" y1="-14" x2="20" y2="-14" stroke="#00d2d4" strokeWidth="1.8" />
            <circle cx="20" cy="-14" r="2.5" fill="#00d2d4" />

            {/* Hand Pointer */}
            <path
              d="M -3 -12 L -3 2 C -3 4 -1 5 1 5 C 3 5 5 4 5 2 L 5 -6 C 5 -8 8 -8 8 -6 L 8 4 C 8 6 10 7 12 5 C 13 4 13 2 13 0 L 13 8 C 13 15 -14 15 -14 6 L -14 -2 C -14 -4 -11 -4 -11 -2 L -11 0 L -6 0 L -6 -12 C -6 -14 -3 -14 -3 -12 Z"
              fill="#08203e"
              stroke="#00d2d4"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>

          <text x="67" y="82" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            Accessibility
          </text>
        </g>

        {/* =========================================================================
            NODE 2: BOTTOM-LEFT "ERROR CONDITIONS"
        ========================================================================= */}
        <g transform="translate(25, 315)" filter="url(#fetDarkCardShadow)">
          <rect width="135" height="100" rx="14" fill="#06162d" stroke="rgba(245, 158, 11, 0.35)" strokeWidth="1.5" />

          {/* Warning Icon */}
          <g transform="translate(67, 40)">
            <path
              d="M -24 -18 C -24 -24 24 -24 24 -18 L 24 10 C 24 16 12 16 6 16 L -4 23 L -4 16 L -24 16 C -27 16 -27 -18 -24 -18 Z"
              fill="#181308"
              stroke="#f59e0b"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            <polygon points="0,-15 14,9 -14,9" fill="#f59e0b" stroke="#d97706" strokeWidth="1.2" />
            <line x1="0" y1="-8" x2="0" y2="1" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="0" cy="5" r="1.4" fill="#ffffff" />
          </g>

          <text x="67" y="82" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            Error conditions
          </text>
        </g>

        {/* =========================================================================
            NODE 3: TOP-RIGHT "MAINLINE FUNCTIONS"
        ========================================================================= */}
        <g transform="translate(815, 135)" filter="url(#fetDarkCardShadow)">
          <rect width="145" height="105" rx="14" fill="#06162d" stroke="rgba(16, 185, 129, 0.35)" strokeWidth="1.5" />

          {/* Mainline functions Icon */}
          <g transform="translate(72, 42)">
            <path
              d="M -12 -8 C -16 -22 16 -22 12 -8 C 10 -4 8 -1 8 4 L -8 4 C -8 -1 -10 -4 -12 -8 Z"
              fill="#06221d"
              stroke="#10b981"
              strokeWidth="1.8"
            />
            <rect x="-6" y="5" width="12" height="3" rx="1" fill="#10b981" />
            <rect x="-4" y="9" width="8" height="2.5" rx="1" fill="#10b981" />

            <circle cx="0" cy="-9" r="6" fill="#10b981" />
            <circle cx="0" cy="-9" r="2.5" fill="#ffffff" />

            <circle cx="-16" cy="-14" r="6.5" fill="#0284c7" />
            <path d="M -18.5 -14 L -17 -12.5 L -13.5 -16" stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            <g transform="translate(12, -22)">
              <rect x="0" y="8" width="3" height="6" fill="#10b981" />
              <rect x="4" y="4" width="3" height="10" fill="#10b981" />
              <rect x="8" y="0" width="3" height="14" fill="#00d2d4" />
            </g>
          </g>

          <text x="72" y="86" fill="#ffffff" fontSize="12.5" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            Mainline functions
          </text>
        </g>

        {/* =========================================================================
            NODE 4: BOTTOM-RIGHT "BASIC USABILITY"
        ========================================================================= */}
        <g transform="translate(815, 355)" filter="url(#fetDarkCardShadow)">
          <rect width="145" height="105" rx="14" fill="#06162d" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />

          {/* Monitor Screen Frame */}
          <g transform="translate(72, 42)">
            <rect x="-24" y="-20" width="48" height="32" rx="4" fill="#030c18" stroke="#00d2d4" strokeWidth="1.8" />
            <path d="M -5 12 L 5 12 L 8 18 L -8 18 Z" fill="#0f2744" />
            <line x1="-12" y1="18" x2="12" y2="18" stroke="#00d2d4" strokeWidth="2" strokeLinecap="round" />

            <rect x="-20" y="-16" width="14" height="24" rx="2" fill="#08203e" />
            <line x1="-18" y1="-12" x2="-8" y2="-12" stroke="#00d2d4" strokeWidth="2" />
            <line x1="-18" y1="-6" x2="-10" y2="-6" stroke="#94a3b8" strokeWidth="2" />
            <line x1="-18" y1="0" x2="-12" y2="0" stroke="#94a3b8" strokeWidth="2" />

            <line x1="-2" y1="-14" x2="18" y2="-14" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="-2" y1="-8" x2="14" y2="-8" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
            <line x1="-2" y1="-2" x2="16" y2="-2" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

            {/* Mouse Cursor Pointer */}
            <path d="M 6 0 L 14 6 L 10 7 L 13 13 L 10 14 L 7 8 L 4 10 Z" fill="#10b981" stroke="#ffffff" strokeWidth="1" />
          </g>

          <text x="72" y="86" fill="#ffffff" fontSize="12.5" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            Basic usability
          </text>
        </g>

        {/* =========================================================================
            CENTER: LAPTOP WORKSPACE (Dual-Screen Inspection & Animated Gears)
        ========================================================================= */}
        <g transform="translate(245, 175)" filter="url(#fetLaptopShadow)">
          {/* Laptop Lid Frame */}
          <rect width="470" height="280" rx="14" fill="url(#fetLaptopLidGrad)" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="2" />

          {/* Inner Display Screen */}
          <rect x="15" y="15" width="440" height="248" rx="8" fill="#020814" stroke="#0e2646" strokeWidth="1" />

          {/* Left Screen Pane: Application Web UI */}
          <g transform="translate(25, 25)">
            <rect width="180" height="228" rx="7" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

            {/* Hero Top Banner */}
            <rect x="10" y="10" width="160" height="42" rx="4" fill="url(#fetScreenHeaderGrad)" />
            <line x1="20" y1="22" x2="85" y2="22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="32" x2="65" y2="32" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

            {/* Media/Image Card */}
            <g transform="translate(10, 62)">
              <rect width="60" height="46" rx="4" fill="#041f1a" stroke="#10b981" strokeWidth="1" />
              <circle cx="45" cy="14" r="4.5" fill="#f59e0b" />
              <polygon points="10,40 28,18 42,34 52,24 58,40" fill="#10b981" opacity="0.8" />
            </g>

            <g transform="translate(80, 68)" strokeLinecap="round">
              <line x1="0" y1="0" x2="85" y2="0" stroke="#ffffff" strokeWidth="3" />
              <line x1="0" y1="10" x2="70" y2="10" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="0" y1="20" x2="80" y2="20" stroke="#475569" strokeWidth="2.5" />
              <line x1="0" y1="30" x2="50" y2="30" stroke="#475569" strokeWidth="2.5" />
            </g>

            <line x1="10" y1="120" x2="170" y2="120" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.2" />

            {/* 3 Interactive Buttons */}
            <g transform="translate(20, 134)">
              <circle cx="18" cy="12" r="13" fill="#0284c7" />
              <circle cx="18" cy="12" r="6" fill="#ffffff" opacity="0.8" />

              <circle cx="68" cy="12" r="13" fill="#f59e0b" />
              <circle cx="68" cy="12" r="6" fill="#ffffff" opacity="0.8" />

              <circle cx="118" cy="12" r="13" fill="#10b981" />
              <circle cx="118" cy="12" r="6" fill="#ffffff" opacity="0.8" />
            </g>

            {/* Footer Text Lines */}
            <g transform="translate(15, 172)" strokeLinecap="round">
              <line x1="0" y1="0" x2="145" y2="0" stroke="#ffffff" strokeWidth="3" />
              <line x1="0" y1="10" x2="120" y2="10" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="0" y1="20" x2="135" y2="20" stroke="#475569" strokeWidth="2" />
              <line x1="0" y1="30" x2="90" y2="30" stroke="#475569" strokeWidth="2" />
            </g>
          </g>

          {/* Central Split Pane Divider */}
          <line x1="216" y1="25" x2="216" y2="253" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="2" strokeDasharray="4 3" />

          {/* Right Screen Pane: Code View */}
          <g transform="translate(225, 30)" strokeLinecap="round" opacity="0.95">
            <line x1="10" y1="10" x2="70" y2="10" stroke="#38bdf8" strokeWidth="3" />
            <line x1="75" y1="10" x2="120" y2="10" stroke="#94a3b8" strokeWidth="3" />

            <line x1="18" y1="22" x2="55" y2="22" stroke="#10b981" strokeWidth="3" />
            <line x1="60" y1="22" x2="145" y2="22" stroke="#e2e8f0" strokeWidth="3" />

            <line x1="18" y1="34" x2="90" y2="34" stroke="#f59e0b" strokeWidth="3" />
            <line x1="95" y1="34" x2="155" y2="34" stroke="#94a3b8" strokeWidth="3" />

            <line x1="26" y1="46" x2="105" y2="46" stroke="#10b981" strokeWidth="3" />
            <line x1="26" y1="58" x2="75" y2="58" stroke="#38bdf8" strokeWidth="3" />
            <line x1="80" y1="58" x2="140" y2="58" stroke="#e2e8f0" strokeWidth="3" />

            <line x1="18" y1="70" x2="60" y2="70" stroke="#38bdf8" strokeWidth="3" />
            <line x1="65" y1="70" x2="110" y2="70" stroke="#94a3b8" strokeWidth="3" />

            <line x1="18" y1="82" x2="85" y2="82" stroke="#10b981" strokeWidth="3" />
            <line x1="90" y1="82" x2="150" y2="82" stroke="#38bdf8" strokeWidth="3" />

            <line x1="26" y1="94" x2="115" y2="94" stroke="#f59e0b" strokeWidth="3" />
            <line x1="26" y1="106" x2="95" y2="106" stroke="#e2e8f0" strokeWidth="3" />

            <line x1="10" y1="118" x2="55" y2="118" stroke="#38bdf8" strokeWidth="3" />
            <line x1="60" y1="118" x2="125" y2="118" stroke="#94a3b8" strokeWidth="3" />

            <line x1="18" y1="130" x2="70" y2="130" stroke="#10b981" strokeWidth="3" />
            <line x1="75" y1="130" x2="140" y2="130" stroke="#e2e8f0" strokeWidth="3" />

            <line x1="10" y1="142" x2="45" y2="142" stroke="#94a3b8" strokeWidth="3" />
          </g>

          {/* =============================================================
              OVERLAPPING MAGNIFYING GLASS & ANIMATED INTERLOCKING GEARS
          ============================================================= */}
          <g transform="translate(340, 185)" filter="url(#fetLensGlow)">
            {/* Handle angled at 45 deg */}
            <path
              d="M 34 34 L 75 75 C 77 77 81 77 83 75 L 87 71 C 89 69 89 65 87 63 L 46 22 Z"
              fill="#051428"
              stroke="#00d2d4"
              strokeWidth="2"
            />
            <line x1="65" y1="63" x2="77" y2="51" stroke="#00d2d4" strokeWidth="2" opacity="0.8" />
            <line x1="71" y1="69" x2="83" y2="57" stroke="#00d2d4" strokeWidth="2" opacity="0.8" />

            {/* Lens Outer Bezel */}
            <circle cx="0" cy="0" r="50" fill="#030b18" stroke="#00d2d4" strokeWidth="6" />
            {/* Inner Ring Highlight */}
            <circle cx="0" cy="0" r="46" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.8" />

            {/* Glass Lens (Translucent Dark Blue Reflection) */}
            <circle cx="0" cy="0" r="44" fill="url(#fetLensReflect)" />

            {/* Crosshair guidelines */}
            <line x1="-40" y1="0" x2="-25" y2="0" stroke="#00d2d4" strokeWidth="1.8" />
            <line x1="25" y1="0" x2="40" y2="0" stroke="#00d2d4" strokeWidth="1.8" />
            <line x1="0" y1="-40" x2="0" y2="-25" stroke="#00d2d4" strokeWidth="1.8" />
            <line x1="0" y1="25" x2="0" y2="40" stroke="#00d2d4" strokeWidth="1.8" />

            {/* =========================================================
                ANIMATED INTERLOCKING GEARS (Functionality & Exploration)
            ========================================================= */}
            {/* Gear 1: Left / HexaLearn Green (#10b981) - Clockwise Rotation */}
            <g className="fet-gear-green">
              <circle cx="-10" cy="-2" r="16" fill="#10b981" />
              <circle cx="-10" cy="-2" r="6" fill="#030b18" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, k) => (
                <rect
                  key={k}
                  x="-13.5"
                  y="-23"
                  width="7"
                  height="7"
                  rx="1.5"
                  fill="#10b981"
                  transform={`rotate(${ang} -10 -2)`}
                />
              ))}
              <circle cx="-10" cy="-2" r="11" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
            </g>

            {/* Gear 2: Right / Cyan White (#e0f2fe) - Counter-Clockwise Rotation */}
            <g className="fet-gear-cyan">
              <circle cx="15" cy="6" r="13" fill="#00d2d4" />
              <circle cx="15" cy="6" r="5" fill="#030b18" />
              {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((ang, k) => (
                <rect
                  key={k}
                  x="12"
                  y="-11"
                  width="6"
                  height="6"
                  rx="1.2"
                  fill="#00d2d4"
                  transform={`rotate(${ang} 15 6)`}
                />
              ))}
              <circle cx="15" cy="6" r="9" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
            </g>
          </g>

          {/* Laptop Base & Keyboard Chassis */}
          <g transform="translate(-35, 276)">
            <path
              d="M 15 0 L 525 0 C 535 0 540 4 535 14 L 515 28 C 510 32 505 34 495 34 L 45 34 C 35 34 30 32 25 28 L 5 14 C 0 4 5 0 15 0 Z"
              fill="url(#fetLaptopBaseGrad)"
              stroke="rgba(0, 210, 212, 0.4)"
              strokeWidth="1.5"
            />
            <rect x="225" y="10" width="90" height="18" rx="3" fill="#06162d" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
            <rect x="185" y="0" width="170" height="5" rx="2" fill="#020814" />
            <line x1="50" y1="33" x2="490" y2="33" stroke="#00d2d4" strokeWidth="1.2" opacity="0.6" />
          </g>
        </g>
      </svg>
    </div>
  );
};
