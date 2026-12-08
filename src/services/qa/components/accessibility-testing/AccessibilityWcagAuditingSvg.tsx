import React from 'react';

interface AccessibilityWcagAuditingSvgProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * AccessibilityWcagAuditingSvg
 * High-impact animated circular vector diagram for Accessibility & WCAG Auditing Steps.
 * Accurately models the 9-stage circular audit lifecycle around a central accessible monitor:
 * 1. INITIAL STATEMENT
 * 2. PRELIMINARY AUDIT
 * 3. AUTOMATED TESTING
 * 4. MANUAL TEST 1
 * 5. CLIENT REMEDIATION
 * 6. MANUAL TEST 2
 * 7. FINAL STATEMENT
 * 8. STATEMENT OF WORK
 * 9. STATEMENT OF CONFORMANCE
 *
 * Enhanced Features:
 * - Desktop monitor enlarged to 350W x 220H with zero overlapping elements.
 * - Pill for "WCAG, ADA, and 508 compliance" expanded to 220px with generous margins.
 * - Orbit radius expanded to R=230 with enlarged nodes (R=26) and prominent typography.
 * - Hover effect: Completely jerk-free glowing filter and stroke enhancements.
 * - Removed top-left title banner as requested.
 *
 * Adheres strictly to HexaLearn Brand Colors and the mandatory accessibility standard:
 * "WCAG, ADA, and 508 compliance".
 */
