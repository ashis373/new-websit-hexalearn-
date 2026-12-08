import React from 'react';
import {
  Palette,
  Type,
  CheckCircle2,
  AlertTriangle,
  Play,
  Volume2,
  Maximize2,
  Sliders,
  ShieldCheck,
  Layers,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface CourseRebrandingHeroGraphicProps {
  className?: string;
}

/**
 * CourseRebrandingHeroGraphic
 * Clean, visual-first comparison graphic for eLearning Course Rebranding & Restyling.
 * - Zero glow blur/haze: razor-sharp vector lines and crisp dark backdrop.
 * - Minimal text content: replaces heavy text labels with clean SVG icons.
 * - High legibility: whatever text remains is bold, large, and instantly readable.
 * - Official HexaLearn favicon featured prominently in the center transformation node.
 */
export const CourseRebrandingHeroGraphic: React.FC<CourseRebrandingHeroGraphicProps> = ({
  className = ''
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  return (
    <div
      className={`course-rebranding-hero-graphic-wrap ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        padding: '1.25rem',
        borderRadius: '24px',
        backgroundColor: '#020817',
        border: '1.5px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85)',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
      aria-label="HexaLearn Course Rebranding and Restyling Transformation Visualization"
      role="img"
    >
      <style>{`
        @keyframes crbFloat1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes crbFloat2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(4px); }
        }
        @keyframes crbDashFlow {
          from { stroke-dashoffset: 36; }
          to { stroke-dashoffset: 0; }
        }
        .crb-float-up { animation: crbFloat1 5s ease-in-out infinite; }
        .crb-float-down { animation: crbFloat2 5.5s ease-in-out infinite; }
        .crb-dash-stream { stroke-dasharray: 6 5; animation: crbDashFlow 2s linear infinite; }
      `}</style>

      {/* Main Vector SVG Canvas */}
      <svg
        viewBox="0 0 840 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 2,
          overflow: 'visible'
        }}
      >
        <defs>
          <linearGradient id="crbLegacyBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>

          <linearGradient id="crbModernBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031a40" />
            <stop offset="100%" stopColor="#010d24" />
          </linearGradient>

          <linearGradient id="crbHexaBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="crbBtnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#25D366" />
            <stop offset="100%" stopColor="#1fb855" />
          </linearGradient>
        </defs>

        {/* =========================================================================
            01. CONNECTING DATA STREAMS (Razor sharp, zero blur)
        ========================================================================= */}
        {/* Stream from Left Card to Center Node */}
        <path
          d="M 330 230 L 370 230"
          fill="none"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Stream from Center Node to Right Card */}
        <path
          d="M 470 230 L 510 230"
          fill="none"
          stroke="#00D2D4"
          strokeWidth="2.5"
          className="crb-dash-stream"
        />

        {/* =========================================================================
            02. LEFT PANEL: LEGACY DATED VIEWPORT (Clean, Minimal, Icon-Driven)
        ========================================================================= */}
        <g transform="translate(35, 75)">
          {/* Outer Legacy Card */}
          <rect
            x="0"
            y="0"
            width="295"
            height="315"
            rx="14"
            fill="url(#crbLegacyBg)"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          {/* Window Chrome Header Bar */}
          <rect x="0" y="0" width="295" height="38" rx="14" fill="#0d131f" />

          {/* Header Title */}
          <text
            x="20"
            y="20"
            dominantBaseline="central"
            fill="#94a3b8"
            fontSize="13"
            fontWeight="700"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            Legacy course
          </text>

          {/* Legacy Pill Badge */}
          <rect
            x="205"
            y="9"
            width="78"
            height="20"
            rx="5"
            fill="rgba(239, 68, 68, 0.15)"
            stroke="#ef4444"
            strokeWidth="1"
          />
          <text
            x="244"
            y="19"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fca5a5"
            fontSize="11"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
            letterSpacing="0.5"
          >
            LEGACY
          </text>

          {/* Inside Screen Canvas */}
          <rect x="14" y="50" width="267" height="205" rx="8" fill="#070b12" stroke="rgba(255, 255, 255, 0.08)" />

          {/* 4:3 Boxy Legacy Media Frame */}
          <rect x="24" y="62" width="115" height="85" rx="4" fill="#131b29" stroke="#334155" strokeWidth="1" />
          {/* Old Clunky Play Icon */}
          <circle cx="81" cy="104" r="14" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
          <polygon points="78,98 87,104 78,110" fill="#94a3b8" />

          {/* Right Column: Skeleton Content Bars */}
          <g transform="translate(150, 68)">
            <rect x="0" y="0" width="118" height="8" rx="2" fill="#334155" />
            <rect x="0" y="14" width="98" height="6" rx="2" fill="#1e293b" />
            <rect x="0" y="26" width="108" height="6" rx="2" fill="#1e293b" />
            <rect x="0" y="38" width="80" height="6" rx="2" fill="#1e293b" />

            {/* Outdated Button */}
            <rect x="0" y="54" width="85" height="24" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
            <text
              x="42"
              y="66"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Next slide &gt;
            </text>
          </g>

          {/* Outdated Scrubber Bar */}
          <g transform="translate(24, 160)">
            <rect x="0" y="0" width="247" height="6" rx="3" fill="#1e293b" />
            <rect x="0" y="0" width="70" height="6" rx="3" fill="#475569" />
            <circle cx="70" cy="3" r="5" fill="#ef4444" />
          </g>

          {/* Minimal Icon Controls Row */}
          <g transform="translate(24, 182)">
            <rect x="0" y="0" width="18" height="14" rx="2" fill="#1e293b" />
            <rect x="24" y="0" width="18" height="14" rx="2" fill="#1e293b" />
            <rect x="48" y="0" width="18" height="14" rx="2" fill="#1e293b" />
            <text
              x="247"
              y="7"
              textAnchor="end"
              dominantBaseline="central"
              fill="#64748b"
              fontSize="11"
              fontWeight="600"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              4:3 Aspect
            </text>
          </g>

          {/* Bottom Alert Strip (Minimal Text) */}
          <rect x="14" y="267" width="267" height="34" rx="6" fill="#111724" stroke="rgba(239, 68, 68, 0.25)" strokeWidth="1" />
          <circle cx="28" cy="284" r="4" fill="#ef4444" />
          <text
            x="40"
            y="284"
            dominantBaseline="central"
            fill="#f87171"
            fontSize="12"
            fontWeight="700"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            Outdated UI &amp; assets
          </text>
        </g>

        {/* =========================================================================
            03. CENTER TRANSFORMATION ENGINE (Zero Glow, Official Favicon, Minimal)
        ========================================================================= */}
        <g transform="translate(420, 230)">
          {/* Outer Precision Ring (Crisp Gradient Border, No Glow) */}
          <circle
            cx="0"
            cy="0"
            r="44"
            fill="#010d24"
            stroke="url(#crbHexaBorderGrad)"
            strokeWidth="2.5"
          />

          {/* Inner Circular Frame */}
          <circle
            cx="0"
            cy="0"
            r="36"
            fill="#021438"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />

          {/* Official HexaLearn Favicon Emblem - visually centered */}
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="-15.5"
            y="-22.5"
            width="36.6"
            height="48.5"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Precision Alignment Markers */}
          <circle cx="0" cy="-44" r="3" fill="#00D2D4" />
          <circle cx="0" cy="44" r="3" fill="#67C84A" />

          {/* Clean Transformation Arrow SVG Indicator Underneath */}
          <g transform="translate(0, 58)">
            <circle cx="0" cy="0" r="11" fill="#001844" stroke="#00D2D4" strokeWidth="1" />
            <path d="M -4 0 L 4 0 M 1 -3 L 4 0 L 1 3" stroke="#00D2D4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* =========================================================================
            04. RIGHT PANEL: RESTYLED MODERN VIEWPORT (High Contrast, Bold, Minimal)
        ========================================================================= */}
        <g transform="translate(510, 62)">
          {/* Outer Modern Viewport with Sharp Clean Border */}
          <rect
            x="0"
            y="0"
            width="295"
            height="340"
            rx="16"
            fill="url(#crbModernBg)"
            stroke="#00D2D4"
            strokeWidth="2"
          />

          {/* Window Chrome Header Bar */}
          <rect x="0" y="0" width="295" height="40" rx="16" fill="#01163d" />

          {/* HexaLearn Favicon in Header */}
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="18"
            y="10"
            width="20"
            height="20"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Brand Name - 14px Bold */}
          <text
            x="44"
            y="21"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            HexaLearn
          </text>

          {/* Restyled Pill Badge */}
          <rect
            x="204"
            y="10"
            width="82"
            height="20"
            rx="5"
            fill="rgba(103, 200, 74, 0.2)"
            stroke="#67C84A"
            strokeWidth="1.2"
          />
          <text
            x="245"
            y="20"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#67C84A"
            fontSize="11"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
            letterSpacing="0.5"
          >
            RESTYLED
          </text>

          {/* Inside Screen Canvas */}
          <rect x="14" y="52" width="267" height="225" rx="10" fill="#011438" stroke="rgba(0, 210, 212, 0.25)" />

          {/* Brand Accent Ribbon */}
          <rect x="24" y="62" width="247" height="4" rx="2" fill="url(#crbHexaBorderGrad)" />

          {/* 16:9 Modern Video / Slide Stage */}
          <g transform="translate(24, 76)">
            <rect x="0" y="0" width="124" height="82" rx="8" fill="#02215c" stroke="#00D2D4" strokeWidth="1.2" />

            {/* Vibrant Modern Play Button */}
            <circle cx="62" cy="41" r="16" fill="#004593" stroke="#67C84A" strokeWidth="2" />
            <polygon points="59,34 70,41 59,48" fill="#ffffff" />

            {/* HD Badge Overlay */}
            <rect x="6" y="6" width="34" height="14" rx="3" fill="#010a1c" opacity="0.85" />
            <text
              x="23"
              y="13"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#38bdf8"
              fontSize="9"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              16:9 HD
            </text>
          </g>

          {/* Right Column: Modern Action Stack */}
          <g transform="translate(156, 78)">
            <text
              x="0"
              y="8"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="13"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Modern module
            </text>

            <rect x="0" y="24" width="108" height="6" rx="2" fill="#00D2D4" opacity="0.8" />
            <rect x="0" y="35" width="88" height="5" rx="2" fill="#67C84A" opacity="0.7" />

            {/* Vibrant Action Button */}
            <rect
              x="0"
              y="54"
              width="114"
              height="30"
              rx="6"
              fill="url(#crbBtnGrad)"
            />
            <text
              x="57"
              y="69"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="12.5"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Continue →
            </text>
          </g>

          {/* Modern Progress Track with 78% Label */}
          <g transform="translate(24, 172)">
            <text
              x="0"
              y="6"
              dominantBaseline="central"
              fill="#94a3b8"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Progress
            </text>
            <text
              x="247"
              y="6"
              textAnchor="end"
              dominantBaseline="central"
              fill="#67C84A"
              fontSize="11.5"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              78%
            </text>
            <rect x="0" y="15" width="247" height="6" rx="3" fill="#00163d" />
            <rect x="0" y="15" width="192" height="6" rx="3" fill="url(#crbHexaBorderGrad)" />
          </g>

          {/* Clean Status Feature Strip */}
          <g transform="translate(24, 206)">
            <rect x="0" y="0" width="118" height="24" rx="5" fill="#001844" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
            <circle cx="12" cy="12" r="3" fill="#00D2D4" />
            <text
              x="20"
              y="12"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="11"
              fontWeight="700"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Responsive UI
            </text>

            <rect x="128" y="0" width="119" height="24" rx="5" fill="#001844" stroke="rgba(103, 200, 74, 0.4)" strokeWidth="1" />
            <circle cx="140" cy="12" r="3" fill="#67C84A" />
            <text
              x="148"
              y="12"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="11"
              fontWeight="700"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              WCAG &amp; 508
            </text>
          </g>

          {/* Bottom Telemetry Bar */}
          <rect x="14" y="288" width="267" height="38" rx="7" fill="#001844" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
          <circle cx="28" cy="307" r="4" fill="#67C84A" />
          <text
            x="38"
            y="307"
            dominantBaseline="central"
            fill="#ffffff"
            fontSize="12.5"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            Preserved logic
          </text>
          <text
            x="270"
            y="307"
            textAnchor="end"
            dominantBaseline="central"
            fill="#00D2D4"
            fontSize="12.5"
            fontWeight="800"
            fontFamily="'Inter', -apple-system, sans-serif"
          >
            SCORM ✓
          </text>
        </g>

        {/* =========================================================================
            05. TOP FLOATING SATELLITES (Minimal text, clean icon focus)
        ========================================================================= */}
        {/* Brand Tokens Pill */}
        <g transform="translate(170, 32)">
          <g className="crb-float-up">
            <rect
              x="-90"
              y="-17"
              width="180"
              height="34"
              rx="17"
              fill="#001638"
              stroke="#00D2D4"
              strokeWidth="1.5"
            />
            {/* Color swatches */}
            <circle cx="-62" cy="0" r="5" fill="#004593" />
            <circle cx="-47" cy="0" r="5" fill="#00D2D4" />
            <circle cx="-32" cy="0" r="5" fill="#67C84A" />
            <text
              x="20"
              y="0"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="12.5"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Design Tokens
            </text>
          </g>
        </g>

        {/* Typography & UI Pill */}
        <g transform="translate(670, 32)">
          <g className="crb-float-down">
            <rect
              x="-90"
              y="-17"
              width="180"
              height="34"
              rx="17"
              fill="#001638"
              stroke="#67C84A"
              strokeWidth="1.5"
            />
            <g transform="translate(-68, -8)">
              <Type size={16} color="#67C84A" strokeWidth={2.4} />
            </g>
            <text
              x="14"
              y="0"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="12.5"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Typography &amp; UI
            </text>
          </g>
        </g>

        {/* =========================================================================
            06. BOTTOM TRUST TELEMETRY PILL (Clean, concise, legible)
        ========================================================================= */}
        <g transform="translate(420, 442)">
          <rect
            x="-320"
            y="-17"
            width="640"
            height="34"
            rx="17"
            fill="#011638"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* Metric 1 - Centered in Section 1 (-320 to -95) */}
          <g transform="translate(-207, 0)">
            <circle cx="-56" cy="0" r="4" fill="#67C84A" />
            <text
              x="-46"
              y="0"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="12"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              Zero content loss
            </text>
          </g>

          <line x1="-95" y1="-7" x2="-95" y2="7" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.2" />

          {/* Metric 2 - Centered in Section 2 (-95 to 105) */}
          <g transform="translate(5, 0)">
            <circle cx="-48" cy="0" r="4" fill="#00D2D4" />
            <text
              x="-38"
              y="0"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="12"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              SCORM &amp; xAPI
            </text>
          </g>

          <line x1="105" y1="-7" x2="105" y2="7" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.2" />

          {/* Metric 3 - Centered in Section 3 (105 to 320) */}
          <g transform="translate(212, 0)">
            <circle cx="-66" cy="0" r="4" fill="#38bdf8" />
            <text
              x="-56"
              y="0"
              dominantBaseline="central"
              fill="#ffffff"
              fontSize="12"
              fontWeight="800"
              fontFamily="'Inter', -apple-system, sans-serif"
            >
              {iso27001Fact.display || 'ISO/IEC 27001:2022'}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
