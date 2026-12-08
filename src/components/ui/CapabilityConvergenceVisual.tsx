import React from 'react';

interface CapabilityConvergenceVisualProps {
  className?: string;
}

/**
 * CapabilityConvergenceVisual
 * 
 * Bespoke architectural capability convergence visualizer:
 * Conceptual flow: Learning (01) → Technology (02) → Creative (03) → Growth (04) → Quality (05) → Enterprise Outcome (Central Hub)
 * 
 * Features:
 * - 5 synchronized capability streams converging into an active unified enterprise delivery hub
 * - Enterprise-grade clean vector geometry using official HexaLearn design tokens
 * - Micro-pulse beacon indicators and labeled pathway markers
 * - Fully contained, zero overflow, and responsive
 * - Respects prefers-reduced-motion
 */
export const CapabilityConvergenceVisual: React.FC<CapabilityConvergenceVisualProps> = ({
  className = ''
}) => {
  return (
    <div 
      className={`capability-convergence-visual ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '340px',
        maxHeight: '420px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        userSelect: 'none'
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 540 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', maxWidth: '540px' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Subtle Ambient Radial Glow */}
          <radialGradient id="ccvHubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.22" />
            <stop offset="55%" stopColor="var(--brand-primary, #3E8F2A)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* Stream Gradients for the 5 Capabilities */}
          <linearGradient id="ccvGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary, #3E8F2A)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="ccvGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary, #3E8F2A)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--brand-accent-vibrant, #67C84A)" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="ccvGrad3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--brand-accent-vibrant, #67C84A)" stopOpacity="0.35" />
          </linearGradient>

          <linearGradient id="ccvGrad4" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-primary, #3E8F2A)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="ccvGrad5" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.35" />
          </linearGradient>

          {/* Glow Filter */}
          <filter id="ccvGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Hub Backdrop Aura */}
        <circle cx="390" cy="190" r="130" fill="url(#ccvHubGlow)" />

        {/* Outer Concentric Precision Alignment Orbits */}
        <circle cx="390" cy="190" r="105" stroke="var(--brand-primary, #3E8F2A)" strokeWidth="1" strokeDasharray="3 5" opacity="0.25" />
        <circle cx="390" cy="190" r="75" stroke="var(--brand-accent, #49A429)" strokeWidth="1" opacity="0.35" />
        <circle cx="390" cy="190" r="45" stroke="var(--brand-accent-vibrant, #67C84A)" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5" />

        {/* ================================================================= */}
        {/* 5 CONVERGING PATHWAYS FROM DISCIPLINE NODES TO CENTRAL HUB        */}
        {/* ================================================================= */}

        {/* Pathway 01: Learning & LXD (Top Left -> Hub) */}
        <path
          d="M 60 65 C 180 65, 260 140, 390 190"
          stroke="url(#ccvGrad1)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M 60 65 C 180 65, 260 140, 390 190"
          stroke="var(--brand-accent)"
          strokeWidth="1"
          opacity="0.6"
          fill="none"
        />

        {/* Pathway 02: Software Engineering (Mid-High Left -> Hub) */}
        <path
          d="M 40 130 C 160 130, 240 170, 390 190"
          stroke="url(#ccvGrad2)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Pathway 03: Multimedia & 3D (Mid Left -> Hub) */}
        <path
          d="M 30 190 L 390 190"
          stroke="url(#ccvGrad3)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          fill="none"
        />

        {/* Pathway 04: Digital Growth (Mid-Low Left -> Hub) */}
        <path
          d="M 40 250 C 160 250, 240 210, 390 190"
          stroke="url(#ccvGrad4)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Pathway 05: Quality & QA (Bottom Left -> Hub) */}
        <path
          d="M 60 315 C 180 315, 260 240, 390 190"
          stroke="url(#ccvGrad5)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          fill="none"
        />

        {/* ================================================================= */}
        {/* INPUT DISCIPLINE NODES (Left Ingress Boundaries)                  */}
        {/* ================================================================= */}

        {/* Node 01: Learning */}
        <g className="ccv-node">
          <circle cx="60" cy="65" r="16" fill="#ffffff" stroke="var(--brand-primary, #3E8F2A)" strokeWidth="1.5" />
          <circle cx="60" cy="65" r="4" fill="var(--brand-primary, #3E8F2A)" />
          <rect x="85" y="55" width="85" height="20" rx="4" fill="rgba(62, 143, 42, 0.08)" stroke="rgba(62, 143, 42, 0.2)" strokeWidth="0.8" />
          <text x="92" y="69" fill="var(--brand-navy-950, #000c22)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans)">01 · Learning</text>
        </g>

        {/* Node 02: Software */}
        <g className="ccv-node">
          <circle cx="40" cy="130" r="16" fill="#ffffff" stroke="var(--brand-primary, #3E8F2A)" strokeWidth="1.5" />
          <circle cx="40" cy="130" r="4" fill="var(--brand-primary, #3E8F2A)" />
          <rect x="65" y="120" width="85" height="20" rx="4" fill="rgba(62, 143, 42, 0.08)" stroke="rgba(62, 143, 42, 0.2)" strokeWidth="0.8" />
          <text x="72" y="134" fill="var(--brand-navy-950, #000c22)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans)">02 · Software</text>
        </g>

        {/* Node 03: Multimedia */}
        <g className="ccv-node">
          <circle cx="30" cy="190" r="16" fill="#ffffff" stroke="var(--brand-accent, #49A429)" strokeWidth="1.5" />
          <circle cx="30" cy="190" r="4" fill="var(--brand-accent, #49A429)" />
          <rect x="55" y="180" width="85" height="20" rx="4" fill="rgba(73, 164, 41, 0.08)" stroke="rgba(73, 164, 41, 0.2)" strokeWidth="0.8" />
          <text x="62" y="194" fill="var(--brand-navy-950, #000c22)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans)">03 · Creative</text>
        </g>

        {/* Node 04: Digital Growth */}
        <g className="ccv-node">
          <circle cx="40" cy="250" r="16" fill="#ffffff" stroke="var(--brand-primary, #3E8F2A)" strokeWidth="1.5" />
          <circle cx="40" cy="250" r="4" fill="var(--brand-primary, #3E8F2A)" />
          <rect x="65" y="240" width="85" height="20" rx="4" fill="rgba(62, 143, 42, 0.08)" stroke="rgba(62, 143, 42, 0.2)" strokeWidth="0.8" />
          <text x="72" y="254" fill="var(--brand-navy-950, #000c22)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans)">04 · Growth</text>
        </g>

        {/* Node 05: Quality & QA */}
        <g className="ccv-node">
          <circle cx="60" cy="315" r="16" fill="#ffffff" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="60" cy="315" r="4" fill="#10b981" />
          <rect x="85" y="305" width="85" height="20" rx="4" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="0.8" />
          <text x="92" y="319" fill="var(--brand-navy-950, #000c22)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans)">05 · Quality</text>
        </g>

        {/* ================================================================= */}
        {/* CENTRAL DELIVERY HUB (Enterprise Unified Outcome)                */}
        {/* ================================================================= */}
        <g className="ccv-hub">
          {/* Pulsing Outer Shield */}
          <circle cx="390" cy="190" r="32" fill="#ffffff" stroke="var(--brand-accent, #49A429)" strokeWidth="2" filter="url(#ccvGlow)" />
          <circle cx="390" cy="190" r="22" fill="linear-gradient(135deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-accent, #49A429) 100%)" />
          
          {/* Inner Geometric Hexagon Token */}
          <polygon
            points="390,175 403,182 403,198 390,205 377,198 377,182"
            fill="#ffffff"
            opacity="0.95"
          />

          {/* Outcome Badge Banner */}
          <rect x="330" y="235" width="120" height="24" rx="12" fill="#ffffff" stroke="var(--brand-accent, #49A429)" strokeWidth="1" filter="url(#ccvGlow)" />
          <text x="390" y="250" textAnchor="middle" fill="var(--brand-navy-950, #000c22)" fontSize="9" fontWeight="800" letterSpacing="0.04em">
            ENTERPRISE OUTCOME
          </text>
        </g>

        {/* Dynamic Traveling Kinetic Particles */}
        <circle r="2.2" fill="#ffffff" filter="url(#ccvGlow)">
          <animateMotion
            path="M 60 65 C 180 65, 260 140, 390 190"
            dur="6s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="2.2" fill="#ffffff" filter="url(#ccvGlow)">
          <animateMotion
            path="M 40 130 C 160 130, 240 170, 390 190"
            dur="5s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="2.2" fill="#ffffff" filter="url(#ccvGlow)">
          <animateMotion
            path="M 30 190 L 390 190"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="2.2" fill="#ffffff" filter="url(#ccvGlow)">
          <animateMotion
            path="M 40 250 C 160 250, 240 210, 390 190"
            dur="5.5s"
            repeatCount="indefinite"
          />
        </circle>
        <circle r="2.2" fill="#ffffff" filter="url(#ccvGlow)">
          <animateMotion
            path="M 60 315 C 180 315, 260 240, 390 190"
            dur="6.5s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .capability-convergence-visual animateMotion {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