export const AccessibilityWcagAuditingSvg: React.FC<AccessibilityWcagAuditingSvgProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`accessibility-wcag-auditing-svg-wrap ${className}`}
      style={{
        width: '100%',
        maxWidth: '1060px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        overflow: 'visible',
        ...style
      }}
      aria-label="HexaLearn 9-stage WCAG, ADA, and 508 compliance audit lifecycle diagram showing circular workflow around central accessible desktop monitor"
      role="img"
    >
      <svg
        viewBox="0 0 1040 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none'
        }}
        shapeRendering="geometricPrecision"
        textRendering="geometricPrecision"
      >
        <defs>
          <style>{`
            @keyframes auditOrbitDash {
              from { stroke-dashoffset: 320; }
              to { stroke-dashoffset: 0; }
            }
            @keyframes auditScanBeam {
              0%, 100% { transform: translateY(0px); opacity: 0.2; }
              50% { transform: translateY(160px); opacity: 0.9; }
            }
            @keyframes auditArrowPulse {
              0%, 100% { opacity: 0.8; transform: translate(0, 0); }
              50% { opacity: 1; transform: translate(3px, -2px); filter: drop-shadow(0 0 10px #67C84A); }
            }
            @keyframes auditWaveBar {
              0%, 100% { transform: scaleY(0.7); }
              50% { transform: scaleY(1.3); }
            }

            .audit-dash-stream {
              stroke-dasharray: 14 12;
              animation: auditOrbitDash 10s linear infinite;
            }
            .audit-scan-line {
              animation: auditScanBeam 3.4s ease-in-out infinite;
            }
            .audit-arrow-nudge {
              animation: auditArrowPulse 2.4s ease-in-out infinite;
            }

            /* Jerk-free interactive hover: NO scaling or geometric transform on group */
            .audit-node-pulse {
              cursor: default;
              transition: filter 0.25s ease-out;
            }
            .audit-node-pulse:hover {
              filter: drop-shadow(0 0 16px rgba(103, 200, 74, 0.95)) brightness(1.2);
            }
            .audit-node-pulse .audit-node-glow-ring {
              transition: stroke 0.25s ease, stroke-width 0.25s ease, opacity 0.25s ease;
            }
            .audit-node-pulse:hover .audit-node-glow-ring {
              stroke: #67C84A;
              stroke-width: 3px;
              opacity: 1;
            }
            .audit-node-pulse .audit-node-text-title {
              transition: fill 0.25s ease;
            }
            .audit-node-pulse:hover .audit-node-text-title {
              fill: #67C84A;
            }
          `}</style>

          {/* Gradients */}
          <linearGradient id="auditStreamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="35%" stopColor="#00d2d4" />
            <stop offset="70%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="auditNodeBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0a1526" />
          </linearGradient>

          <linearGradient id="auditNodeActiveBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="100%" stopColor="#022c22" />
          </linearGradient>

          <linearGradient id="auditMonitorBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#111c30" />
            <stop offset="100%" stopColor="#060c18" />
          </linearGradient>

          <linearGradient id="auditScreenBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#051024" />
            <stop offset="50%" stopColor="#020917" />
            <stop offset="100%" stopColor="#01050f" />
          </linearGradient>

          <linearGradient id="auditCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#004e9e" />
            <stop offset="100%" stopColor="#00336e" />
          </linearGradient>

          <linearGradient id="auditStandGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>

          <linearGradient id="auditArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="50%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <radialGradient id="auditCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#67C84A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="auditScanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0" />
            <stop offset="25%" stopColor="#00d2d4" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#67C84A" stopOpacity="1" />
            <stop offset="75%" stopColor="#00d2d4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient Center Glow */}
        <circle cx="520" cy="305" r="310" fill="url(#auditCenterGlow)" />

        {/* ========================================================================= */}
        {/* 01. CIRCULAR ORBIT TRACK & ANIMATED STREAMS (Expanded R = 230)            */}
        {/* ========================================================================= */}
        <g id="audit-orbit-rails">
          {/* Main Background Rail Ring */}
          <circle
            cx="520"
            cy="305"
            r="230"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="9"
            fill="none"
          />

          {/* Inner Accent Ring */}
          <circle
            cx="520"
            cy="305"
            r="230"
            stroke="rgba(0, 210, 212, 0.25)"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Outer Guide Perimeter Line */}
          <circle
            cx="520"
            cy="305"
            r="260"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeWidth="1"
            strokeDasharray="6 6"
            fill="none"
          />

          {/* Animated Clockwise Glowing Dash Stream */}
          <circle
            cx="520"
            cy="305"
            r="230"
            stroke="url(#auditStreamGrad)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            className="audit-dash-stream"
          />
        </g>

        {/* ========================================================================= */}
        {/* 02. DIRECTIONAL CURVED ARROW (Between Node 9 & Node 1)                   */}
        {/* ========================================================================= */}
        <g id="audit-directional-arrow" className="audit-arrow-nudge">
          <path
            d="M 405 106 A 230 230 0 0 1 475 79"
            stroke="url(#auditArrowGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            opacity="0.9"
          />
          {/* Arrowhead pointing clockwise towards Stage 1 */}
          <path
            d="M 470 69 L 488 77 L 473 89 Z"
            fill="#67C84A"
            stroke="#67C84A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 03. CENTER DESKTOP MONITOR: 350W x 220H (SPACIOUS & FULLY READABLE)      */}
        {/* ========================================================================= */}
        <g id="audit-center-monitor">
          {/* Monitor Metallic Stand Neck */}
          <rect x="508" y="410" width="24" height="30" fill="url(#auditStandGrad)" rx="4" />
          <line x1="508" y1="410" x2="532" y2="410" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" />

          {/* Monitor Pedestal Base */}
          <ellipse cx="520" cy="442" rx="54" ry="9" fill="#0f1b2d" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.6" />
          <ellipse cx="520" cy="441" rx="44" ry="6" fill="#1e293b" />

          {/* Monitor Outer Chassis Frame: 350px Width x 220px Height */}
          <rect
            x="345"
            y="190"
            width="350"
            height="220"
            rx="14"
            fill="url(#auditMonitorBody)"
            stroke="rgba(0, 210, 212, 0.55)"
            strokeWidth="2.2"
            filter="drop-shadow(0 18px 36px rgba(0, 0, 0, 0.7))"
          />

          {/* Subtle Outer Bezel Highlight */}
          <rect
            x="347"
            y="192"
            width="346"
            height="216"
            rx="12"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
            fill="none"
          />

          {/* Monitor Display Screen Glass (334W x 204H) */}
          <rect
            x="353"
            y="198"
            width="334"
            height="204"
            rx="10"
            fill="url(#auditScreenBg)"
          />

          {/* Top Browser Bar (Height 22px) */}
          <rect x="353" y="198" width="334" height="22" rx="10" fill="#0b162c" />
          {/* 3 Mac Window Dots */}
          <circle cx="367" cy="209" r="3.5" fill="#ef4444" />
          <circle cx="378" cy="209" r="3.5" fill="#f59e0b" />
          <circle cx="389" cy="209" r="3.5" fill="#10b981" />
          {/* URL Bar Capsule */}
          <rect x="404" y="202" width="270" height="14" rx="4" fill="#030814" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="0.8" />
          {/* Secure Lock Icon */}
          <circle cx="413" cy="209" r="2" fill="#67C84A" />
          <text x="421" y="213" fill="#94a3b8" fontSize="8.2" fontFamily="monospace" fontWeight="600">
            https://hexalearn.com/wcag-audit-suite
          </text>

          {/* Top Amber / Orange Navbar Accent (Matches Reference Image) */}
          <rect x="361" y="226" width="318" height="22" rx="4" fill="#f59e0b" />
          <rect x="367" y="230" width="70" height="14" rx="3" fill="#ffffff" opacity="0.95" />
          <text x="373" y="240" fill="#78350f" fontSize="8" fontWeight="900" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            HEXALEARN
          </text>
          <rect x="545" y="230" width="128" height="14" rx="3" fill="#ffffff" opacity="0.95" />
          <text x="552" y="240" fill="#78350f" fontSize="7.8" fontWeight="800" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            AUDIT &bull; VERIFY &bull; WCAG
          </text>

          {/* Screen Content Layout: Height 140px (Y: 254 to 394) */}

          {/* ------------------------------------------------------------- */}
          {/* Screen Content - Left: Responsive Mobile Mockup (Width 62)    */}
          {/* ------------------------------------------------------------- */}
          <rect x="361" y="254" width="62" height="140" rx="9" fill="#030a16" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.4" />
          {/* Phone Speaker Notch */}
          <rect x="382" y="258" width="20" height="3" rx="1.5" fill="#64748b" />
          {/* Phone Inner Display */}
          <rect x="366" y="265" width="52" height="118" rx="5" fill="#0a1a33" />

          {/* Mobile App Header */}
          <rect x="366" y="265" width="52" height="14" rx="5" fill="#004593" />
          <text x="392" y="275" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="800" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            MOBILE APP
          </text>

          {/* Phone Center Accessibility Symbol */}
          <circle cx="392" cy="295" r="3.5" fill="#67C84A" />
          <path d="M 392 299 L 392 308 L 398 308 L 400 315" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="390" cy="309" r="6" stroke="#67C84A" strokeWidth="1.6" fill="none" strokeDasharray="16 4" />

          {/* Mobile Screen Compliance Chip */}
          <rect x="370" y="325" width="44" height="14" rx="3" fill="rgba(103, 200, 74, 0.28)" stroke="#67C84A" strokeWidth="1" />
          <text x="392" y="335" textAnchor="middle" fill="#a7f3d0" fontSize="7" fontWeight="900" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            WCAG PASS
          </text>

          {/* VoiceOver Audio Waveform Simulation */}
          <rect x="378" y="350" width="3" height="12" rx="1.5" fill="#38bdf8" />
          <rect x="384" y="346" width="3" height="18" rx="1.5" fill="#67C84A" />
          <rect x="391" y="343" width="3" height="22" rx="1.5" fill="#00d2d4" />
          <rect x="398" y="347" width="3" height="16" rx="1.5" fill="#67C84A" />
          <rect x="404" y="351" width="3" height="10" rx="1.5" fill="#38bdf8" />

          {/* Home indicator bar */}
          <rect x="382" y="388" width="20" height="2.5" rx="1.2" fill="#64748b" />

          {/* ------------------------------------------------------------- */}
          {/* Screen Content - Right: Accessible Verification Suite Card     */}
          {/* ------------------------------------------------------------- */}
          <rect
            x="431"
            y="254"
            width="248"
            height="140"
            rx="8"
            fill="url(#auditCardGrad)"
            stroke="rgba(0, 210, 212, 0.55)"
            strokeWidth="1.4"
          />

          {/* Prominent "ACCESSIBLE" Title Banner */}
          <text
            x="445"
            y="280"
            fill="#ffffff"
            fontSize="18"
            fontWeight="900"
            letterSpacing="0.06em"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
          >
            ACCESSIBLE
          </text>

          <text
            x="445"
            y="294"
            fill="#38bdf8"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.04em"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
          >
            ENTERPRISE DIGITAL AUDIT PLATFORM
          </text>

          {/* Mandatory Standard Compliance Pill: Expansive 220px Width (Zero Overlap!) */}
          <rect
            x="445"
            y="302"
            width="220"
            height="25"
            rx="5"
            fill="rgba(103, 200, 74, 0.22)"
            stroke="#67C84A"
            strokeWidth="1.4"
          />
          {/* Green Checkmark Circle */}
          <circle cx="458" cy="314.5" r="6" fill="#67C84A" />
          <path d="M 455 314.5 L 457.5 317 L 461.5 312" stroke="#001a38" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="469"
            y="318.5"
            fill="#ffffff"
            fontSize="9.5"
            fontWeight="800"
            letterSpacing="0.02em"
            fontFamily="var(--font-sans, 'Inter', sans-serif)"
          >
            WCAG, ADA, and 508 compliance
          </text>

          {/* Telemetry Chips Row (Spacious & Highly Readable) */}
          <rect x="445" y="333" width="106" height="26" rx="4" fill="#021c40" stroke="rgba(56, 189, 248, 0.45)" strokeWidth="1" />
          <text x="451" y="343" fill="#94a3b8" fontSize="7.2" fontWeight="700">CONTRAST RATIO</text>
          <text x="451" y="353" fill="#38bdf8" fontSize="10" fontWeight="900">AAA 8.4:1</text>

          <rect x="559" y="333" width="106" height="26" rx="4" fill="#021c40" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" />
          <text x="565" y="343" fill="#94a3b8" fontSize="7.2" fontWeight="700">ARIA SEMANTICS</text>
          <text x="565" y="353" fill="#67C84A" fontSize="10" fontWeight="900">100% VALIDATED</text>

          {/* Live Scanner Metric Status Bar */}
          <rect x="445" y="365" width="220" height="20" rx="4" fill="#031630" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
          <circle cx="456" cy="375" r="3.5" fill="#67C84A" />
          <text x="465" y="378.5" fill="#a7f3d0" fontSize="8.5" fontWeight="800">
            0 CRITICAL BARRIERS &bull; VPAT / ACR READY
          </text>

          {/* Live Scanner Laser Line (Simulating ongoing verification) */}
          <g className="audit-scan-line">
            <line x1="353" y1="226" x2="687" y2="226" stroke="url(#auditScanGrad)" strokeWidth="3" />
          </g>

          {/* Camera Dot & Brand Indicator */}
          <circle cx="520" cy="194" r="2" fill="#38bdf8" />
        </g>

        {/* ========================================================================= */}
        {/* 04. THE 9 STAGES & NODES (Clockwise, Expanded R = 230, Node R = 26)       */}
        {/* ========================================================================= */}

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 1: INITIAL STATEMENT (12:00, Top Center)                            */}
        {/* Node: (520, 75) | Text: (520, 28/44)                                     */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-1">
          <circle cx="520" cy="75" r="26" fill="url(#auditNodeBg)" stroke="#38bdf8" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="520" cy="75" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Document / Statement Icon */}
          <path d="M 512 64 L 523 64 L 528 69 L 528 86 L 512 86 Z" fill="#0b172a" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 523 64 L 523 69 L 528 69" stroke="#ffffff" strokeWidth="1.4" fill="none" />
          <line x1="515" y1="73" x2="525" y2="73" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="515" y1="78" x2="525" y2="78" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="515" y1="83" x2="521" y2="83" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />

          {/* Text Labels */}
          <text x="520" y="28" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="middle" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            INITIAL
          </text>
          <text x="520" y="44" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="middle" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            STATEMENT
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 2: PRELIMINARY AUDIT (~1:20, Top Right)                             */}
        {/* Node: (667.8, 128.8) | Text: (706, 120/136)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-2">
          <circle cx="667.8" cy="128.8" r="26" fill="url(#auditNodeBg)" stroke="#00d2d4" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="667.8" cy="128.8" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Search / Magnifying Glass Icon */}
          <circle cx="665" cy="126" r="7" fill="none" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="670.5" y1="131.5" x2="676.5" y2="137.5" stroke="#00d2d4" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="665" cy="126" r="3" fill="#00d2d4" fillOpacity="0.6" />

          {/* Text Labels */}
          <text x="706" y="120" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="start" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            PRELIMINARY
          </text>
          <text x="706" y="136" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="start" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            AUDIT
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 3: AUTOMATED TESTING (~2:40, Right)                                 */}
        {/* Node: (746.5, 265.1) | Text: (786, 261/277)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-3">
          <circle cx="746.5" cy="265.1" r="26" fill="url(#auditNodeBg)" stroke="#67C84A" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="746.5" cy="265.1" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Laboratory Flask / Beaker Testing Icon */}
          <path d="M 743 254 L 750 254 M 745 254 L 745 260 L 738 274 C 737 276.5, 738 278.5, 740.5 278.5 L 752.5 278.5 C 755 278.5, 756 276.5, 755 274 L 748 260 L 748 254" fill="#064e3b" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="743" cy="272" r="1.6" fill="#67C84A" />
          <circle cx="750" cy="270" r="1.4" fill="#67C84A" />
          <circle cx="746.5" cy="274" r="2" fill="#67C84A" />

          {/* Text Labels */}
          <text x="786" y="261" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="start" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            AUTOMATED
          </text>
          <text x="786" y="277" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="start" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            TESTING
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 4: MANUAL TEST 1 (~4:00, Bottom Right)                              */}
        {/* Node: (719.2, 420.0) | Text: (758, 416/432)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-4">
          <circle cx="719.2" cy="420.0" r="26" fill="url(#auditNodeBg)" stroke="#38bdf8" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="719.2" cy="420.0" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Wrench / Tool 1 Icon */}
          <path d="M 728 411 C 724.5 408.5, 720 410, 718 412 L 711 419 C 709 421, 709 424.5, 711 427 L 713 429 C 715.5 431, 719 431, 721 429 L 728 422 C 730 420, 731.5 415.5, 729 412 Z" fill="#0b172a" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="725" cy="415.5" r="2.2" fill="#38bdf8" />
          <line x1="713.5" y1="426.5" x2="709" y2="431" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />

          {/* Text Labels */}
          <text x="758" y="416" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="start" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            MANUAL
          </text>
          <text x="758" y="432" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="start" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            TEST 1
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 5: CLIENT REMEDIATION (~5:20, Bottom Right)                         */}
        {/* Node: (598.7, 521.1) | Text: (604, 565/581)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-5">
          <circle cx="598.7" cy="521.1" r="26" fill="url(#auditNodeBg)" stroke="#10b981" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="598.7" cy="521.1" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* User / Team Collaboration Icon */}
          <circle cx="598.7" cy="521.1" r="9" fill="none" stroke="#ffffff" strokeWidth="1.8" />
          <circle cx="598.7" cy="521.1" r="4" fill="none" stroke="#10b981" strokeWidth="1.6" />
          <line x1="598.7" y1="512.1" x2="598.7" y2="517.1" stroke="#ffffff" strokeWidth="1.6" />
          <line x1="598.7" y1="525.1" x2="598.7" y2="530.1" stroke="#ffffff" strokeWidth="1.6" />
          <line x1="589.7" y1="521.1" x2="594.7" y2="521.1" stroke="#ffffff" strokeWidth="1.6" />
          <line x1="602.7" y1="521.1" x2="607.7" y2="521.1" stroke="#ffffff" strokeWidth="1.6" />

          {/* Text Labels */}
          <text x="604" y="565" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="middle" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            CLIENT
          </text>
          <text x="604" y="581" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="middle" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            REMEDIATION
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 6: MANUAL TEST 2 (~6:40, Bottom Left)                               */}
        {/* Node: (441.3, 521.1) | Text: (436, 565/581)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-6">
          <circle cx="441.3" cy="521.1" r="26" fill="url(#auditNodeBg)" stroke="#00d2d4" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="441.3" cy="521.1" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Secondary Wrench / Tool 2 Icon */}
          <path d="M 450 512 C 446.5 509.5, 442 511, 440 513 L 433 520 C 431 522, 431 525.5, 433 528 L 435 530 C 437.5 532, 441 532, 443 530 L 450 523 C 452 521, 453.5 516.5, 451 513 Z" fill="#0b172a" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="447" cy="516.5" r="2.2" fill="#00d2d4" />
          <line x1="435.5" y1="527.5" x2="431" y2="532" stroke="#00d2d4" strokeWidth="2.4" strokeLinecap="round" />

          {/* Text Labels */}
          <text x="436" y="565" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="middle" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            MANUAL
          </text>
          <text x="436" y="581" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="middle" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            TEST 2
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 7: FINAL STATEMENT (~8:00, Bottom Left)                             */}
        {/* Node: (320.8, 420.0) | Text: (282, 416/432)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-7">
          <circle cx="320.8" cy="420.0" r="26" fill="url(#auditNodeBg)" stroke="#38bdf8" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="320.8" cy="420.0" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Speech / Chat Verification Bubble with 3 Dots */}
          <path d="M 311 412 C 311 408, 315 405, 320.8 405 C 326.6 405, 331 408, 331 412 C 331 416.5, 326.6 420, 322 420 L 317 425 L 317 419.5 C 313.5 418.5, 311 415.5, 311 412 Z" fill="#0b172a" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="317" cy="412" r="1.5" fill="#38bdf8" />
          <circle cx="321" cy="412" r="1.5" fill="#38bdf8" />
          <circle cx="325" cy="412" r="1.5" fill="#38bdf8" />

          {/* Text Labels */}
          <text x="282" y="416" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="end" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            FINAL
          </text>
          <text x="282" y="432" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="end" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            STATEMENT
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 8: STATEMENT OF WORK (~9:20, Left)                                  */}
        {/* Node: (293.5, 265.1) | Text: (254, 261/277)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-8">
          <circle cx="293.5" cy="265.1" r="26" fill="url(#auditNodeBg)" stroke="#67C84A" strokeWidth="2.2" className="audit-node-glow-ring" />
          <circle cx="293.5" cy="265.1" r="21" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" fill="none" />
          {/* Clipboard Checklist Icon */}
          <rect x="285.5" y="255" width="16" height="20" rx="2.5" fill="#064e3b" stroke="#ffffff" strokeWidth="1.6" />
          <rect x="290.5" y="253" width="6" height="3.5" rx="1" fill="#ffffff" />
          <line x1="289" y1="261" x2="298" y2="261" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="289" y1="266" x2="298" y2="266" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="289" y1="271" x2="295" y2="271" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />

          {/* Text Labels */}
          <text x="254" y="261" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="end" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            STATEMENT
          </text>
          <text x="254" y="277" fill="#94a3b8" fontSize="12" fontWeight="700" textAnchor="end" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            OF WORK
          </text>
        </g>

        {/* ------------------------------------------------------------------------- */}
        {/* STAGE 9: STATEMENT OF CONFORMANCE (~10:40, Top Left)                      */}
        {/* Node: (372.2, 128.8) | Text: (334, 120/136)                              */}
        {/* ------------------------------------------------------------------------- */}
        <g className="audit-node-pulse" id="node-stage-9">
          <circle cx="372.2" cy="128.8" r="26" fill="url(#auditNodeActiveBg)" stroke="#67C84A" strokeWidth="2.8" className="audit-node-glow-ring" />
          <circle cx="372.2" cy="128.8" r="21" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" fill="none" />
          {/* Universal Accessibility / Wheelchair Symbol */}
          <circle cx="372.2" cy="120" r="2.5" fill="#ffffff" />
          <path d="M 372.2 123 L 372.2 131 L 377 131 L 379 138" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 368.5 127.5 L 374.5 127.5" stroke="#67C84A" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="371" cy="132" r="4.5" stroke="#67C84A" strokeWidth="1.6" fill="none" strokeDasharray="20 4" />

          {/* Text Labels */}
          <text x="334" y="120" fill="#ffffff" fontSize="13.5" fontWeight="800" textAnchor="end" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)" className="audit-node-text-title">
            STATEMENT OF
          </text>
          <text x="334" y="136" fill="#67C84A" fontSize="12" fontWeight="800" textAnchor="end" letterSpacing="0.04em" fontFamily="var(--font-sans, 'Inter', sans-serif)">
            CONFORMANCE
          </text>
        </g>
      </svg>
    </div>
  );
};

export default AccessibilityWcagAuditingSvg;
