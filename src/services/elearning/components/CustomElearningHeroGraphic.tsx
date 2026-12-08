import React from 'react';

interface CustomElearningHeroGraphicProps {
  className?: string;
}

/**
 * CustomElearningHeroGraphic
 * High-precision vector architecture schematic implementing the client's new reference graphic:
 * - Central High-Tech Laptop with Interactive Video Player & Assessment Checklist
 * - 4 Upper/Side Satellite Capability Badges (Instructional Design, Quality Audit, Responsive Multi-Device, Targeted Outcomes)
 * - 5 Connected Bottom Delivery Nodes with bold labels:
 *     1. CUSTOM DEVELOPMENT (Gear Engine)
 *     2. INSTRUCTIONAL DESIGN (Layered Architecture)
 *     3. INTERACTIVE LEARNING (Hero Open Book Node with Glowing Lime/Green Aura)
 *     4. LEARNER ENGAGEMENT (Collaborative User Community)
 *     5. MEASURABLE IMPACT (Performance Growth Analytics & Trend Arrow)
 * - Animated neural circuit traces, flowing pulses, and glowing terminal connection beacons.
 * - Deep cyber blue blueprint grid background aligned with HexaLearn's design language.
 */
export const CustomElearningHeroGraphic: React.FC<CustomElearningHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`custom-elearning-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      aria-label="HexaLearn Custom learning platform architecture showing interactive learning workstation connected to 9 capability nodes"
      role="img"
    >
      <style>{`
        @keyframes circuitPulseFlow {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes heroAuraPulse {
          0%, 100% { filter: drop-shadow(0 0 8px rgba(103, 200, 74, 0.6)) drop-shadow(0 0 20px rgba(103, 200, 74, 0.3)); }
          50% { filter: drop-shadow(0 0 16px rgba(103, 200, 74, 0.95)) drop-shadow(0 0 32px rgba(103, 200, 74, 0.55)); }
        }
        @keyframes laptopLevitate {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3.5px); }
        }
        @keyframes nodeBeaconPing {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        @keyframes haloOrbitCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .halo-orbit {
          transform-origin: 400px 175px;
          animation: haloOrbitCW 48s linear infinite;
        }
        .circuit-flow-trace {
          stroke-dasharray: 6 6;
          animation: circuitPulseFlow 1.6s linear infinite;
        }
        .hero-green-aura {
          animation: heroAuraPulse 3.2s ease-in-out infinite;
        }
        .laptop-hover-float {
          animation: laptopLevitate 5s ease-in-out infinite;
        }
        .beacon-terminal {
          animation: nodeBeaconPing 2.4s ease-in-out infinite;
          transform-origin: center;
        }

        @media (prefers-reduced-motion: reduce) {
          .halo-orbit,
          .circuit-flow-trace,
          .hero-green-aura,
          .laptop-hover-float,
          .beacon-terminal {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 800 520"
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
          <filter id="neon-cyan-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="neon-green-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="hero-green-heavy-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="card-soft-shadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000714" floodOpacity="0.85" />
          </filter>

          {/* Gradients */}
          <radialGradient id="center-ambient-glow" cx="50%" cy="38%" r="48%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#004593" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="laptop-frame-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#021E42" />
            <stop offset="100%" stopColor="#000D22" />
          </linearGradient>

          <linearGradient id="laptop-screen-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#021838" />
            <stop offset="60%" stopColor="#01122C" />
            <stop offset="100%" stopColor="#00091A" />
          </linearGradient>

          <linearGradient id="satellite-badge-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#011A3E" />
            <stop offset="100%" stopColor="#000B1C" />
          </linearGradient>

          <linearGradient id="hero-node-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#012842" />
            <stop offset="100%" stopColor="#001428" />
          </linearGradient>

          {/* Cyber Blueprint Grid Pattern */}
          <pattern id="hero-blueprint-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30,0 L 0,0 0,30" fill="none" stroke="rgba(0, 210, 212, 0.05)" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* ── 0. BACKGROUND GRID & AMBIENT RADIAL GLOW ── */}
        <rect width="800" height="520" fill="url(#hero-blueprint-grid)" opacity="0.9" />
        <circle cx="400" cy="180" r="280" fill="url(#center-ambient-glow)" />

        {/* Halo Orbit Dashed Ring behind laptop */}
        <g className="halo-orbit" opacity="0.4">
          <circle cx="400" cy="175" r="165" fill="none" stroke="#00D2D4" strokeWidth="1.2" strokeDasharray="5 7" />
          <circle cx="235" cy="175" r="3" fill="#67C84A" />
          <circle cx="565" cy="175" r="3" fill="#00D2D4" />
        </g>

        {/* ── 1. CIRCUIT TRACES & TERMINAL NODES ── */}
        <g id="circuit-traces" strokeLinecap="round" strokeLinejoin="round">
          {/* Trace 1: Top-Left (Graduation Cap) */}
          <path d="M 224,95 C 255,95 260,118 280,118" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 224,95 C 255,95 260,118 280,118" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="224" cy="95" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />

          {/* Trace 2: Middle-Left (Clipboard) */}
          <path d="M 179,225 L 268,225" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 179,225 L 268,225" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="179" cy="225" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />
          <circle cx="268" cy="225" r="3.5" fill="#67C84A" filter="url(#neon-green-glow)" />

          {/* Trace 3: Top-Right (Multi-Device) */}
          <path d="M 576,95 C 545,95 540,118 520,118" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 576,95 C 545,95 540,118 520,118" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="576" cy="95" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />

          {/* Trace 4: Middle-Right (Target / Bullseye) */}
          <path d="M 621,225 L 532,225" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 621,225 L 532,225" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="621" cy="225" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />
          <circle cx="532" cy="225" r="3.5" fill="#67C84A" filter="url(#neon-green-glow)" />

          {/* Bottom Bus 1: Custom Development (Node 1) */}
          <path d="M 340,250 L 340,282 C 340,315 135,315 135,372" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 340,250 L 340,282 C 340,315 135,315 135,372" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="135" cy="372" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />

          {/* Bottom Bus 2: Instructional Design (Node 2) */}
          <path d="M 370,250 L 370,292 C 370,330 265,330 265,372" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 370,250 L 370,292 C 370,330 265,330 265,372" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="265" cy="372" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />

          {/* Bottom Bus 3: Interactive Learning (Hero Center Node 3) */}
          <path d="M 400,250 L 400,366" fill="none" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="2.2" />
          <path d="M 400,250 L 400,366" fill="none" stroke="#67C84A" strokeWidth="2.4" className="circuit-flow-trace" />
          <circle cx="400" cy="366" r="3.8" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />

          {/* Bottom Bus 4: Learner Engagement (Node 4) */}
          <path d="M 430,250 L 430,292 C 430,330 535,330 535,372" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 430,250 L 430,292 C 430,330 535,330 535,372" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="535" cy="372" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />

          {/* Bottom Bus 5: Measurable Impact (Node 5) */}
          <path d="M 460,250 L 460,282 C 460,315 665,315 665,372" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.8" />
          <path d="M 460,250 L 460,282 C 460,315 665,315 665,372" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="circuit-flow-trace" />
          <circle cx="665" cy="372" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" className="beacon-terminal" />
        </g>

        {/* ── 2. CENTRAL HIGH-TECH ELEARNING LAPTOP ── */}
        <g id="center-laptop" className="laptop-hover-float" filter="url(#card-soft-shadow)">
          {/* Laptop Screen Bezel */}
          <rect
            x="280"
            y="80"
            width="240"
            height="150"
            rx="12"
            fill="url(#laptop-frame-grad)"
            stroke="#00D2D4"
            strokeWidth="1.8"
          />

          {/* Bezel Traffic Light Dots */}
          <circle cx="295" cy="91" r="2.2" fill="#EF4444" opacity="0.9" />
          <circle cx="303" cy="91" r="2.2" fill="#F59E0B" opacity="0.9" />
          <circle cx="311" cy="91" r="2.2" fill="#10B981" opacity="0.9" />

          {/* Inner Display Screen Area */}
          <rect
            x="290"
            y="100"
            width="220"
            height="120"
            rx="6"
            fill="url(#laptop-screen-grad)"
            stroke="rgba(0, 210, 212, 0.4)"
            strokeWidth="1"
          />

          {/* Screen Content - Left: Video Player Box */}
          <g transform="translate(302, 112)">
            <rect
              x="0"
              y="0"
              width="108"
              height="80"
              rx="6"
              fill="rgba(0, 210, 212, 0.08)"
              stroke="#00D2D4"
              strokeWidth="1.4"
            />
            {/* Play Button Triangle */}
            <polygon points="48,32 68,40 48,48" fill="#FFFFFF" filter="url(#neon-cyan-glow)" />

            {/* Video Scrubber Deck Line */}
            <line x1="8" y1="68" x2="100" y2="68" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" strokeLinecap="round" />
            <line x1="8" y1="68" x2="48" y2="68" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="48" cy="68" r="3.2" fill="#67C84A" filter="url(#neon-green-glow)" />
          </g>

          {/* Screen Content - Right: Interactive Assessment Checklist */}
          <g transform="translate(424, 116)">
            {/* Checklist Item 1 */}
            <g transform="translate(0, 0)">
              <rect x="0" y="0" width="16" height="16" rx="3.5" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="1.4" />
              <path d="M 4,8 L 7,11 L 12,5" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="24" y1="8" x2="72" y2="8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Checklist Item 2 */}
            <g transform="translate(0, 26)">
              <rect x="0" y="0" width="16" height="16" rx="3.5" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="1.4" />
              <path d="M 4,8 L 7,11 L 12,5" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="24" y1="8" x2="68" y2="8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Checklist Item 3 */}
            <g transform="translate(0, 52)">
              <rect x="0" y="0" width="16" height="16" rx="3.5" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="1.4" />
              <path d="M 4,8 L 7,11 L 12,5" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="24" y1="8" x2="56" y2="8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>

          {/* Laptop Keyboard Base & Perspective Deck */}
          <polygon
            points="252,246 548,246 532,230 268,230"
            fill="#011530"
            stroke="#00D2D4"
            strokeWidth="1.6"
          />

          {/* Laptop Base Lower Lip */}
          <path
            d="M 252,246 L 548,246 L 538,254 L 262,254 Z"
            fill="#000D22"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />

          {/* Center Trackpad Slit */}
          <rect x="375" y="235" width="50" height="7" rx="3.5" fill="rgba(0, 210, 212, 0.18)" stroke="#00D2D4" strokeWidth="1" />

          {/* Ambient Underglow Lighting */}
          <line x1="256" y1="254" x2="544" y2="254" stroke="#00D2D4" strokeWidth="2" filter="url(#neon-cyan-glow)" />
        </g>

        {/* ── 3. FOUR UPPER & SIDE CAPABILITY SATELLITE BADGES ── */}

        {/* Node A (Top-Left): Graduation Cap (Instructional Design / LXD) */}
        <g id="node-graduation-cap" transform="translate(190, 95)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="34" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Graduation Cap Vector Icon */}
          <g transform="translate(0, -2)">
            {/* Diamond Board */}
            <polygon points="0,-12 18,-4 0,4 -18,-4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
            {/* Skull Cap Base */}
            <path d="M -11,0 L -11,9 C -11,14 11,14 11,9 L 11,0" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            {/* Hanging Tassel */}
            <path d="M 18,-4 L 20,8 L 19,10" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="19" cy="11" r="1.5" fill="#67C84A" />
          </g>
        </g>

        {/* Node B (Middle-Left): Clipboard with Checkmarks */}
        <g id="node-clipboard" transform="translate(145, 225)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="34" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Clipboard Vector Icon */}
          <g transform="translate(-13, -16)">
            <rect x="0" y="3" width="26" height="30" rx="3.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            {/* Top Clip */}
            <rect x="7" y="0" width="12" height="6" rx="2" fill="#011A3E" stroke="#00D2D4" strokeWidth="1.5" />
            {/* 3 Checkmark lines */}
            <path d="M 6,12 L 9,15 L 14,9" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="17" y1="12" x2="21" y2="12" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

            <path d="M 6,19 L 9,22 L 14,16" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="17" y1="19" x2="21" y2="19" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

            <path d="M 6,26 L 9,29 L 14,23" fill="none" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="17" y1="26" x2="21" y2="26" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>

        {/* Node C (Top-Right): Responsive Multi-Device (Monitor + Smartphone) */}
        <g id="node-multi-device" transform="translate(610, 95)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="34" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Desktop Monitor + Smartphone Vector Icon */}
          <g transform="translate(0, -1)">
            {/* Desktop Screen */}
            <rect x="-17" y="-14" width="26" height="19" rx="2.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="-4" y1="5" x2="-4" y2="10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="-10" y1="10" x2="2" y2="10" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Mobile Smartphone (overlapping right) */}
            <rect x="5" y="-6" width="12" height="19" rx="2.5" fill="#011A3E" stroke="#00D2D4" strokeWidth="1.8" />
            <circle cx="11" cy="9" r="1" fill="#FFFFFF" />
          </g>
        </g>

        {/* Node D (Middle-Right): Bullseye Target with Arrow */}
        <g id="node-target" transform="translate(655, 225)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="34" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Concentric Target Circles */}
          <circle cx="0" cy="0" r="17" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="0" cy="0" r="11" fill="none" stroke="#00D2D4" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="5" fill="#67C84A" />

          {/* Arrow piercing the Bullseye */}
          <g transform="translate(4, -4)">
            <path d="M 12,-12 L 0,0" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 12,-12 L 6,-12 M 12,-12 L 12,-6" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* ── 4. FIVE BOTTOM DELIVERY NODES & LABELS ── */}

        {/* 1. CUSTOM DEVELOPMENT (Gear Engine) */}
        <g id="node-custom-development" transform="translate(135, 405)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="32" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="26" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Precision Gear Vector Icon */}
          <g transform="translate(0, 0)">
            <circle cx="0" cy="0" r="6.5" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
            {/* 8 Cog Teeth */}
            <path
              d="M -3,-14 L 3,-14 L 3,-11 C 5,-10 7,-8 8,-6 L 11,-7 L 14,-3 L 12,0 C 12,2 12,4 12,6 L 14,9 L 11,13 L 8,11 C 6,13 4,14 2,14 L 2,17 L -4,17 L -4,14 C -6,14 -8,13 -10,11 L -13,13 L -16,9 L -14,6 C -14,4 -14,2 -14,0 L -16,-3 L -13,-7 L -10,-6 C -8,-8 -6,-10 -4,-11 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </g>

          {/* Label Underneath */}
          <text x="0" y="52" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            CUSTOM
          </text>
          <text x="0" y="65" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            DEVELOPMENT
          </text>
        </g>

        {/* 2. INSTRUCTIONAL DESIGN (Layered Architecture) */}
        <g id="node-instructional-design" transform="translate(265, 405)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="32" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="26" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* 3 Isometric Stacked Layers */}
          <g transform="translate(0, -2)">
            {/* Top Layer */}
            <polygon points="0,-12 14,-6 0,0 -14,-6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
            {/* Middle Layer */}
            <path d="M -14,-1 L 0,5 L 14,-1" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {/* Bottom Layer */}
            <path d="M -14,4 L 0,10 L 14,4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Label Underneath */}
          <text x="0" y="52" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            INSTRUCTIONAL
          </text>
          <text x="0" y="65" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            DESIGN
          </text>
        </g>

        {/* 3. INTERACTIVE LEARNING (Hero Open Book Node with Glowing Lime/Green Aura) */}
        <g id="node-interactive-learning" transform="translate(400, 405)" className="hero-green-aura">
          {/* Double Glowing Rings */}
          <circle cx="0" cy="0" r="38" fill="url(#hero-node-grad)" stroke="#67C84A" strokeWidth="2.6" filter="url(#hero-green-heavy-glow)" />
          <circle cx="0" cy="0" r="32" fill="none" stroke="#67C84A" strokeWidth="1.5" opacity="0.8" />

          {/* Open Book Vector Icon */}
          <g transform="translate(0, 0)">
            {/* Left Page */}
            <path
              d="M -15,-11 C -9,-14 -3,-13 0,-10 L 0,10 C -3,7 -9,6 -15,9 Z"
              fill="none"
              stroke="#67C84A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Right Page */}
            <path
              d="M 15,-11 C 9,-14 3,-13 0,-10 L 0,10 C 3,7 9,6 15,9 Z"
              fill="none"
              stroke="#67C84A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Center Book Spine */}
            <line x1="0" y1="-10" x2="0" y2="10" stroke="#67C84A" strokeWidth="2" />
          </g>

          {/* Label Underneath (Vibrant Cyan Hero Highlight) */}
          <text x="0" y="56" fill="#00D2D4" fontSize="10.5" fontWeight="900" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.05em">
            INTERACTIVE
          </text>
          <text x="0" y="70" fill="#00D2D4" fontSize="10.5" fontWeight="900" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.05em">
            LEARNING
          </text>
        </g>

        {/* 4. LEARNER ENGAGEMENT (Collaborative Team / Users) */}
        <g id="node-learner-engagement" transform="translate(535, 405)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="32" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="26" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Group of 3 Learners / Community Vector Icon */}
          <g transform="translate(0, -1)">
            {/* Center User */}
            <circle cx="0" cy="-6" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M -8,9 C -8,4 -4,2 0,2 C 4,2 8,4 8,9" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />

            {/* Left User */}
            <circle cx="-10" cy="-3" r="3.5" fill="none" stroke="#00D2D4" strokeWidth="1.5" />
            <path d="M -16,10 C -16,6.5 -13,5 -9,5" fill="none" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />

            {/* Right User */}
            <circle cx="10" cy="-3" r="3.5" fill="none" stroke="#00D2D4" strokeWidth="1.5" />
            <path d="M 16,10 C 16,6.5 13,5 9,5" fill="none" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Label Underneath */}
          <text x="0" y="52" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            LEARNER
          </text>
          <text x="0" y="65" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            ENGAGEMENT
          </text>
        </g>

        {/* 5. MEASURABLE IMPACT (Growth Bar Chart with Trend Arrow) */}
        <g id="node-measurable-impact" transform="translate(665, 405)" filter="url(#card-soft-shadow)">
          <circle cx="0" cy="0" r="32" fill="url(#satellite-badge-grad)" stroke="#00D2D4" strokeWidth="1.8" filter="url(#neon-cyan-glow)" />
          <circle cx="0" cy="0" r="26" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />

          {/* Ascending Bar Chart + Growth Arrow */}
          <g transform="translate(0, 0)">
            {/* Bar 1 */}
            <rect x="-11" y="2" width="5" height="9" rx="1.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
            {/* Bar 2 */}
            <rect x="-3" y="-3" width="5" height="14" rx="1.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
            {/* Bar 3 */}
            <rect x="5" y="-9" width="5" height="20" rx="1.2" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />

            {/* Upward Growth Arrow */}
            <path d="M -12,0 L -2,-6 L 12,-13" fill="none" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 7,-13 L 13,-13 L 13,-7" fill="none" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Label Underneath */}
          <text x="0" y="52" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            MEASURABLE
          </text>
          <text x="0" y="65" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle" letterSpacing="0.04em">
            IMPACT
          </text>
        </g>
      </svg>
    </div>
  );
};
