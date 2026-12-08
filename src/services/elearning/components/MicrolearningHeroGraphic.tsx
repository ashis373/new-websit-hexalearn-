import React from 'react';

interface MicrolearningHeroGraphicProps {
  className?: string;
}

/**
 * MicrolearningHeroGraphic
 * Exact high-fidelity implementation matching the client's reference design architecture:
 * - Top glowing progress bar (Cyan-to-Green gradient + angled diagonal hash stripes)
 * - 2x2 Grid of 4 Microlearning Modalities:
 *   1. MICRO-VIDEO (90 SEC): Interactive video player mockup with code refactoring demo
 *   2. DECISION LAB (2 MINS): Branching decision tree with scenario nodes & outcome leaves
 *   3. JOB AID (ON-DEMAND): Tablet checklist mockup with deployment protocols
 *   4. RAPID CHECK (1 MIN): Micro-quiz summary interface with answer options & speed gauge
 * - Two Prominent Bottom Overlapping Floating Badges:
 *   - Left: Star-burst badge with "QUIZ WIZARD: Completed"
 *   - Right: Official HexaLearn Favicon Logo badge with "DAILY SPRINT: 3 MIN VIDEO READY"
 */
export const MicrolearningHeroGraphic: React.FC<MicrolearningHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`microlearning-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      aria-label="HexaLearn Microlearning Modalities: Micro-Video, Decision Lab, Job Aid, and Rapid Check"
      role="img"
    >
      <style>{`
        @keyframes microGlowPulse {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(0, 210, 212, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.8)); }
        }
        @keyframes microGreenGlow {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(103, 200, 74, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(103, 200, 74, 0.8)); }
        }
        @keyframes microDashFlow {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
        .micro-pulse-cyan {
          animation: microGlowPulse 3s ease-in-out infinite;
        }
        .micro-pulse-green {
          animation: microGreenGlow 3s ease-in-out infinite;
        }
        .micro-tree-flow {
          stroke-dasharray: 4 3;
          animation: microDashFlow 2.5s linear infinite;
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
          <filter id="ref-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="ref-glow-green" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="ref-card-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000714" floodOpacity="0.75" />
          </filter>

          {/* Gradients */}
          <linearGradient id="refMainBg" x1="0" y1="0" x2="0" y2="515" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#041226" />
            <stop offset="50%" stopColor="#020b18" />
            <stop offset="100%" stopColor="#010712" />
          </linearGradient>

          <linearGradient id="refCardBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#041933" />
            <stop offset="100%" stopColor="#020e1e" />
          </linearGradient>

          {/* Top Progress Gradient (Cyan to Vibrant Green) */}
          <linearGradient id="refTopProgressGrad" x1="0" y1="0" x2="410" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="70%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Diagonal Stripes Pattern for the remaining 40% of progress */}
          <pattern id="refStripesPattern" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="10" stroke="#67C84A" strokeWidth="2.5" opacity="0.65" />
          </pattern>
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
          fill="url(#refMainBg)"
          stroke="rgba(0, 210, 212, 0.32)"
          strokeWidth="1.5"
          filter="url(#ref-card-shadow)"
        />

        {/* Subtle Background Blueprint Grid */}
        <g opacity="0.04" stroke="#00D2D4" strokeWidth="1">
          <line x1="20" y1="75" x2="740" y2="75" />
          <line x1="20" y1="245" x2="740" y2="245" strokeDasharray="4 4" />
          <line x1="380" y1="20" x2="380" y2="450" strokeDasharray="4 4" />
        </g>

        {/* ======================================================== */}
        {/* 2. TOP HEADER PROGRESS & STRIPES BAR                    */}
        {/* ======================================================== */}
        <g transform="translate(36, 28)">
          {/* Base track */}
          <rect
            x="0"
            y="0"
            width="688"
            height="18"
            rx="9"
            fill="rgba(2, 20, 42, 0.7)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* Filled Progress Section (Left 62% ~ 426px) */}
          <rect
            x="0"
            y="0"
            width="426"
            height="18"
            rx="9"
            fill="url(#refTopProgressGrad)"
            filter="url(#ref-glow-cyan)"
          />

          {/* Diagonal Hash Stripes Section (Right 38% ~ 262px) */}
          <rect
            x="426"
            y="0"
            width="262"
            height="18"
            rx="9"
            fill="url(#refStripesPattern)"
          />
        </g>

        {/* ======================================================== */}
        {/* 3. 2x2 GRID OF THE 4 MODALITY CARDS                      */}
        {/* ======================================================== */}

        {/* -------------------------------------------------------- */}
        {/* CARD 1: TOP-LEFT — MICRO-VIDEO (⏱ 90 SEC)              */}
        {/* -------------------------------------------------------- */}
        <g transform="translate(36, 62)">
          {/* Card Border Housing */}
          <rect
            x="0"
            y="0"
            width="334"
            height="172"
            rx="14"
            fill="url(#refCardBg)"
            stroke="#00D2D4"
            strokeWidth="1.6"
          />

          {/* Left Column: Icon Badge & Labels */}
          <g transform="translate(14, 26)">
            {/* Circular Play Badge */}
            <circle cx="48" cy="40" r="25" fill="#021c38" stroke="#00D2D4" strokeWidth="2" />
            <circle cx="48" cy="40" r="29" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
            {/* Play Triangle */}
            <polygon points="43,30 43,50 58,40" fill="none" stroke="#00D2D4" strokeWidth="2.2" strokeLinejoin="round" />

            {/* Labels */}
            <text x="48" y="82" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">
              Micro-video
            </text>
            <text x="48" y="98" fill="#00D2D4" fontSize="9" fontWeight="700" textAnchor="middle">
              ⏱ 90 sec
            </text>
          </g>

          {/* Right Column: Sleek Video Player Mockup Window */}
          <g transform="translate(132, 16)">
            {/* Player Frame */}
            <rect
              x="0"
              y="0"
              width="190"
              height="118"
              rx="9"
              fill="#010a17"
              stroke="rgba(0, 210, 212, 0.4)"
              strokeWidth="1"
            />

            {/* Video Left Title */}
            <text x="14" y="38" fill="#ffffff" fontSize="11" fontWeight="800" letterSpacing="0.02em">
              Video
            </text>
            <text x="14" y="52" fill="#ffffff" fontSize="11" fontWeight="800" letterSpacing="0.02em">
              lesson
            </text>

            {/* Video Right Code Window Mockup */}
            <g transform="translate(76, 12)">
              <rect x="0" y="0" width="104" height="78" rx="4" fill="#031429" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" />
              {/* Code lines */}
              <line x1="8" y1="16" x2="72" y2="16" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="8" y1="24" x2="90" y2="24" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="32" x2="80" y2="32" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="40" x2="65" y2="40" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="8" y1="48" x2="50" y2="48" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="8" y1="56" x2="84" y2="56" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="8" y1="64" x2="60" y2="64" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Central Play Button Overlay */}
            <circle cx="95" cy="54" r="13" fill="rgba(0, 0, 0, 0.6)" stroke="#ffffff" strokeWidth="1.5" />
            <polygon points="92,48 92,60 102,54" fill="#ffffff" />

            {/* Bottom Scrubber Bar */}
            <g transform="translate(10, 96)">
              {/* Progress track */}
              <rect x="0" y="4" width="170" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.2)" />
              <rect x="0" y="4" width="95" height="3" rx="1.5" fill="#00D2D4" />
              <circle cx="95" cy="5.5" r="3.5" fill="#ffffff" />

              {/* Controls */}
              <polygon points="2,14 2,20 7,17" fill="#ffffff" />
              <rect x="16" y="14" width="14" height="6" rx="1" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="0.8" />
              <text x="36" y="19" fill="#8da2c0" fontSize="6.5">0:45 / 1:30</text>
              {/* Fullscreen icon */}
              <path d="M 160 14 H 166 V 20 M 166 14 L 161 19" stroke="#ffffff" strokeWidth="0.8" fill="none" />
            </g>
          </g>

          {/* Bottom Title Label */}
          <text x="227" y="152" fill="#d2e2f6" fontSize="9.5" fontWeight="600" textAnchor="middle">
            Video: Code Refactoring 101
          </text>
        </g>

        {/* -------------------------------------------------------- */}
        {/* CARD 2: TOP-RIGHT — DECISION LAB (⚡ 2 MINS)             */}
        {/* -------------------------------------------------------- */}
        <g transform="translate(390, 62)">
          {/* Card Border Housing */}
          <rect
            x="0"
            y="0"
            width="334"
            height="172"
            rx="14"
            fill="url(#refCardBg)"
            stroke="#67C84A"
            strokeWidth="1.6"
          />

          {/* Left Column: Icon Badge & Labels */}
          <g transform="translate(14, 26)">
            {/* Circular Lightning Badge */}
            <circle cx="48" cy="40" r="25" fill="#021c11" stroke="#67C84A" strokeWidth="2" />
            <circle cx="48" cy="40" r="29" fill="none" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" />
            {/* Lightning Icon */}
            <polygon points="49,27 41,39 47,39 46,51 55,37 49,37" fill="none" stroke="#67C84A" strokeWidth="2" strokeLinejoin="round" />

            {/* Labels */}
            <text x="48" y="82" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">
              Decision lab
            </text>
            <text x="48" y="98" fill="#67C84A" fontSize="9" fontWeight="700" textAnchor="middle">
              ⚡ 2 mins
            </text>
          </g>

          {/* Right Column: Decision Tree Diagram Mockup */}
          <g transform="translate(132, 16)">
            {/* Top Sub-Bar */}
            <rect x="10" y="4" width="168" height="4" rx="2" fill="rgba(255, 255, 255, 0.12)" />
            <rect x="10" y="4" width="85" height="4" rx="2" fill="#00D2D4" />
            <circle cx="95" cy="6" r="6" fill="#021c11" stroke="#67C84A" strokeWidth="1.2" />
            <polygon points="95,3 92,7 95,7 94,9 98,5 95,5" fill="#67C84A" />

            {/* Root Scenario Box */}
            <rect x="36" y="24" width="116" height="22" rx="5" fill="#03162a" stroke="#00D2D4" strokeWidth="1" />
            <text x="94" y="38" fill="#ffffff" fontSize="8" fontWeight="700" textAnchor="middle">
              Scenario Simulation
            </text>

            {/* Branching Lines from Root to Children */}
            <path d="M 94 46 L 94 56 L 44 56 L 44 68" fill="none" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1.2" />
            <path d="M 94 46 L 94 56 L 144 56 L 144 68" fill="none" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1.2" />

            {/* Level 2: Left Decision Node (width 76px, clean fit) */}
            <rect x="6" y="68" width="76" height="20" rx="4" fill="#021424" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="0.8" />
            <text x="44" y="81" fill="#a4c6eb" fontSize="7.5" fontWeight="700" textAnchor="middle">
              Isolate Cluster
            </text>

            {/* Level 2: Right Decision Node (width 76px, clean fit) */}
            <rect x="106" y="68" width="76" height="20" rx="4" fill="#021c12" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="0.8" />
            <text x="144" y="81" fill="#a4ebb6" fontSize="7.5" fontWeight="700" textAnchor="middle">
              Escalate Alert
            </text>

            {/* Level 3: Outcome Branching Lines */}
            <path d="M 44 88 L 44 98" fill="none" stroke="#00D2D4" strokeWidth="1" />
            <path d="M 144 88 L 144 98" fill="none" stroke="#67C84A" strokeWidth="1" />

            {/* Outcome Pills */}
            <rect x="16" y="98" width="56" height="15" rx="7.5" fill="rgba(0, 210, 212, 0.15)" stroke="#00D2D4" strokeWidth="0.8" />
            <text x="44" y="109" fill="#00D2D4" fontSize="7" fontWeight="800" textAnchor="middle">
              ✓ Resolved
            </text>

            <rect x="116" y="98" width="56" height="15" rx="7.5" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="0.8" />
            <text x="144" y="109" fill="#67C84A" fontSize="7" fontWeight="800" textAnchor="middle">
              ✓ Verified
            </text>

            {/* Bottom Outcome Satellite Icon Clusters */}
            {/* Left Cluster */}
            <circle cx="24" cy="128" r="6" fill="#021222" stroke="#00D2D4" strokeWidth="0.8" />
            <circle cx="38" cy="128" r="6" fill="#021222" stroke="#00D2D4" strokeWidth="0.8" />
            <circle cx="52" cy="128" r="6" fill="#021222" stroke="#00D2D4" strokeWidth="0.8" />
            <circle cx="66" cy="128" r="6" fill="#021222" stroke="#00D2D4" strokeWidth="0.8" />
            <path d="M 44 113 L 44 120" stroke="#00D2D4" strokeWidth="0.8" />

            {/* Right Cluster */}
            <circle cx="124" cy="128" r="6" fill="#01180d" stroke="#67C84A" strokeWidth="0.8" />
            <circle cx="138" cy="128" r="6" fill="#01180d" stroke="#67C84A" strokeWidth="0.8" />
            <circle cx="152" cy="128" r="6" fill="#01180d" stroke="#67C84A" strokeWidth="0.8" />
            <circle cx="166" cy="128" r="6" fill="#01180d" stroke="#67C84A" strokeWidth="0.8" />
            <path d="M 144 113 L 144 120" stroke="#67C84A" strokeWidth="0.8" />
          </g>
        </g>

        {/* -------------------------------------------------------- */}
        {/* CARD 3: BOTTOM-LEFT — JOB AID (📱 ON-DEMAND)             */}
        {/* -------------------------------------------------------- */}
        <g transform="translate(36, 246)">
          {/* Card Border Housing */}
          <rect
            x="0"
            y="0"
            width="334"
            height="172"
            rx="14"
            fill="url(#refCardBg)"
            stroke="#67C84A"
            strokeWidth="1.6"
          />

          {/* Left Column: Icon Badge & Labels */}
          <g transform="translate(14, 26)">
            {/* Circular Document Badge */}
            <circle cx="48" cy="40" r="25" fill="#021c11" stroke="#67C84A" strokeWidth="2" />
            <circle cx="48" cy="40" r="29" fill="none" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" />
            {/* Document Icon */}
            <rect x="41" y="28" width="14" height="20" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.8" />
            <line x1="45" y1="33" x2="51" y2="33" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="45" y1="38" x2="51" y2="38" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="45" y1="43" x2="49" y2="43" stroke="#67C84A" strokeWidth="1.2" />

            {/* Labels */}
            <text x="48" y="82" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">
              Job aid
            </text>
            <text x="48" y="98" fill="#67C84A" fontSize="9" fontWeight="700" textAnchor="middle">
              📱 On-demand
            </text>
          </g>

          {/* Right Column: Tablet Deployment Checklist Mockup */}
          <g transform="translate(132, 14)">
            {/* Tablet Shell */}
            <rect
              x="0"
              y="0"
              width="190"
              height="144"
              rx="9"
              fill="#010a17"
              stroke="rgba(103, 200, 74, 0.45)"
              strokeWidth="1"
            />
            {/* Camera dot on tablet bezel */}
            <circle cx="184" cy="72" r="1.5" fill="rgba(255, 255, 255, 0.4)" />

            {/* Checklist Title */}
            <text x="14" y="24" fill="#ffffff" fontSize="9.5" fontWeight="800" letterSpacing="0.03em">
              Deployment Checklist
            </text>
            <line x1="14" y1="30" x2="176" y2="30" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="0.8" />

            {/* Checklist Item 1 (Checked) */}
            <g transform="translate(14, 40)">
              <rect x="0" y="0" width="12" height="12" rx="2.5" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1.2" />
              <path d="M 2.5 6 L 5 8.5 L 9.5 3" fill="none" stroke="#67C84A" strokeWidth="1.5" />
              <text x="18" y="9.5" fill="#ffffff" fontSize="8.5" fontWeight="700">
                Protocol Verification
              </text>
            </g>

            {/* Checklist Item 2 (Checked) */}
            <g transform="translate(14, 62)">
              <rect x="0" y="0" width="12" height="12" rx="2.5" fill="rgba(103, 200, 74, 0.2)" stroke="#67C84A" strokeWidth="1.2" />
              <path d="M 2.5 6 L 5 8.5 L 9.5 3" fill="none" stroke="#67C84A" strokeWidth="1.5" />
              <text x="18" y="9.5" fill="#ffffff" fontSize="8.5" fontWeight="700">
                Security Sign-Off
              </text>
            </g>

            {/* Checklist Item 3 (Checked) */}
            <g transform="translate(14, 84)">
              <rect x="0" y="0" width="12" height="12" rx="2.5" fill="rgba(0, 210, 212, 0.2)" stroke="#00D2D4" strokeWidth="1.2" />
              <path d="M 2.5 6 L 5 8.5 L 9.5 3" fill="none" stroke="#00D2D4" strokeWidth="1.5" />
              <text x="18" y="9.5" fill="#00D2D4" fontSize="8.5" fontWeight="700">
                Auto-Scaling Verification
              </text>
            </g>

            {/* Checklist Item 4 (Pending) */}
            <g transform="translate(14, 106)">
              <rect x="0" y="0" width="12" height="12" rx="2.5" fill="none" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
              <text x="18" y="9.5" fill="#8da2c0" fontSize="8.5" fontWeight="600">
                Live Deployment Audit
              </text>
            </g>
          </g>
        </g>

        {/* -------------------------------------------------------- */}
        {/* CARD 4: BOTTOM-RIGHT — RAPID CHECK (🎯 1 MIN)            */}
        {/* -------------------------------------------------------- */}
        <g transform="translate(390, 246)">
          {/* Card Border Housing */}
          <rect
            x="0"
            y="0"
            width="334"
            height="172"
            rx="14"
            fill="url(#refCardBg)"
            stroke="#00D2D4"
            strokeWidth="1.6"
          />

          {/* Left Column: Icon Badge & Labels */}
          <g transform="translate(14, 26)">
            {/* Circular Target / Check Badge */}
            <circle cx="48" cy="40" r="25" fill="#021c38" stroke="#00D2D4" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="48" cy="40" r="29" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
            {/* Checkmark in circle */}
            <path d="M 42 40 L 46 44 L 55 34" fill="none" stroke="#00D2D4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

            {/* Labels */}
            <text x="48" y="82" fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">
              Rapid check
            </text>
            <text x="48" y="98" fill="#00D2D4" fontSize="9" fontWeight="700" textAnchor="middle">
              🎯 1 min
            </text>
          </g>

          {/* Right Column: Quick Quiz Summary Window Mockup */}
          <g transform="translate(132, 14)">
            {/* Window Shell */}
            <rect
              x="0"
              y="0"
              width="190"
              height="144"
              rx="9"
              fill="#010a17"
              stroke="rgba(0, 210, 212, 0.4)"
              strokeWidth="1"
            />

            {/* Window Header */}
            <line x1="0" y1="15" x2="190" y2="15" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="0.8" />

            {/* Left Sub-Window: Quiz Summary Options */}
            <g transform="translate(10, 22)">
              <text x="0" y="8" fill="#ffffff" fontSize="8.5" fontWeight="800">
                Quick quiz summary
              </text>

              {/* Option 1 */}
              <g transform="translate(0, 16)">
                <rect x="0" y="0" width="108" height="19" rx="4" fill="rgba(0, 210, 212, 0.12)" stroke="#00D2D4" strokeWidth="0.8" />
                <path d="M 6 10 L 9 13 L 14 7" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
                <text x="20" y="13" fill="#ffffff" fontSize="7.5" fontWeight="600">Summary A</text>
              </g>

              {/* Option 2 */}
              <g transform="translate(0, 39)">
                <rect x="0" y="0" width="108" height="19" rx="4" fill="rgba(103, 200, 74, 0.12)" stroke="#67C84A" strokeWidth="0.8" />
                <path d="M 6 10 L 9 13 L 14 7" fill="none" stroke="#67C84A" strokeWidth="1.2" />
                <text x="20" y="13" fill="#ffffff" fontSize="7.5" fontWeight="600">Summary B</text>
              </g>

              {/* Option 3 */}
              <g transform="translate(0, 62)">
                <rect x="0" y="0" width="108" height="19" rx="4" fill="rgba(0, 210, 212, 0.12)" stroke="#00D2D4" strokeWidth="0.8" />
                <path d="M 6 10 L 9 13 L 14 7" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
                <text x="20" y="13" fill="#ffffff" fontSize="7.5" fontWeight="600">Summary C</text>
              </g>

              {/* Submit Buttons */}
              <rect x="42" y="88" width="32" height="14" rx="7" fill="#67C84A" />
              <text x="58" y="98" fill="#001428" fontSize="6.5" fontWeight="900" textAnchor="middle">Next</text>

              <rect x="78" y="88" width="30" height="14" rx="7" fill="rgba(255, 255, 255, 0.1)" />
              <text x="93" y="98" fill="#ffffff" fontSize="6.5" fontWeight="700" textAnchor="middle">Exit</text>
            </g>

            {/* Right Sub-Window: Speedometer / Metrics Gauge */}
            <g transform="translate(126, 20)">
              {/* Speedometer semi-circle */}
              <path d="M 8 32 A 22 22 0 0 1 48 32" fill="none" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="4" />
              <path d="M 8 32 A 22 22 0 0 1 42 16" fill="none" stroke="#00D2D4" strokeWidth="4" strokeLinecap="round" />
              {/* Needle */}
              <line x1="28" y1="32" x2="36" y2="19" stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="28" cy="32" r="2.5" fill="#ffffff" />
              <text x="28" y="42" fill="#8da2c0" fontSize="7" fontWeight="600" textAnchor="middle">Speed Score</text>

              {/* Clean Metric Chip 1: Accuracy */}
              <g transform="translate(2, 50)">
                <rect x="0" y="0" width="54" height="22" rx="4" fill="#031427" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />
                <text x="27" y="14" fill="#00D2D4" fontSize="8" fontWeight="800" textAnchor="middle">98% SCORE</text>
              </g>

              {/* Clean Metric Chip 2: Speed / Time */}
              <g transform="translate(2, 76)">
                <rect x="0" y="0" width="54" height="22" rx="4" fill="#031427" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="0.8" />
                <text x="27" y="14" fill="#67C84A" fontSize="8" fontWeight="800" textAnchor="middle">48s SPRINT</text>
              </g>

              {/* Mastery Verified Badge */}
              <g transform="translate(2, 102)">
                <rect x="0" y="0" width="54" height="15" rx="7.5" fill="rgba(103, 200, 74, 0.15)" stroke="#67C84A" strokeWidth="0.8" />
                <text x="27" y="11" fill="#67C84A" fontSize="7" fontWeight="800" textAnchor="middle">✓ MASTERED</text>
              </g>
            </g>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 4. THE TWO PROMINENT BOTTOM FLOATING BADGES             */}
        {/* ======================================================== */}

        {/* --- LEFT FLOATING BADGE: Quiz wizard: Completed --- */}
        <g transform="translate(62, 422)">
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
            filter="url(#ref-card-shadow)"
          />

          {/* Left Glowing Circle with Star Badge */}
          <circle cx="44" cy="34" r="28" fill="#011933" stroke="#00D2D4" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Star-burst vector icon with glow */}
          <g transform="translate(44, 34)" filter="url(#ref-glow-cyan)">
            {/* Outer Star */}
            <polygon
              points="0,-16 4.8,-5 16,-5 7.2,2.5 10.4,14 0,7 -10.4,14 -7.2,2.5 -16,-5 -4.8,-5"
              fill="none"
              stroke="#00D2D4"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Inner Star */}
            <polygon
              points="0,-8 2.4,-2.5 8,-2.5 3.6,1.2 5.2,7 0,3.5 -5.2,7 -3.6,1.2 -8,-2.5 -2.4,-2.5"
              fill="#67C84A"
            />
            {/* Ambient Rays */}
            <line x1="0" y1="-21" x2="0" y2="-18" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="-14" x2="14" y2="-12" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="14" x2="14" y2="12" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="-16" y1="-14" x2="-14" y2="-12" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="-16" y1="14" x2="-14" y2="12" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="900" letterSpacing="0.04em">
            Quiz wizard:
          </text>
          <text x="88" y="50" fill="#00D2D4" fontSize="13" fontWeight="700">
            Completed
          </text>
        </g>

        {/* --- RIGHT FLOATING BADGE: Daily sprint: 3 min video ready --- */}
        <g transform="translate(402, 422)">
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
            filter="url(#ref-card-shadow)"
          />

          {/* Left Glowing Circle with Official HexaLearn Favicon Logo */}
          <circle cx="44" cy="34" r="28" fill="#011b15" stroke="#67C84A" strokeWidth="2" />
          <circle cx="44" cy="34" r="32" fill="none" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Official HexaLearn Favicon Logo in Circle (Precisely Centered) */}
          <g transform="translate(44, 34)">
            <image
              href={faviconUrl}
              xlinkHref={faviconUrl}
              x="-12"
              y="-17.5"
              width="29"
              height="38"
              preserveAspectRatio="none"
            />
          </g>

          {/* Badge Typography */}
          <text x="88" y="32" fill="#ffffff" fontSize="13.5" fontWeight="900" letterSpacing="0.04em">
            Daily sprint:
          </text>
          <text x="88" y="50" fill="#67C84A" fontSize="13" fontWeight="800">
            3 min video ready
          </text>
        </g>
      </svg>
    </div>
  );
};
