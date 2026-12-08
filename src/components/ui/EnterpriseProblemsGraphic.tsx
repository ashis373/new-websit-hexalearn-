import React from 'react';

interface EnterpriseProblemsGraphicProps {
  className?: string;
}

/**
 * EnterpriseProblemsGraphic
 * 
 * Signature conceptual visual architecture for "Enterprise problems we help solve".
 * Visual Metaphor:
 * [Stage 1: Disconnected Silos & Friction] 
 *    ---> (Active Integration Conduits) ---> 
 * [Stage 2: HexaLearn Unified Delivery Engine] 
 *    ---> (Active Transformation Streams) ---> 
 * [Stage 3: Synchronized Enterprise Architecture]
 */
export const EnterpriseProblemsGraphic: React.FC<EnterpriseProblemsGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  return (
    <div
      className={`enterprise-problems-signature-graphic ${className}`}
      style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto 2.5rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        position: 'relative',
        zIndex: 1
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1400 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', maxHeight: '175px' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Cyan Glow Filter */}
          <filter id="epgGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Left Silo Card Gradient */}
          <linearGradient id="epgSiloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#001838" />
            <stop offset="100%" stopColor="#000c22" />
          </linearGradient>

          {/* Stream Line Gradient */}
          <linearGradient id="epgStreamGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#00d2d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="1" />
          </linearGradient>

          <linearGradient id="epgStreamGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#3E8F2A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#67C84A" stopOpacity="1" />
          </linearGradient>

          {/* Center Engine Hub Gradient */}
          <linearGradient id="epgEngineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002b66" />
            <stop offset="50%" stopColor="#001a40" />
            <stop offset="100%" stopColor="#000e26" />
          </linearGradient>

          {/* Right Cohesion Card Gradient */}
          <linearGradient id="epgCohesionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#001f44" />
            <stop offset="100%" stopColor="#00102b" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* BACKGROUND PRECISION BLUEPRINT GRID                                       */}
        {/* ========================================================================= */}
        <g opacity="0.12">
          <line x1="20" y1="80" x2="1380" y2="80" stroke="#00d2d4" strokeWidth="0.8" strokeDasharray="3 6" />
          <line x1="440" y1="15" x2="440" y2="145" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 6" />
          <line x1="700" y1="15" x2="700" y2="145" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 6" />
          <line x1="960" y1="15" x2="960" y2="145" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 6" />
        </g>

        {/* ========================================================================= */}
        {/* DYNAMIC CONNECTING CONDUITS & ACTIVE PACKET PULSES                        */}
        {/* ========================================================================= */}
        {/* Left-to-Center Channels */}
        <path
          d="M 440 48 C 530 48, 560 80, 625 80"
          stroke="url(#epgStreamGrad1)"
          strokeWidth="2.4"
          strokeDasharray="4 4"
          className="epg-stream-flow"
        />
        <path
          d="M 440 80 L 625 80"
          stroke="rgba(0, 210, 212, 0.45)"
          strokeWidth="2.2"
        />
        <path
          d="M 440 112 C 530 112, 560 80, 625 80"
          stroke="url(#epgStreamGrad1)"
          strokeWidth="2.4"
          strokeDasharray="4 4"
          className="epg-stream-flow"
        />

        {/* Center-to-Right Channels */}
        <path
          d="M 775 80 C 840 80, 870 48, 960 48"
          stroke="url(#epgStreamGrad2)"
          strokeWidth="2.4"
          strokeDasharray="4 4"
          className="epg-stream-flow"
        />
        <path
          d="M 775 80 L 960 80"
          stroke="rgba(62, 143, 42, 0.55)"
          strokeWidth="2.2"
        />
        <path
          d="M 775 80 C 840 80, 870 112, 960 112"
          stroke="url(#epgStreamGrad2)"
          strokeWidth="2.4"
          strokeDasharray="4 4"
          className="epg-stream-flow"
        />

        {/* Active Flow Pulse Orbs */}
        <circle r="4" fill="#ffffff" filter="url(#epgGlow)">
          <animateMotion
            path="M 440 48 C 530 48, 560 80, 625 80"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="4" fill="#00d2d4" filter="url(#epgGlow)">
          <animateMotion
            path="M 440 80 L 625 80"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="4" fill="#67C84A" filter="url(#epgGlow)">
          <animateMotion
            path="M 775 80 C 840 80, 870 48, 960 48"
            dur="2.2s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="4" fill="#38bdf8" filter="url(#epgGlow)">
          <animateMotion
            path="M 775 80 C 840 80, 870 112, 960 112"
            dur="2.6s"
            repeatCount="indefinite"
          />
        </circle>

        {/* ========================================================================= */}
        {/* STAGE 1 (LEFT): DISCONNECTED ENTERPRISE SILOS & FRICTION                  */}
        {/* ========================================================================= */}
        <g transform="translate(225, 80)">
          {/* Outer Bounding Pill */}
          <rect
            x="-210"
            y="-68"
            width="420"
            height="136"
            rx="12"
            fill="url(#epgSiloGrad)"
            stroke="rgba(244, 63, 94, 0.45)"
            strokeWidth="1.5"
          />

          {/* Section Indicator & Header */}
          <rect x="-194" y="-56" width="9" height="9" rx="2" fill="#f43f5e" />
          <text x="-178" y="-48" fill="#f43f5e" fontSize="11" fontWeight="900" letterSpacing="0.08em">PROBLEM STATE</text>
          <text x="180" y="-48" fill="rgba(255, 255, 255, 0.65)" fontSize="10.5" fontWeight="700" textAnchor="end">FRAGMENTED</text>

          {/* Silo Item 1: Multi-Partner Sprawl */}
          <g transform="translate(-194, -34)">
            <rect x="0" y="0" width="388" height="28" rx="6" fill="rgba(244, 63, 94, 0.08)" stroke="rgba(244, 63, 94, 0.3)" strokeWidth="1" />
            <circle cx="14" cy="14" r="4" fill="#f43f5e" />
            <text x="28" y="18" fill="#ffffff" fontSize="12.5" fontWeight="700">Multi-Partner Fragmentation</text>
            <text x="374" y="18" fill="#f43f5e" fontSize="10.5" fontWeight="900" textAnchor="end">OVERHEAD</text>
          </g>

          {/* Silo Item 2: Legacy Flash & Outdated Courses */}
          <g transform="translate(-194, 0)">
            <rect x="0" y="0" width="388" height="28" rx="6" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
            <circle cx="14" cy="14" r="4" fill="#fbbf24" />
            <text x="28" y="18" fill="#ffffff" fontSize="12.5" fontWeight="700">Legacy Content & Debt</text>
            <text x="374" y="18" fill="#fbbf24" fontSize="10.5" fontWeight="900" textAnchor="end">BOTTLENECK</text>
          </g>

          {/* Silo Item 3: LMS/Tech Incompatibilities */}
          <g transform="translate(-194, 34)">
            <rect x="0" y="0" width="388" height="28" rx="6" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
            <circle cx="14" cy="14" r="4" fill="#38bdf8" />
            <text x="28" y="18" fill="#ffffff" fontSize="12.5" fontWeight="700">Disjointed LMS & Tech Silos</text>
            <text x="374" y="18" fill="#38bdf8" fontSize="10.5" fontWeight="900" textAnchor="end">INTEGRATION</text>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* STAGE 2 (CENTER): HEXALEARN INTEGRATED TRANSFORMATION ENGINE              */}
        {/* ========================================================================= */}
        <g transform="translate(700, 80)">
          {/* Rotating Outer Radar Rings */}
          <circle r="56" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1.2" strokeDasharray="4 6" className="epg-rotate-cw" />
          <circle r="44" fill="none" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1.2" strokeDasharray="3 3" className="epg-rotate-ccw" />

          {/* Central Synchronizing Diamond Core */}
          <rect
            x="-32"
            y="-32"
            width="64"
            height="64"
            rx="14"
            transform="rotate(45 0 0)"
            fill="url(#epgEngineGrad)"
            stroke="#00d2d4"
            strokeWidth="2.2"
            filter="url(#epgGlow)"
          />

          {/* Central Logo Symbol/Hub */}
          <circle r="16" fill="#000e26" stroke="#67C84A" strokeWidth="1.8" />
          <circle r="6" fill="#00d2d4" className="epg-center-pulse" />

          {/* Center Engine Labels */}
          <image
            href={`${cleanBaseUrl}hexalearn-logo.png`}
            x="-44"
            y="-58"
            width="88"
            height="18"
            preserveAspectRatio="xMidYMid meet"
          />
          <text x="0" y="58" fill="#ffffff" fontSize="13" fontWeight="800" textAnchor="middle">Unified Engine</text>
          <text x="0" y="73" fill="var(--brand-accent-vibrant, #67C84A)" fontSize="10.5" fontWeight="700" textAnchor="middle">5 Integrated Capabilities</text>
        </g>

        {/* ========================================================================= */}
        {/* STAGE 3 (RIGHT): SYNCHRONIZED & RESOLVED ENTERPRISE DELIVERY               */}
        {/* ========================================================================= */}
        <g transform="translate(1175, 80)">
          {/* Outer Bounding Pill */}
          <rect
            x="-210"
            y="-68"
            width="420"
            height="136"
            rx="12"
            fill="url(#epgCohesionGrad)"
            stroke="rgba(73, 164, 41, 0.55)"
            strokeWidth="1.5"
            filter="url(#epgGlow)"
          />

          {/* Section Indicator & Header */}
          <rect x="-194" y="-56" width="9" height="9" rx="2" fill="#67C84A" />
          <text x="-178" y="-48" fill="#67C84A" fontSize="11" fontWeight="900" letterSpacing="0.08em">SYNCHRONIZED STATE</text>
          <text x="180" y="-48" fill="#00d2d4" fontSize="10.5" fontWeight="800" textAnchor="end">RESOLVED</text>

          {/* Resolved Outcome 1: Single Partner & Unified Delivery */}
          <g transform="translate(-194, -34)">
            <rect x="0" y="0" width="388" height="28" rx="6" fill="rgba(73, 164, 41, 0.12)" stroke="rgba(73, 164, 41, 0.35)" strokeWidth="1" />
            <path d="M 8 14 L 12 18 L 20 10" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="28" y="18" fill="#ffffff" fontSize="12.5" fontWeight="700">One Partner · Zero Overhead</text>
            <text x="374" y="18" fill="#67C84A" fontSize="10.5" fontWeight="900" textAnchor="end">UNIFIED</text>
          </g>

          {/* Resolved Outcome 2: Modern Responsive Learning Ecosystems */}
          <g transform="translate(-194, 0)">
            <rect x="0" y="0" width="388" height="28" rx="6" fill="rgba(0, 210, 212, 0.08)" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
            <path d="M 8 14 L 12 18 L 20 10" stroke="#00d2d4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="28" y="18" fill="#ffffff" fontSize="12.5" fontWeight="700">Modern HTML5 & xAPI</text>
            <text x="374" y="18" fill="#00d2d4" fontSize="10.5" fontWeight="900" textAnchor="end">HIGH IMPACT</text>
          </g>

          {/* Resolved Outcome 3: 100% Quality & Governed Scale */}
          <g transform="translate(-194, 34)">
            <rect x="0" y="0" width="388" height="28" rx="6" fill="rgba(56, 189, 248, 0.08)" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" />
            <path d="M 8 14 L 12 18 L 20 10" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="28" y="18" fill="#ffffff" fontSize="12.5" fontWeight="700">100% ISO & WCAG Governed</text>
            <text x="374" y="18" fill="#38bdf8" fontSize="10.5" fontWeight="900" textAnchor="end">VERIFIED</text>
          </g>
        </g>
      </svg>

      <style>{`
        /* Stream Dash Motion */
        @keyframes epgStreamFlowAnim {
          from { stroke-dashoffset: 16; }
          to { stroke-dashoffset: 0; }
        }
        .epg-stream-flow {
          animation: epgStreamFlowAnim 1.4s linear infinite;
        }

        /* Center Engine Rotations */
        @keyframes epgRotateCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes epgRotateCCW {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .epg-rotate-cw {
          transform-origin: 0px 0px;
          animation: epgRotateCW 18s linear infinite;
        }
        .epg-rotate-ccw {
          transform-origin: 0px 0px;
          animation: epgRotateCCW 12s linear infinite;
        }

        /* Pulsing Center */
        @keyframes epgCenterPulseAnim {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        .epg-center-pulse {
          transform-origin: 0px 0px;
          animation: epgCenterPulseAnim 2s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .enterprise-problems-signature-graphic {
            margin-bottom: 1.5rem !important;
            padding: 0 0.5rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .epg-stream-flow, .epg-rotate-cw, .epg-rotate-ccw, .epg-center-pulse {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};


