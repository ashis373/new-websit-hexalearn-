import React from 'react';

interface MultimediaDesignHeroGraphicProps {
  className?: string;
}

/**
 * MultimediaDesignHeroGraphic
 * High-precision vector design system & visual identity studio schematic:
 * - Enterprise design tokens workbench with typography scale & color hierarchy
 * - Interactive vector bezier curve path with anchor handles & control points
 * - Mobile & desktop wireframe viewport frames with live UI component cards
 * - Real-time compliance badges: Design tokens, SVG vector, WCAG contrast verification
 */
export const MultimediaDesignHeroGraphic: React.FC<MultimediaDesignHeroGraphicProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`multimedia-design-hero-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '580px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      aria-label="HexaLearn Graphic Design & UI/UX Design System Studio Visualizer"
      role="img"
    >
      <svg
        viewBox="0 0 580 420"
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
          <linearGradient id="mdhg-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00142A" />
            <stop offset="60%" stopColor="#000F22" />
            <stop offset="100%" stopColor="#000814" />
          </linearGradient>

          <linearGradient id="mdhg-card-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          <linearGradient id="mdhg-accent-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#3E8F2A" />
          </linearGradient>

          <linearGradient id="mdhg-accent-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <filter id="mdhg-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="mdhg-glow-green" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <style>{`
          @keyframes mdhgFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }
          @keyframes mdhgPulse {
            0%, 100% { opacity: 0.45; }
            50% { opacity: 0.9; }
          }
          @keyframes mdhgDash {
            to { stroke-dashoffset: -32; }
          }
          .mdhg-floating {
            animation: mdhgFloat 4s ease-in-out infinite;
          }
          .mdhg-pulse {
            animation: mdhgPulse 2.8s ease-in-out infinite;
          }
          .mdhg-stream {
            stroke-dasharray: 6 6;
            animation: mdhgDash 2.5s linear infinite;
          }
        `}</style>

        {/* Outer Studio Workbench Console */}
        <rect
          x="10"
          y="10"
          width="560"
          height="400"
          rx="20"
          fill="url(#mdhg-bg-grad)"
          stroke="rgba(0, 210, 212, 0.22)"
          strokeWidth="1.5"
        />

        {/* Background Engineering Dot Matrix Grid */}
        <g opacity="0.12">
          {Array.from({ length: 13 }).map((_, r) =>
            Array.from({ length: 18 }).map((_, c) => (
              <circle
                key={`dot-${r}-${c}`}
                cx={35 + c * 29}
                cy={35 + r * 28}
                r="1"
                fill="#00D2D4"
              />
            ))
          )}
        </g>

        {/* Ambient Radial Accent Glows */}
        <circle cx="500" cy="80" r="90" fill="#67C84A" opacity="0.08" filter="url(#mdhg-glow-green)" />
        <circle cx="80" cy="340" r="110" fill="#00D2D4" opacity="0.07" filter="url(#mdhg-glow-cyan)" />

        {/* Studio Window Header Bar */}
        <rect x="10" y="10" width="560" height="38" rx="20" fill="rgba(255, 255, 255, 0.03)" />
        <circle cx="35" cy="29" r="4.5" fill="#EF4444" opacity="0.8" />
        <circle cx="50" cy="29" r="4.5" fill="#F59E0B" opacity="0.8" />
        <circle cx="65" cy="29" r="4.5" fill="#10B981" opacity="0.8" />

        <text x="88" y="33" fill="#64748B" fontSize="10.5" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
          hexalearn.design-system.workspace // v4.2
        </text>

        <rect x="420" y="21" width="135" height="18" rx="9" fill="rgba(103, 200, 74, 0.12)" stroke="rgba(103, 200, 74, 0.3)" />
        <circle cx="432" cy="30" r="3" fill="#67C84A" className="mdhg-pulse" />
        <text x="442" y="33" fill="#67C84A" fontSize="9.5" fontFamily="sans-serif" fontWeight="700">
          FIGMA TOKENS SYNCED
        </text>

        {/* Main Artboard Canvas (Left / Center) */}
        <g className="mdhg-floating">
          {/* Main Desktop Canvas Frame */}
          <rect
            x="35"
            y="65"
            width="340"
            height="230"
            rx="12"
            fill="url(#mdhg-card-grad)"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.2"
          />

          {/* Canvas Header */}
          <rect x="35" y="65" width="340" height="30" rx="12" fill="rgba(255, 255, 255, 0.05)" />
          <text x="50" y="84" fill="#94A3B8" fontSize="10" fontWeight="700" letterSpacing="0.04em">
            ARTBOARD 01 - ENTERPRISE EXPERIENCE CANVAS
          </text>
          <text x="320" y="84" fill="#67C84A" fontSize="9.5" fontFamily="'JetBrains Mono', monospace" fontWeight="700">
            100%
          </text>

          {/* Typography Scale Preview in Artboard */}
          <rect x="52" y="110" width="145" height="60" rx="8" fill="rgba(0, 0, 0, 0.3)" stroke="rgba(0, 210, 212, 0.2)" />
          <text x="64" y="128" fill="#38BDF8" fontSize="8.5" fontWeight="800" letterSpacing="0.08em">
            TYPE SCALE SPEC
          </text>
          <text x="64" y="145" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            Display H1 42px
          </text>
          <text x="64" y="160" fill="#94A3B8" fontSize="9" fontWeight="500">
            Body 16px / Leading 1.6
          </text>

          {/* Color Tokens Swatches */}
          <rect x="210" y="110" width="150" height="60" rx="8" fill="rgba(0, 0, 0, 0.3)" stroke="rgba(103, 200, 74, 0.2)" />
          <text x="222" y="128" fill="#67C84A" fontSize="8.5" fontWeight="800" letterSpacing="0.08em">
            BRAND COLOR TOKENS
          </text>
          <circle cx="232" cy="150" r="10" fill="#3E8F2A" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="258" cy="150" r="10" fill="#67C84A" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="284" cy="150" r="10" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="310" cy="150" r="10" fill="#00142A" stroke="#38BDF8" strokeWidth="1" />
          <circle cx="336" cy="150" r="10" fill="#FFCD26" stroke="#FFFFFF" strokeWidth="1" />

          {/* Vector Bezier Curve Demonstrating Vector Precision */}
          <path
            d="M 55 240 C 120 180, 200 270, 350 200"
            fill="none"
            stroke="url(#mdhg-accent-cyan)"
            strokeWidth="2.5"
            className="mdhg-stream"
          />

          {/* Bezier Handles & Anchor Points */}
          <line x1="55" y1="240" x2="120" y2="180" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="200" y1="270" x2="350" y2="200" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1" strokeDasharray="2 2" />

          <circle cx="55" cy="240" r="4.5" fill="#00D2D4" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="120" cy="180" r="3.5" fill="#38BDF8" />
          <circle cx="200" cy="270" r="3.5" fill="#38BDF8" />
          <circle cx="350" cy="200" r="4.5" fill="#67C84A" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Coordinate Tag */}
          <rect x="235" y="195" width="85" height="18" rx="4" fill="#000F22" stroke="rgba(0, 210, 212, 0.3)" />
          <text x="242" y="207" fill="#00D2D4" fontSize="8.5" fontFamily="'JetBrains Mono', monospace">
            Bézier: P1(120, 180)
          </text>
        </g>

        {/* Right Column: Mobile Viewport Frame & Component Library */}
        <g>
          {/* Mobile Prototype Frame */}
          <rect
            x="395"
            y="65"
            width="160"
            height="270"
            rx="16"
            fill="#000918"
            stroke="rgba(103, 200, 74, 0.35)"
            strokeWidth="1.5"
            filter="url(#mdhg-glow)"
          />

          {/* Speaker Notch */}
          <rect x="455" y="73" width="40" height="4" rx="2" fill="rgba(255, 255, 255, 0.25)" />

          {/* Mobile UI Screen Header */}
          <rect x="407" y="87" width="136" height="24" rx="6" fill="rgba(255, 255, 255, 0.05)" />
          <circle cx="419" cy="99" r="4" fill="#67C84A" />
          <rect x="429" y="96" width="60" height="6" rx="3" fill="#FFFFFF" opacity="0.8" />

          {/* Mobile UI Card 1: Interactive Hero Widget */}
          <rect x="407" y="118" width="136" height="58" rx="8" fill="url(#mdhg-card-grad)" stroke="rgba(0, 210, 212, 0.3)" />
          <rect x="417" y="128" width="80" height="7" rx="3.5" fill="#38BDF8" />
          <rect x="417" y="140" width="116" height="5" rx="2.5" fill="rgba(255, 255, 255, 0.4)" />
          <rect x="417" y="149" width="95" height="5" rx="2.5" fill="rgba(255, 255, 255, 0.4)" />
          <rect x="417" y="160" width="45" height="10" rx="5" fill="#67C84A" />

          {/* Mobile UI Card 2: Micro-component */}
          <rect x="407" y="184" width="136" height="50" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.08)" />
          <circle cx="425" cy="209" r="10" fill="rgba(103, 200, 74, 0.2)" />
          <path d="M 421 209 L 424 212 L 430 206" fill="none" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="442" y="202" width="65" height="6" rx="3" fill="#FFFFFF" opacity="0.75" />
          <rect x="442" y="213" width="85" height="5" rx="2.5" fill="rgba(255, 255, 255, 0.35)" />

          {/* Mobile Home Indicator */}
          <rect x="445" y="323" width="60" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.4)" />
        </g>

        {/* Bottom Status / Quality Verification Bar */}
        <g>
          {/* Tag 1: Design System */}
          <rect x="35" y="315" width="165" height="42" rx="10" fill="rgba(0, 0, 0, 0.4)" stroke="rgba(255, 255, 255, 0.12)" />
          <rect x="45" y="325" width="22" height="22" rx="6" fill="rgba(103, 200, 74, 0.15)" />
          <path d="M 51 336 L 55 340 L 61 332" fill="none" stroke="#67C84A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="75" y="333" fill="#FFFFFF" fontSize="10" fontWeight="700">Design systems</text>
          <text x="75" y="347" fill="#94A3B8" fontSize="8.5">Reusable UI tokens</text>

          {/* Tag 2: Accessibility Standard */}
          <rect x="210" y="315" width="200" height="42" rx="10" fill="rgba(0, 0, 0, 0.4)" stroke="rgba(0, 210, 212, 0.25)" />
          <rect x="220" y="325" width="22" height="22" rx="6" fill="rgba(0, 210, 212, 0.15)" />
          <circle cx="231" cy="336" r="5" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
          <path d="M 231 333 L 231 339 M 228 336 L 234 336" stroke="#00D2D4" strokeWidth="1.2" strokeLinecap="round" />
          <text x="250" y="333" fill="#FFFFFF" fontSize="9" fontWeight="700">WCAG, ADA, and 508 compliance</text>
          <text x="250" y="347" fill="#00D2D4" fontSize="8.5">4.5:1 Contrast ratio pass</text>

          {/* Tag 3: Multi-format Export */}
          <rect x="35" y="368" width="520" height="28" rx="8" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(255, 255, 255, 0.08)" />
          <circle cx="48" cy="382" r="3" fill="#67C84A" />
          <text x="58" y="386" fill="#94A3B8" fontSize="9.5" fontWeight="600">
            Export pipelines: SVG / WebP / React components / Figma token maps / Print-ready CMYK 300 DPI
          </text>
        </g>
      </svg>
    </div>
  );
};
