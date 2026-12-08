import React from 'react';

interface CTAConvergenceGraphicProps {
  className?: string;
}

/**
 * CTAConvergenceGraphic
 * 
 * Signature Line Graphic for the bottom "Contact / Enterprise CTA" section.
 * Visual concept: Signal Convergence / Endpoint.
 * Multiple extremely thin trajectories converging from peripheral origins toward a single focal beacon.
 * Metaphor: "Multiple enterprise needs → One synchronized conversation → One starting point."
 */
export const CTAConvergenceGraphic: React.FC<CTAConvergenceGraphicProps> = ({ className = '' }) => {
  return (
    <div
      className={`cta-convergence-graphic-container ${className}`}
      style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '1240px',
        height: '110px',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.75,
        overflow: 'visible'
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Ingress Gradients: Left and Right paths fading in from deep blue to bright cyan at convergence */}
          <linearGradient id="convergeGradLeft1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0" />
            <stop offset="60%" stopColor="var(--brand-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="convergeGradLeft2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--brand-accent-vibrant)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="convergeGradRight1" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0" />
            <stop offset="60%" stopColor="var(--brand-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="convergeGradRight2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--brand-accent-vibrant)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.7" />
          </linearGradient>

          {/* Beacon Center Pulse Glow */}
          <filter id="beaconGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ========================================================================= */}
        {/* CONVERGING TRAJECTORY PATHS (5 Distinct Streams -> 1 Central Node)        */}
        {/* ========================================================================= */}

        {/* Stream 1: Upper-Left Steep Descent */}
        <path
          d="M 80 0 C 260 60, 480 30, 600 85"
          stroke="url(#convergeGradLeft1)"
          strokeWidth="1.1"
          strokeDasharray="3 3"
          fill="none"
        />

        {/* Stream 2: Mid-Left Shallow Arc */}
        <path
          d="M 180 20 C 340 70, 520 65, 600 85"
          stroke="url(#convergeGradLeft2)"
          strokeWidth="0.9"
          fill="none"
        />

        {/* Stream 3: Direct Center Vertical Spine */}
        <line
          x1="600"
          y1="0"
          x2="600"
          y2="85"
          stroke="var(--brand-accent)"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="2 4"
        />

        {/* Stream 4: Mid-Right Shallow Arc */}
        <path
          d="M 1020 20 C 860 70, 680 65, 600 85"
          stroke="url(#convergeGradRight2)"
          strokeWidth="0.9"
          fill="none"
        />

        {/* Stream 5: Upper-Right Steep Descent */}
        <path
          d="M 1120 0 C 940 60, 720 30, 600 85"
          stroke="url(#convergeGradRight1)"
          strokeWidth="1.1"
          strokeDasharray="3 3"
          fill="none"
        />

        {/* ========================================================================= */}
        {/* CONVERGENCE BEACON (Focal Consultation Entry Point)                       */}
        {/* ========================================================================= */}

        {/* Peripheral Origin Anchor Nodes */}
        <circle cx="80" cy="0" r="2" fill="var(--brand-primary)" opacity="0.6" />
        <circle cx="180" cy="20" r="2.5" fill="var(--brand-accent)" opacity="0.6" />
        <circle cx="1020" cy="20" r="2.5" fill="var(--brand-accent)" opacity="0.6" />
        <circle cx="1120" cy="0" r="2" fill="var(--brand-primary)" opacity="0.6" />

        {/* Central Convergence Hub */}
        <circle cx="600" cy="85" r="5" fill="var(--brand-accent)" filter="url(#beaconGlow)" />
        <circle cx="600" cy="85" r="2.5" fill="#ffffff" />
        <circle cx="600" cy="85" r="11" stroke="var(--brand-accent)" strokeWidth="0.8" opacity="0.45" className="cta-beacon-ring" />

        {/* ========================================================================= */}
        {/* INWARD-TRAVELING SIGNALS (11s & 13s Calm Convergence Particles)           */}
        {/* ========================================================================= */}

        {/* Left Inward Signal */}
        <circle r="2.2" fill="#ffffff" filter="url(#beaconGlow)" className="cta-converge-particle">
          <animateMotion
            path="M 80 0 C 260 60, 480 30, 600 85"
            dur="11s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Right Inward Signal */}
        <circle r="2.2" fill="#ffffff" filter="url(#beaconGlow)" className="cta-converge-particle">
          <animateMotion
            path="M 1120 0 C 940 60, 720 30, 600 85"
            dur="13s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Center Vertical Signal */}
        <circle r="1.6" fill="var(--brand-accent)" filter="url(#beaconGlow)" className="cta-converge-particle">
          <animateMotion
            path="M 600 0 L 600 85"
            dur="8s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      <style>{`
        @media (max-width: 992px) {
          .cta-convergence-graphic-container {
            display: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cta-converge-particle animateMotion {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
