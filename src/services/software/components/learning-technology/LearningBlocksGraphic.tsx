import React from 'react';

interface LearningBlocksGraphicProps {
  activeBlock: number;
  onSelectBlock?: (index: number) => void;
  className?: string;
}

export const LearningBlocksGraphic: React.FC<LearningBlocksGraphicProps> = ({
  activeBlock,
  onSelectBlock,
  className = ''
}) => {
  return (
    <div
      className={`learning-blocks-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1160px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes edtechSignalFlow {
          0% { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes edtechPulseRing {
          0%, 100% { transform: scale(1); opacity: 0.35; }
          50% { transform: scale(1.08); opacity: 0.85; }
        }
        .edtech-conduit {
          stroke-dasharray: 6 8;
          animation: edtechSignalFlow 2.4s linear infinite;
        }
        .edtech-pulse-ring {
          animation: edtechPulseRing 3s ease-in-out infinite;
          transform-origin: center;
        }
        .edtech-quadrant-card {
          cursor: pointer;
          transition: filter 0.24s ease;
        }
        .edtech-card-bg {
          transition: stroke 0.24s ease, fill 0.24s ease, stroke-width 0.24s ease;
        }
        .edtech-quadrant-card:hover .edtech-card-bg {
          stroke: #67C84A !important;
          stroke-width: 2px !important;
        }
        .edtech-quadrant-card.active .edtech-card-bg {
          stroke: #00D2D4 !important;
          stroke-width: 2.2px !important;
          fill: url(#edtechActiveFill) !important;
        }

        /* Responsive Switching: Desktop vs Mobile/Tablet Views */
        .lbg-desktop-svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .lbg-mobile-svg {
          display: none;
          width: 100%;
          height: auto;
        }
        @media (max-width: 860px) {
          .lbg-desktop-svg {
            display: none !important;
          }
          .lbg-mobile-svg {
            display: block !important;
          }
        }
      `}</style>

      {/* =========================================================================
          DESKTOP BLUEPRINT VIEW (viewBox="0 0 1160 640")
          - 30px horizontal clearance & 22px vertical clearance around Center Hub
          - ZERO OVERLAP
          - Clean, decluttered, high-contrast readable content
      ========================================================================= */}
      <svg
        className="lbg-desktop-svg"
        viewBox="0 0 1160 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 12, 34, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Modular Digital Learning Architecture Engine - Desktop View"
      >
        <defs>
          {/* Main Architectural Blueprint Canvas Gradient */}
          <linearGradient id="edtechBlueprintBg" x1="0" y1="0" x2="1160" y2="640" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000918" />
            <stop offset="45%" stopColor="#001438" />
            <stop offset="100%" stopColor="#000c22" />
          </linearGradient>

          {/* Neutral Card Fill */}
          <linearGradient id="edtechNeutralCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.05)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          {/* Active Card Fill */}
          <linearGradient id="edtechActiveFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.16)" />
            <stop offset="100%" stopColor="rgba(62, 143, 42, 0.12)" />
          </linearGradient>

          {/* Inner Station Fill */}
          <linearGradient id="edtechInnerStation" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(2, 20, 52, 0.85)" />
            <stop offset="100%" stopColor="rgba(0, 12, 34, 0.95)" />
          </linearGradient>

          {/* Central Hub Core Gradient */}
          <radialGradient id="edtechHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#3E8F2A" stopOpacity="0.14" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="edtechHubBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#021c44" />
            <stop offset="100%" stopColor="#000d24" />
          </linearGradient>

          {/* Pill Badge Gradients */}
          <linearGradient id="edtechGreenPill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(62, 143, 42, 0.3)" />
            <stop offset="100%" stopColor="rgba(103, 200, 74, 0.18)" />
          </linearGradient>

          <linearGradient id="edtechCyanPill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.3)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0.18)" />
          </linearGradient>

          {/* Subdued Glow Filter */}
          <filter id="edtechSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Base Blueprint Background */}
        <rect width="1160" height="640" rx="24" fill="url(#edtechBlueprintBg)" />

        {/* Ambient Glows */}
        <circle cx="580" cy="320" r="240" fill="url(#edtechHubGlow)" />
        <circle cx="150" cy="120" r="150" fill="#3E8F2A" opacity="0.08" filter="blur(65px)" />
        <circle cx="1010" cy="120" r="150" fill="#00D2D4" opacity="0.08" filter="blur(65px)" />
        <circle cx="150" cy="520" r="150" fill="#67C84A" opacity="0.07" filter="blur(65px)" />
        <circle cx="1010" cy="520" r="150" fill="#38BDF8" opacity="0.08" filter="blur(65px)" />

        {/* Blueprint Grid Coordinates & Subtle Tick Marks */}
        <g opacity="0.08" stroke="#38BDF8" strokeWidth="0.8">
          <line x1="0" y1="320" x2="1160" y2="320" strokeDasharray="3 6" />
          <line x1="580" y1="0" x2="580" y2="640" strokeDasharray="3 6" />
          <circle cx="580" cy="320" r="160" fill="none" strokeDasharray="2 4" />
          <circle cx="580" cy="320" r="230" fill="none" strokeDasharray="2 4" />
        </g>

        {/* Animated Data Conduits Linking Quadrants to Central Hub (Zero Overlap Pathing) */}
        {/* Q1 to Center Hub */}
        <path
          d="M 450 130 C 475 130, 460 288, 480 288"
          stroke="#22C55E"
          strokeWidth="2"
          fill="none"
          opacity="0.85"
          className="edtech-conduit"
        />
        {/* Center Hub to Q2 */}
        <path
          d="M 680 288 C 700 288, 685 130, 710 130"
          stroke="#00D2D4"
          strokeWidth="2"
          fill="none"
          opacity="0.85"
          className="edtech-conduit"
        />
        {/* Center Hub to Q3 */}
        <path
          d="M 480 352 C 460 352, 475 510, 450 510"
          stroke="#67C84A"
          strokeWidth="2"
          fill="none"
          opacity="0.85"
          className="edtech-conduit"
        />
        {/* Center Hub to Q4 */}
        <path
          d="M 680 352 C 700 352, 685 510, 710 510"
          stroke="#38BDF8"
          strokeWidth="2"
          fill="none"
          opacity="0.85"
          className="edtech-conduit"
        />

        {/* =========================================================================
            QUADRANT 01 (TOP-LEFT): EXPERIENCE & DELIVERY LAYER
            x: 30 to 450 (width 420), y: 20 to 240 (height 220)
        ========================================================================= */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 0 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(0)}
          role="button"
          tabIndex={0}
          aria-label="Block 01: Digital Learning Portals"
        >
          <rect
            x="30"
            y="20"
            width="420"
            height="220"
            rx="18"
            fill={activeBlock === 0 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 0 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 0 ? 2 : 1}
            className="edtech-card-bg"
          />

          {/* Top Header */}
          <rect x="48" y="36" width="50" height="26" rx="13" fill="url(#edtechGreenPill)" stroke="#3E8F2A" strokeWidth="1" />
          <text x="73" y="54" fill="#67C84A" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">01</text>
          
          <text x="110" y="50" fill="#F8FAFC" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Digital Learning Portals
          </text>
          <text x="110" y="68" fill="#94A3B8" fontSize="11.5" fontWeight="500" fontFamily="sans-serif">
            Experience & delivery layer • Learner UX
          </text>

          {/* Inner Clean Visual Station */}
          <rect x="48" y="84" width="384" height="140" rx="12" fill="url(#edtechInnerStation)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Left: Interactive Media Viewport */}
          <rect x="64" y="100" width="105" height="68" rx="8" fill="#001833" stroke="#22C55E" strokeWidth="1.2" />
          <circle cx="116" cy="134" r="17" fill="rgba(34, 197, 94, 0.25)" />
          <polygon points="112,126 125,134 112,142" fill="#67C84A" />
          <text x="116" y="184" fill="#E2E8F0" fontSize="10" fontWeight="600" textAnchor="middle">Interactive Portal</text>

          {/* Center: Completion Donut Gauge */}
          <circle cx="215" cy="134" r="28" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="5" fill="none" />
          <circle
            cx="215"
            cy="134"
            r="28"
            stroke="#22C55E"
            strokeWidth="5"
            strokeDasharray="176"
            strokeDashoffset="18"
            strokeLinecap="round"
            fill="none"
          />
          <text x="215" y="139" fill="#F8FAFC" fontSize="13" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">96%</text>
          <text x="215" y="184" fill="#94A3B8" fontSize="10" textAnchor="middle">Mastery Rate</text>

          {/* Right: Two Clear, Readable Compliance Chips */}
          <rect x="268" y="104" width="150" height="30" rx="6" fill="rgba(62, 143, 42, 0.2)" stroke="#3E8F2A" strokeWidth="1" />
          <text x="343" y="123" fill="#67C84A" fontSize="9.5" fontWeight="700" textAnchor="middle">✓ WCAG, ADA, and 508 compliance</text>

          <rect x="268" y="146" width="150" height="30" rx="6" fill="rgba(0, 210, 212, 0.16)" stroke="#00D2D4" strokeWidth="1" />
          <text x="343" y="165" fill="#38BDF8" fontSize="10.5" fontWeight="700" textAnchor="middle">⚡ SCORM 1.2/2004 &amp; cmi5</text>
        </g>

        {/* =========================================================================
            QUADRANT 02 (TOP-RIGHT): ADAPTIVE ENGINE LAYER
            x: 710 to 1130 (width 420), y: 20 to 240 (height 220)
        ========================================================================= */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 1 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(1)}
          role="button"
          tabIndex={0}
          aria-label="Block 02: Personalized Learning Journeys"
        >
          <rect
            x="710"
            y="20"
            width="420"
            height="220"
            rx="18"
            fill={activeBlock === 1 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 1 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 1 ? 2 : 1}
            className="edtech-card-bg"
          />

          {/* Top Header */}
          <rect x="728" y="36" width="50" height="26" rx="13" fill="url(#edtechCyanPill)" stroke="#00D2D4" strokeWidth="1" />
          <text x="753" y="54" fill="#00D2D4" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">02</text>
          
          <text x="790" y="50" fill="#F8FAFC" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Personalized Learning Journeys
          </text>
          <text x="790" y="68" fill="#94A3B8" fontSize="11.5" fontWeight="500" fontFamily="sans-serif">
            Adaptive engine layer • AI Skill Pathways
          </text>

          {/* Inner Clean Branching Skill Tree */}
          <rect x="728" y="84" width="384" height="140" rx="12" fill="url(#edtechInnerStation)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Diagnostic Ingress Node */}
          <rect x="746" y="125" width="88" height="42" rx="8" fill="#001F3F" stroke="#00D2D4" strokeWidth="1.4" />
          <text x="790" y="143" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">Diagnostic</text>
          <text x="790" y="157" fill="#38BDF8" fontSize="9" textAnchor="middle">Benchmark</text>

          {/* Branch Lines */}
          <path d="M 834 136 C 865 136, 865 116, 888 116" stroke="#22C55E" strokeWidth="1.8" fill="none" />
          <path d="M 834 156 C 865 156, 865 176, 888 176" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="3 3" fill="none" />

          {/* Fast-Track Milestone */}
          <rect x="888" y="100" width="112" height="32" rx="6" fill="rgba(34, 197, 94, 0.2)" stroke="#22C55E" strokeWidth="1.2" />
          <text x="944" y="117" fill="#67C84A" fontSize="10.5" fontWeight="700" textAnchor="middle">Fast-Track (88%+)</text>
          <text x="944" y="128" fill="#A7F3D0" fontSize="8" textAnchor="middle">Advanced Track</text>

          {/* Remediation Track */}
          <rect x="888" y="160" width="112" height="32" rx="6" fill="rgba(245, 158, 11, 0.18)" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="944" y="177" fill="#FBBF24" fontSize="10.5" fontWeight="700" textAnchor="middle">Remediation Track</text>
          <text x="944" y="188" fill="#FDE68A" fontSize="8" textAnchor="middle">Targeted Modules</text>

          {/* Mastery Convergence Flag */}
          <path d="M 1000 116 C 1018 116, 1018 146, 1030 146" stroke="#22C55E" strokeWidth="1.8" fill="none" />
          <path d="M 1000 176 C 1018 176, 1018 146, 1030 146" stroke="#F59E0B" strokeWidth="1.8" fill="none" />

          <rect x="1030" y="125" width="68" height="42" rx="8" fill="#002D20" stroke="#67C84A" strokeWidth="1.6" />
          <text x="1064" y="143" fill="#67C84A" fontSize="13" textAnchor="middle">★</text>
          <text x="1064" y="158" fill="#E2E8F0" fontSize="9" fontWeight="700" textAnchor="middle">Mastery</text>
        </g>

        {/* =========================================================================
            CENTER HUB: HEXALEARN UNIFIED EDTECH ENGINE
            x: 480 to 680 (width 200), y: 262 to 378 (height 116)
            ZERO OVERLAP: 30px gap to Q1/Q3, 30px gap to Q2/Q4!
        ========================================================================= */}
        <g id="edtechCentralHub">
          {/* Subtle Outer Glow Halo */}
          <circle cx="580" cy="320" r="95" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" strokeDasharray="3 6" className="edtech-pulse-ring" />
          <circle cx="580" cy="320" r="82" stroke="rgba(103, 200, 74, 0.2)" strokeWidth="1" />

          {/* Center Hub Container */}
          <rect
            x="480"
            y="262"
            width="200"
            height="116"
            rx="18"
            fill="url(#edtechHubBody)"
            stroke="#00D2D4"
            strokeWidth="1.8"
            filter="url(#edtechSoftGlow)"
          />

          {/* Brand Header */}
          <rect x="498" y="275" width="164" height="20" rx="10" fill="rgba(0, 210, 212, 0.14)" stroke="#00D2D4" strokeWidth="0.8" />
          <text x="580" y="289" fill="#00D2D4" fontSize="9.5" fontWeight="800" textAnchor="middle" letterSpacing="0.08em" fontFamily="monospace">
            HEXALEARN CORE ENGINE
          </text>

          <text x="580" y="318" fill="#FFFFFF" fontSize="14.5" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            Unified EdTech Runtime
          </text>
          
          <text x="580" y="337" fill="#94A3B8" fontSize="10.5" textAnchor="middle" fontFamily="sans-serif">
            SCORM 1.2/2004 • xAPI • cmi5
          </text>

          {/* Live Status Beacon */}
          <circle cx="522" cy="360" r="4" fill="#22C55E" />
          <text x="534" y="363" fill="#22C55E" fontSize="9" fontWeight="700" fontFamily="monospace">
            STATUS: ACTIVE • 28ms P99
          </text>
        </g>

        {/* =========================================================================
            QUADRANT 03 (BOTTOM-LEFT): EVALUATION & VALIDATION LAYER
            x: 30 to 450 (width 420), y: 400 to 620 (height 220)
        ========================================================================= */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 2 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(2)}
          role="button"
          tabIndex={0}
          aria-label="Block 03: Assessments and Learner Engagement"
        >
          <rect
            x="30"
            y="400"
            width="420"
            height="220"
            rx="18"
            fill={activeBlock === 2 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 2 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 2 ? 2 : 1}
            className="edtech-card-bg"
          />

          {/* Top Header */}
          <rect x="48" y="416" width="50" height="26" rx="13" fill="url(#edtechGreenPill)" stroke="#3E8F2A" strokeWidth="1" />
          <text x="73" y="434" fill="#67C84A" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">03</text>
          
          <text x="110" y="430" fill="#F8FAFC" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Assessments &amp; Engagement
          </text>
          <text x="110" y="448" fill="#94A3B8" fontSize="11.5" fontWeight="500" fontFamily="sans-serif">
            Evaluation &amp; validation layer • Proctored Testing
          </text>

          {/* Inner Clean Assessment Station */}
          <rect x="48" y="464" width="384" height="140" rx="12" fill="url(#edtechInnerStation)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Left: Anti-cheat Question Engine */}
          <rect x="64" y="480" width="205" height="108" rx="8" fill="#001833" stroke="rgba(103, 200, 74, 0.25)" strokeWidth="1.2" />
          <text x="78" y="500" fill="#E2E8F0" fontSize="11.5" fontWeight="700">Adaptive Question Engine</text>
          <text x="78" y="516" fill="#94A3B8" fontSize="9.5">Anti-cheat randomized question banks</text>

          {/* High-contrast Progress Bar */}
          <rect x="78" y="530" width="176" height="8" rx="4" fill="rgba(255, 255, 255, 0.12)" />
          <rect x="78" y="530" width="144" height="8" rx="4" fill="#22C55E" />

          <rect x="78" y="552" width="176" height="22" rx="4" fill="rgba(0, 210, 212, 0.14)" stroke="#00D2D4" strokeWidth="0.8" />
          <text x="166" y="567" fill="#38BDF8" fontSize="9.5" textAnchor="middle" fontWeight="700">
            Real-Time Scoring &amp; Remediation
          </text>

          {/* Right: Verifiable Credential Seal */}
          <rect x="284" y="480" width="134" height="108" rx="8" fill="#00241A" stroke="#22C55E" strokeWidth="1.4" />
          <circle cx="351" cy="514" r="18" fill="rgba(34, 197, 94, 0.25)" stroke="#67C84A" strokeWidth="1.4" />
          <text x="351" y="520" fill="#67C84A" fontSize="16" textAnchor="middle" fontWeight="800">★</text>
          
          <text x="351" y="548" fill="#FFFFFF" fontSize="10.5" fontWeight="700" textAnchor="middle">
            Verified Credential
          </text>
          <rect x="296" y="558" width="110" height="18" rx="4" fill="rgba(34, 197, 94, 0.3)" />
          <text x="351" y="571" fill="#E2E8F0" fontSize="8" fontWeight="700" textAnchor="middle">
            TAMPER-PROOF AUDIT
          </text>
        </g>

        {/* =========================================================================
            QUADRANT 04 (BOTTOM-RIGHT): TELEMETRY & ENTERPRISE ECOSYSTEM
            x: 710 to 1130 (width 420), y: 400 to 620 (height 220)
        ========================================================================= */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 3 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(3)}
          role="button"
          tabIndex={0}
          aria-label="Block 04: Learning Analytics and Integrations"
        >
          <rect
            x="710"
            y="400"
            width="420"
            height="220"
            rx="18"
            fill={activeBlock === 3 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 3 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 3 ? 2 : 1}
            className="edtech-card-bg"
          />

          {/* Top Header */}
          <rect x="728" y="416" width="50" height="26" rx="13" fill="url(#edtechCyanPill)" stroke="#00D2D4" strokeWidth="1" />
          <text x="753" y="434" fill="#00D2D4" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">04</text>
          
          <text x="790" y="430" fill="#F8FAFC" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            Learning Analytics &amp; Integrations
          </text>
          <text x="790" y="448" fill="#94A3B8" fontSize="11.5" fontWeight="500" fontFamily="sans-serif">
            Telemetry &amp; enterprise ecosystem • LRS &amp; Sync
          </text>

          {/* Inner Clean Telemetry Station */}
          <rect x="728" y="464" width="384" height="140" rx="12" fill="url(#edtechInnerStation)" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Left: Live xAPI Statement Dispatch Feed */}
          <rect x="744" y="480" width="186" height="108" rx="8" fill="#001633" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
          <text x="756" y="500" fill="#38BDF8" fontSize="10.5" fontWeight="700">Live xAPI Ingest Pipeline</text>

          <rect x="756" y="512" width="162" height="26" rx="5" fill="rgba(34, 197, 94, 0.16)" stroke="rgba(34, 197, 94, 0.35)" strokeWidth="1" />
          <circle cx="768" cy="525" r="3.5" fill="#22C55E" />
          <text x="778" y="529" fill="#A7F3D0" fontSize="9.5" fontFamily="monospace">learner.completed</text>

          <rect x="756" y="546" width="162" height="26" rx="5" fill="rgba(0, 210, 212, 0.16)" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
          <circle cx="768" cy="559" r="3.5" fill="#00D2D4" />
          <text x="778" y="563" fill="#BAE6FD" fontSize="9.5" fontFamily="monospace">lrs.synced</text>

          {/* Connector to Enterprise HR Systems */}
          <path d="M 932 534 L 946 534" stroke="#22C55E" strokeWidth="1.8" strokeDasharray="3 3" />
          <polygon points="946,530 952,534 946,538" fill="#22C55E" />

          {/* Right: Enterprise HR Systems Connector */}
          <rect x="952" y="480" width="144" height="108" rx="8" fill="#00213E" stroke="#38BDF8" strokeWidth="1.4" />
          
          <rect x="962" y="492" width="124" height="24" rx="4" fill="rgba(56, 189, 248, 0.2)" />
          <text x="1024" y="508" fill="#38BDF8" fontSize="10" fontWeight="700" textAnchor="middle">
            Enterprise HR Systems
          </text>

          <text x="1024" y="534" fill="#FFFFFF" fontSize="9.5" fontWeight="700" textAnchor="middle">
            Automated HR systems sync
          </text>

          <rect x="962" y="548" width="124" height="24" rx="4" fill="rgba(34, 197, 94, 0.22)" stroke="#22C55E" strokeWidth="0.9" />
          <text x="1024" y="563" fill="#67C84A" fontSize="9.5" fontWeight="700" textAnchor="middle">
            ⚡ 100% Zero Data Loss
          </text>
        </g>
      </svg>

      {/* =========================================================================
          MOBILE & TABLET RESPONSIVE BLUEPRINT VIEW (viewBox="0 0 540 980")
          - Dedicated vertical architecture pipeline
          - Full-width large readable cards (13px - 17px fonts)
          - No zooming needed on mobile screens!
      ========================================================================= */}
      <svg
        className="lbg-mobile-svg"
        viewBox="0 0 540 980"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 16px 40px rgba(0, 12, 34, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Modular Digital Learning Architecture Engine - Mobile View"
      >
        <rect width="540" height="980" rx="20" fill="url(#edtechBlueprintBg)" />

        {/* 1. Top Engine Header Core */}
        <g id="edtechMobileCore">
          <rect x="25" y="20" width="490" height="105" rx="16" fill="url(#edtechHubBody)" stroke="#00D2D4" strokeWidth="1.6" />
          <rect x="45" y="32" width="170" height="22" rx="11" fill="rgba(0, 210, 212, 0.15)" stroke="#00D2D4" strokeWidth="0.8" />
          <text x="130" y="47" fill="#00D2D4" fontSize="10" fontWeight="800" textAnchor="middle" letterSpacing="0.08em" fontFamily="monospace">
            HEXALEARN CORE ENGINE
          </text>
          <text x="45" y="80" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="sans-serif">
            Unified EdTech Runtime
          </text>
          <text x="45" y="100" fill="#94A3B8" fontSize="12" fontFamily="sans-serif">
            SCORM 1.2/2004 • xAPI • cmi5 • 28ms P99 Latency
          </text>
        </g>

        {/* Vertical Pipeline Conduit */}
        <line x1="270" y1="125" x2="270" y2="150" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="4 4" className="edtech-conduit" />

        {/* 2. Block 01 Card */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 0 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(0)}
          role="button"
          tabIndex={0}
        >
          <rect
            x="25"
            y="150"
            width="490"
            height="185"
            rx="16"
            fill={activeBlock === 0 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 0 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 0 ? 2 : 1}
            className="edtech-card-bg"
          />
          <rect x="42" y="166" width="46" height="24" rx="12" fill="url(#edtechGreenPill)" stroke="#3E8F2A" strokeWidth="1" />
          <text x="65" y="182" fill="#67C84A" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">01</text>
          <text x="100" y="180" fill="#FFFFFF" fontSize="16" fontWeight="800">Digital Learning Portals</text>
          <text x="100" y="198" fill="#94A3B8" fontSize="12">Experience &amp; delivery layer • Learner UX</text>

          {/* Subcard */}
          <rect x="42" y="214" width="456" height="105" rx="10" fill="url(#edtechInnerStation)" stroke="rgba(255,255,255,0.08)" />
          <circle cx="85" cy="266" r="24" stroke="#22C55E" strokeWidth="4.5" fill="none" />
          <text x="85" y="271" fill="#FFFFFF" fontSize="13" fontWeight="800" textAnchor="middle">96%</text>
          <text x="125" y="258" fill="#67C84A" fontSize="12.5" fontWeight="700">✓ WCAG, ADA, and 508 compliance</text>
          <text x="125" y="280" fill="#38BDF8" fontSize="12.5" fontWeight="700">⚡ SCORM 1.2/2004 &amp; cmi5 certified</text>
        </g>

        {/* Vertical Pipeline Conduit */}
        <line x1="270" y1="335" x2="270" y2="360" stroke="#00D2D4" strokeWidth="2.5" strokeDasharray="4 4" className="edtech-conduit" />

        {/* 3. Block 02 Card */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 1 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(1)}
          role="button"
          tabIndex={0}
        >
          <rect
            x="25"
            y="360"
            width="490"
            height="185"
            rx="16"
            fill={activeBlock === 1 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 1 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 1 ? 2 : 1}
            className="edtech-card-bg"
          />
          <rect x="42" y="376" width="46" height="24" rx="12" fill="url(#edtechCyanPill)" stroke="#00D2D4" strokeWidth="1" />
          <text x="65" y="392" fill="#00D2D4" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">02</text>
          <text x="100" y="390" fill="#FFFFFF" fontSize="16" fontWeight="800">Personalized Learning Journeys</text>
          <text x="100" y="408" fill="#94A3B8" fontSize="12">Adaptive engine layer • AI Skill Pathways</text>

          {/* Subcard */}
          <rect x="42" y="424" width="456" height="105" rx="10" fill="url(#edtechInnerStation)" stroke="rgba(255,255,255,0.08)" />
          <rect x="58" y="445" width="115" height="34" rx="6" fill="#001F3F" stroke="#00D2D4" strokeWidth="1" />
          <text x="115" y="466" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">Diagnostic Ingress</text>
          
          <rect x="200" y="445" width="135" height="34" rx="6" fill="rgba(34, 197, 94, 0.2)" stroke="#22C55E" strokeWidth="1" />
          <text x="267" y="466" fill="#67C84A" fontSize="11" fontWeight="700" textAnchor="middle">Fast-Track (88%+)</text>

          <rect x="360" y="445" width="120" height="34" rx="6" fill="#002D20" stroke="#67C84A" strokeWidth="1.2" />
          <text x="420" y="466" fill="#E2E8F0" fontSize="11" fontWeight="700" textAnchor="middle">★ Skill Mastery</text>
          <text x="58" y="508" fill="#94A3B8" fontSize="11">Automated prerequisite branching &amp; recertifications</text>
        </g>

        {/* Vertical Pipeline Conduit */}
        <line x1="270" y1="545" x2="270" y2="570" stroke="#67C84A" strokeWidth="2.5" strokeDasharray="4 4" className="edtech-conduit" />

        {/* 4. Block 03 Card */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 2 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(2)}
          role="button"
          tabIndex={0}
        >
          <rect
            x="25"
            y="570"
            width="490"
            height="185"
            rx="16"
            fill={activeBlock === 2 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 2 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 2 ? 2 : 1}
            className="edtech-card-bg"
          />
          <rect x="42" y="586" width="46" height="24" rx="12" fill="url(#edtechGreenPill)" stroke="#3E8F2A" strokeWidth="1" />
          <text x="65" y="602" fill="#67C84A" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">03</text>
          <text x="100" y="600" fill="#FFFFFF" fontSize="16" fontWeight="800">Assessments &amp; Engagement</text>
          <text x="100" y="618" fill="#94A3B8" fontSize="12">Evaluation &amp; validation layer • Proctored Testing</text>

          {/* Subcard */}
          <rect x="42" y="634" width="456" height="105" rx="10" fill="url(#edtechInnerStation)" stroke="rgba(255,255,255,0.08)" />
          <text x="58" y="662" fill="#E2E8F0" fontSize="13" fontWeight="700">Adaptive Question Engine</text>
          <text x="58" y="682" fill="#94A3B8" fontSize="11.5">Anti-cheat randomization with instant rubric scoring</text>
          <rect x="58" y="696" width="220" height="24" rx="5" fill="rgba(34, 197, 94, 0.2)" stroke="#22C55E" strokeWidth="0.8" />
          <text x="168" y="712" fill="#67C84A" fontSize="11" fontWeight="700" textAnchor="middle">★ Verified Credential Seal</text>
        </g>

        {/* Vertical Pipeline Conduit */}
        <line x1="270" y1="755" x2="270" y2="780" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 4" className="edtech-conduit" />

        {/* 5. Block 04 Card */}
        <g
          className={`edtech-quadrant-card ${activeBlock === 3 ? 'active' : ''}`}
          onClick={() => onSelectBlock && onSelectBlock(3)}
          role="button"
          tabIndex={0}
        >
          <rect
            x="25"
            y="780"
            width="490"
            height="185"
            rx="16"
            fill={activeBlock === 3 ? 'url(#edtechActiveFill)' : 'url(#edtechNeutralCard)'}
            stroke={activeBlock === 3 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeBlock === 3 ? 2 : 1}
            className="edtech-card-bg"
          />
          <rect x="42" y="796" width="46" height="24" rx="12" fill="url(#edtechCyanPill)" stroke="#00D2D4" strokeWidth="1" />
          <text x="65" y="812" fill="#00D2D4" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="monospace">04</text>
          <text x="100" y="810" fill="#FFFFFF" fontSize="16" fontWeight="800">Learning Analytics &amp; Integrations</text>
          <text x="100" y="828" fill="#94A3B8" fontSize="12">Telemetry &amp; enterprise ecosystem • LRS &amp; Sync</text>

          {/* Subcard */}
          <rect x="42" y="844" width="456" height="105" rx="10" fill="url(#edtechInnerStation)" stroke="rgba(255,255,255,0.08)" />
          <rect x="58" y="862" width="170" height="28" rx="5" fill="rgba(34, 197, 94, 0.18)" stroke="rgba(34,197,94,0.4)" />
          <text x="143" y="880" fill="#A7F3D0" fontSize="11" fontFamily="monospace" textAnchor="middle">● learner.completed</text>
          
          <rect x="58" y="898" width="170" height="28" rx="5" fill="rgba(0, 210, 212, 0.18)" stroke="rgba(0,210,212,0.4)" />
          <text x="143" y="916" fill="#BAE6FD" fontSize="11" fontFamily="monospace" textAnchor="middle">● lrs.synced</text>

          <rect x="250" y="862" width="230" height="64" rx="8" fill="#00213E" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="365" y="886" fill="#FFFFFF" fontSize="12" fontWeight="700" textAnchor="middle">Automated HR systems sync</text>
          <text x="365" y="906" fill="#67C84A" fontSize="11" fontWeight="700" textAnchor="middle">⚡ 100% Zero Data Loss</text>
        </g>
      </svg>
    </div>
  );
};
