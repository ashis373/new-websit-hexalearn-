import React from 'react';
import {
  Eye,
  UserCheck,
  Keyboard,
  CheckCircle2,
  ShieldCheck,
  FileCheck,
  Check
} from 'lucide-react';

interface AccessibilityHeroGraphicProps {
  className?: string;
}

/**
 * AccessibilityHeroGraphic
 * High-impact, visual-first vector SVG hero visualization for Accessibility & WCAG Compliance.
 * - Clean, spacious layout with zero blur or murky glow effects.
 * - Minimal, bold typography (12px - 24px) ensuring 100% instant readability.
 * - Symmetrical, fully integrated bottom compliance deck featuring the official HexaLearn emblem.
 * - Anatomically unified Universal Human Access Symbol in center pod.
 * - Strictly adheres to HexaLearn Brand Rules:
 *   - "WCAG, ADA, and 508 compliance"
 */
export const AccessibilityHeroGraphic: React.FC<AccessibilityHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`accessibility-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '24px',
        backgroundColor: '#01091a',
        border: '1.5px solid rgba(0, 210, 212, 0.3)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
      aria-label="HexaLearn WCAG, ADA, and 508 compliance digital learning accessibility architecture"
      role="img"
    >
      <style>{`
        @keyframes a11yDashFlow {
          from { stroke-dashoffset: 40; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes a11yOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes a11yPulseDot {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.25); opacity: 1; }
        }
        .a11y-dash-flow {
          stroke-dasharray: 6 5;
          animation: a11yDashFlow 2.4s linear infinite;
        }
        .a11y-orbit-rot {
          animation: a11yOrbitSpin 32s linear infinite;
          transform-origin: center;
        }
        .a11y-beacon {
          animation: a11yPulseDot 2s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 820 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          overflow: 'visible'
        }}
      >
        <defs>
          <linearGradient id="a11yMainChassis" x1="0" y1="0" x2="0" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#02142d" />
            <stop offset="50%" stopColor="#010d21" />
            <stop offset="100%" stopColor="#000714" />
          </linearGradient>

          <linearGradient id="a11yPodBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#031d3d" />
            <stop offset="100%" stopColor="#011024" />
          </linearGradient>

          <linearGradient id="a11yCenterPodBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#03274f" />
            <stop offset="100%" stopColor="#01152d" />
          </linearGradient>

          <linearGradient id="a11yHumanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="60%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="a11ySpectrumGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>
        </defs>

        {/* ======================================================== */}
        {/* 1. MAIN HUD HEADER BAR                                    */}
        {/* ======================================================== */}
        <g transform="translate(24, 20)">
          {/* Centered Architecture Badge */}
          <g transform="translate(386, 10)">
            <rect
              x="-155"
              y="-13"
              width="310"
              height="26"
              rx="13"
              fill="#011736"
              stroke="#00D2D4"
              strokeWidth="1.2"
            />
            <circle cx="-136" cy="0" r="3.5" fill="#00D2D4" />
            <circle cx="136" cy="0" r="3.5" fill="#67C84A" />
            <text
              x="0"
              y="0"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="0.08em"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              HEXALEARN ACCESSIBILITY ARCHITECTURE
            </text>
          </g>

          {/* Right Status Badge */}
          <g transform="translate(772, 10)">
            <rect
              x="-140"
              y="-12"
              width="140"
              height="24"
              rx="6"
              fill="rgba(103, 200, 74, 0.15)"
              stroke="#67C84A"
              strokeWidth="1"
            />
            <circle cx="-125" cy="0" r="3" fill="#67C84A" />
            <text
              x="-64"
              y="0"
              dominantBaseline="central"
              fill="#67C84A"
              fontSize="11"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              100% AUDIT PASS
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 2. INTER-POD CONNECTING DATA STREAMS                     */}
        {/* ======================================================== */}
        <path
          d="M 264 190 L 286 190"
          stroke="#00D2D4"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M 534 190 L 556 190"
          stroke="#67C84A"
          strokeWidth="2.5"
          fill="none"
        />

        {/* ======================================================== */}
        {/* 3. POD 01: PERCEIVE (LEFT POD - VISION & AUDIO)          */}
        {/* ======================================================== */}
        <g transform="translate(24, 58)">
          {/* Housing */}
          <rect
            x="0"
            y="0"
            width="240"
            height="324"
            rx="14"
            fill="url(#a11yPodBg)"
            stroke="rgba(0, 210, 212, 0.4)"
            strokeWidth="1.4"
          />

          {/* Header Bar */}
          <rect x="0" y="0" width="240" height="34" rx="14" fill="rgba(0, 210, 212, 0.15)" />
          <path d="M 0 34 H 240" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />
          <circle cx="16" cy="17" r="3.5" fill="#00D2D4" />
          <text
            x="28"
            y="17"
            dominantBaseline="central"
            fill="#00E5FF"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.05em"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            01 · PERCEIVE
          </text>
          <text
            x="224"
            y="17"
            dominantBaseline="central"
            fill="#67C84A"
            fontSize="10.5"
            fontWeight="800"
            textAnchor="end"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            7.35:1 AA
          </text>

          {/* Core Graphic: Cybernetic Vision & Acoustic Waveform */}
          <g transform="translate(120, 118)">
            {/* Ambient Circular Frame */}
            <circle cx="0" cy="0" r="52" fill="none" stroke="rgba(0, 210, 212, 0.15)" strokeWidth="1" />
            <circle cx="0" cy="0" r="42" fill="rgba(0, 229, 255, 0.04)" stroke="rgba(0, 229, 255, 0.25)" strokeWidth="1.2" strokeDasharray="4 4" />

            {/* Acoustic Soundwave Arcs */}
            <path d="M -46,-16 Q -54,0 -46,16" fill="none" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
            <path d="M 46,-16 Q 54,0 46,16" fill="none" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />

            {/* Sharp Vector Eye Contour */}
            <path
              d="M -34,0 Q 0,-24 34,0 Q 0,24 -34,0 Z"
              fill="#011f3d"
              stroke="#00E5FF"
              strokeWidth="2.5"
            />

            {/* Dual-Tone Iris & Pupil */}
            <circle cx="0" cy="0" r="14" fill="none" stroke="url(#a11yHumanGrad)" strokeWidth="2.4" />
            <circle cx="0" cy="0" r="9" fill="url(#a11yHumanGrad)" />
            <circle cx="0" cy="0" r="4.5" fill="#011022" />
            <circle cx="-2.5" cy="-2.5" r="1.8" fill="#ffffff" />

            {/* Contrast Bar Gauge */}
            <g transform="translate(0, 36)">
              <rect x="-38" y="-4" width="76" height="8" rx="4" fill="url(#a11ySpectrumGrad)" />
              <circle cx="16" cy="0" r="6" fill="#011022" stroke="#67C84A" strokeWidth="1.6" />
              <text
                x="16"
                y="0.5"
                dominantBaseline="central"
                fill="#67C84A"
                fontSize="6"
                fontWeight="900"
                textAnchor="middle"
              >
                AAA
              </text>
            </g>
          </g>

          {/* Typography Stack (Clean, Bold, Large) */}
          <g transform="translate(120, 224)">
            <line x1="-80" y1="0" x2="80" y2="0" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />

            <rect
              x="-85"
              y="22"
              width="170"
              height="26"
              rx="13"
              fill="rgba(0, 210, 212, 0.12)"
              stroke="rgba(0, 210, 212, 0.35)"
              strokeWidth="1"
            />
            <text
              x="0"
              y="35"
              dominantBaseline="central"
              fill="#00E5FF"
              fontSize="11"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              VISION &amp; AUDIO
            </text>

            <text
              x="0"
              y="68"
              dominantBaseline="central"
              fill="#67C84A"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              14.2:1 AAA contrast
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 4. POD 02: UNIVERSAL (CENTER HERO POD - INCLUSIVE CORE)   */}
        {/* ======================================================== */}
        <g transform="translate(286, 50)">
          {/* Hero Pod Housing (Slightly Elevated) */}
          <rect
            x="0"
            y="0"
            width="248"
            height="340"
            rx="16"
            fill="url(#a11yCenterPodBg)"
            stroke="#00D2D4"
            strokeWidth="2"
          />

          {/* Header Bar */}
          <rect x="0" y="0" width="248" height="36" rx="16" fill="rgba(0, 229, 255, 0.18)" />
          <path d="M 0 36 H 248" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1" />
          <circle cx="18" cy="18" r="4" fill="#00E5FF" />
          <text
            x="30"
            y="18"
            dominantBaseline="central"
            fill="#00E5FF"
            fontSize="11.5"
            fontWeight="900"
            letterSpacing="0.05em"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            02 · UNIVERSAL
          </text>
          <text
            x="230"
            y="18"
            dominantBaseline="central"
            fill="#67C84A"
            fontSize="11"
            fontWeight="900"
            textAnchor="end"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            100% PARITY
          </text>

          {/* Core Graphic: Universal Human Access Symbol (Fixed, Anatomically Unified) */}
          <g transform="translate(124, 122)">
            {/* Concentric Orbital Frames */}
            <circle cx="0" cy="0" r="56" fill="none" stroke="rgba(0, 210, 212, 0.15)" strokeWidth="1" />
            <circle cx="0" cy="0" r="46" fill="rgba(0, 229, 255, 0.05)" stroke="rgba(0, 229, 255, 0.3)" strokeWidth="1.2" strokeDasharray="5 5" />

            {/* W3C Outer Circle Frame */}
            <circle
              cx="0"
              cy="0"
              r="40"
              fill="#011f3d"
              stroke="#00E5FF"
              strokeWidth="2.6"
            />

            {/* Cardinal Anchor Dots */}
            <circle cx="0" cy="-40" r="3.2" fill="#67C84A" />
            <circle cx="0" cy="40" r="3.2" fill="#67C84A" />
            <circle cx="-40" cy="0" r="3.2" fill="#00E5FF" />
            <circle cx="40" cy="0" r="3.2" fill="#00E5FF" />

            {/* Stylized Human Figure (Universal Access Symbol) - Continuous, Unified Anatomy */}
            {/* Head */}
            <circle cx="0" cy="-20" r="7" fill="url(#a11yHumanGrad)" />

            {/* Torso */}
            <line
              x1="0"
              y1="-13"
              x2="0"
              y2="8"
              stroke="url(#a11yHumanGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Outstretched Welcoming Arms */}
            <path
              d="M -28 -7 C -14 -13 14 -13 28 -7"
              fill="none"
              stroke="url(#a11yHumanGrad)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Grounded Stable Legs */}
            <path
              d="M -15 28 L 0 8 L 15 28"
              fill="none"
              stroke="url(#a11yHumanGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Typography Stack */}
          <g transform="translate(124, 232)">
            <line x1="-90" y1="0" x2="90" y2="0" stroke="rgba(0, 229, 255, 0.35)" strokeWidth="1" />

            <rect
              x="-95"
              y="22"
              width="190"
              height="26"
              rx="13"
              fill="rgba(103, 200, 74, 0.18)"
              stroke="rgba(103, 200, 74, 0.5)"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="35"
              dominantBaseline="central"
              fill="#67C84A"
              fontSize="11.5"
              fontWeight="900"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              EQUAL EXPERIENCE
            </text>

            {/* Standard Compliance Reference */}
            <text
              x="0"
              y="68"
              dominantBaseline="central"
              fill="#00E5FF"
              fontSize="12"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              WCAG, ADA, and 508 compliance
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 5. POD 03: OPERATE (RIGHT POD - KEYBOARD & CONTROLS)      */}
        {/* ======================================================== */}
        <g transform="translate(556, 58)">
          {/* Housing */}
          <rect
            x="0"
            y="0"
            width="240"
            height="324"
            rx="14"
            fill="url(#a11yPodBg)"
            stroke="rgba(103, 200, 74, 0.4)"
            strokeWidth="1.4"
          />

          {/* Header Bar */}
          <rect x="0" y="0" width="240" height="34" rx="14" fill="rgba(103, 200, 74, 0.15)" />
          <path d="M 0 34 H 240" stroke="rgba(103, 200, 74, 0.25)" strokeWidth="1" />
          <circle cx="16" cy="17" r="3.5" fill="#67C84A" />
          <text
            x="28"
            y="17"
            dominantBaseline="central"
            fill="#67C84A"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.05em"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            03 · OPERATE
          </text>
          <text
            x="224"
            y="17"
            dominantBaseline="central"
            fill="#00E5FF"
            fontSize="10.5"
            fontWeight="800"
            textAnchor="end"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            0 TRAPS ✓
          </text>

          {/* Core Graphic: Focus Keycap & Multimodal Media Controls */}
          <g transform="translate(120, 118)">
            {/* Ambient Circular Frame */}
            <circle cx="0" cy="0" r="52" fill="none" stroke="rgba(103, 200, 74, 0.15)" strokeWidth="1" />
            <circle cx="0" cy="0" r="42" fill="rgba(103, 200, 74, 0.04)" stroke="rgba(103, 200, 74, 0.25)" strokeWidth="1.2" strokeDasharray="4 4" />

            {/* Tactile Keycap Focus Indicator */}
            <rect
              x="-21"
              y="-21"
              width="42"
              height="42"
              rx="9"
              fill="#011f3d"
              stroke="#67C84A"
              strokeWidth="2.2"
            />
            {/* Tab Navigation Symbol (Tab ➔) */}
            <path
              d="M -8,0 H 8 M 3,-5 L 8,0 L 3,5"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="-8" y1="-5" x2="-8" y2="5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />

            {/* 4 Accessible Interaction Satellites */}
            {/* Enter Pin (Top) */}
            <g transform="translate(0, -36)">
              <circle cx="0" cy="0" r="8" fill="#011833" stroke="#00E5FF" strokeWidth="1.4" />
              <path d="M 3,-3 L -1,1 L -3,1 M -1,1 L 1,3" fill="none" stroke="#00E5FF" strokeWidth="1.2" strokeLinecap="round" />
            </g>
            {/* [CC] Captions Pin (Right) */}
            <g transform="translate(36, 0)">
              <rect x="-10" y="-8" width="20" height="16" rx="4" fill="#011833" stroke="#67C84A" strokeWidth="1.4" />
              <text x="0" y="3.5" fill="#67C84A" fontSize="7.5" fontWeight="900" textAnchor="middle">CC</text>
            </g>
            {/* Escape / No Trap Pin (Bottom) */}
            <g transform="translate(0, 36)">
              <circle cx="0" cy="0" r="8" fill="#011833" stroke="#00E5FF" strokeWidth="1.4" />
              <line x1="-3" y1="-3" x2="3" y2="3" stroke="#00E5FF" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="3" y1="-3" x2="-3" y2="3" stroke="#00E5FF" strokeWidth="1.2" strokeLinecap="round" />
            </g>
            {/* Shift+Tab Pin (Left) */}
            <g transform="translate(-36, 0)">
              <circle cx="0" cy="0" r="8" fill="#011833" stroke="#67C84A" strokeWidth="1.4" />
              <path d="M 2,-3 L -2,0 L 2,3" fill="none" stroke="#67C84A" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </g>

          {/* Typography Stack */}
          <g transform="translate(120, 224)">
            <line x1="-80" y1="0" x2="80" y2="0" stroke="rgba(103, 200, 74, 0.25)" strokeWidth="1" />

            <rect
              x="-85"
              y="22"
              width="170"
              height="26"
              rx="13"
              fill="rgba(103, 200, 74, 0.12)"
              stroke="rgba(103, 200, 74, 0.35)"
              strokeWidth="1"
            />
            <text
              x="0"
              y="35"
              dominantBaseline="central"
              fill="#67C84A"
              fontSize="11"
              fontWeight="800"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              KEYBOARD &amp; MEDIA
            </text>

            <text
              x="0"
              y="68"
              dominantBaseline="central"
              fill="#00E5FF"
              fontSize="11.5"
              fontWeight="700"
              textAnchor="middle"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Zero keyboard traps
            </text>
          </g>
        </g>

        {/* ======================================================== */}
        {/* 6. DUAL INTEGRATED BOTTOM COMPLIANCE CARDS               */}
        {/* Clean, 2-line layout without secondary technical subtext */}
        {/* ======================================================== */}
        {/* Left Card: Compliance Assurance */}
        <g transform="translate(24, 400)">
          <rect
            x="0"
            y="0"
            width="378"
            height="62"
            rx="12"
            fill="#011736"
            stroke="#00D2D4"
            strokeWidth="1.4"
          />
          {/* Icon Badge */}
          <g transform="translate(16, 13)">
            <rect x="0" y="0" width="36" height="36" rx="9" fill="#012b54" stroke="#00D2D4" strokeWidth="1.2" />
            <path
              d="M 11 18 L 16 23 L 26 13"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          {/* Content */}
          <text
            x="66"
            y="21"
            dominantBaseline="central"
            fill="#00E5FF"
            fontSize="10.5"
            fontWeight="900"
            letterSpacing="0.08em"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            COMPLIANCE ASSURANCE
          </text>
          <text
            x="66"
            y="41"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            WCAG, ADA, and 508 compliance
          </text>
        </g>

        {/* Right Card: Enterprise Learning with Official HexaLearn Emblem */}
        <g transform="translate(418, 400)">
          <rect
            x="0"
            y="0"
            width="378"
            height="62"
            rx="12"
            fill="#011b22"
            stroke="#67C84A"
            strokeWidth="1.4"
          />
          {/* Favicon Emblem */}
          <g transform="translate(16, 13)">
            <rect x="0" y="0" width="36" height="36" rx="9" fill="#01332c" stroke="#67C84A" strokeWidth="1.2" />
            <image
              href={faviconUrl}
              xlinkHref={faviconUrl}
              x="6.5"
              y="6.5"
              width="23"
              height="23"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          {/* Content */}
          <text
            x="66"
            y="21"
            dominantBaseline="central"
            fill="#67C84A"
            fontSize="10.5"
            fontWeight="900"
            letterSpacing="0.08em"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            INCLUSIVE ENTERPRISE LEARNING
          </text>
          <text
            x="66"
            y="41"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            Zero legal risk · full equity
          </text>
        </g>
      </svg>
    </div>
  );
};
