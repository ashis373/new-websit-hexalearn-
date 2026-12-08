import React from 'react';

interface EngineeringDepthGraphicProps {
  className?: string;
}

/**
 * EngineeringDepthGraphic
 * 
 * Signature Line Graphic for "Proprietary IP & Engineering Depth" section.
 * Visual concept: Engineering Architecture / System Trace.
 * Orthogonal, branching technical traces with restrained cyan nodes and subtle traveling signals.
 * Visually distinct from the flowing organic journey wave of Integrated Delivery.
 */
export const EngineeringDepthGraphic: React.FC<EngineeringDepthGraphicProps> = ({ className = '' }) => {
  return (
    <div
      className={`engineering-depth-graphic-container ${className}`}
      style={{
        position: 'absolute',
        top: '8%',
        right: '2%',
        width: '42%',
        maxWidth: '540px',
        height: '80%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.65
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 540 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Engineering Cyan Linear Trace Gradient */}
          <linearGradient id="engTraceGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.1" />
            <stop offset="40%" stopColor="var(--brand-accent)" stopOpacity="0.6" />
            <stop offset="80%" stopColor="var(--brand-accent-vibrant)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="engTraceGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0.5" />
            <stop offset="60%" stopColor="var(--brand-primary)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.05" />
          </linearGradient>

          {/* Restrained Cyan Glow Filter */}
          <filter id="engNodeGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ========================================================================= */}
        {/* ORTHOGONAL SYSTEM TRACE PATHS (Architecture & Proprietary Engine Metaphor) */}
        {/* ========================================================================= */}

        {/* Primary Bus Trace: Left to Right with Step Step-Down */}
        <path
          d="M 20 60 L 210 60 L 210 160 L 480 160"
          stroke="url(#engTraceGrad1)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          fill="none"
        />
        <path
          d="M 20 60 L 210 60 L 210 160 L 480 160"
          stroke="url(#engTraceGrad1)"
          strokeWidth="0.8"
          fill="none"
          filter="url(#engNodeGlow)"
        />

        {/* Secondary Branch Trace: Vertical Spine with Lateral Extensions */}
        <path
          d="M 340 30 L 340 280 L 140 280 L 140 340 L 500 340"
          stroke="url(#engTraceGrad2)"
          strokeWidth="1"
          strokeDasharray="2 3"
          fill="none"
        />

        {/* Auxiliary Connector: Platform Interconnect Trace */}
        <path
          d="M 100 160 L 210 160 M 340 160 L 340 220 L 460 220"
          stroke="var(--brand-accent)"
          strokeOpacity="0.35"
          strokeWidth="0.9"
          fill="none"
        />

        {/* ========================================================================= */}
        {/* SYSTEM ARCHITECTURE NODES (Strategic Geometric Junctions)                */}
        {/* ========================================================================= */}

        {/* Node 1: Main Bus Entry (x: 210, y: 60) */}
        <circle cx="210" cy="60" r="3.5" fill="var(--brand-accent)" filter="url(#engNodeGlow)" />
        <circle cx="210" cy="60" r="7.5" stroke="var(--brand-accent)" strokeWidth="0.7" opacity="0.4" />

        {/* Node 2: Interconnect Core (x: 210, y: 160) */}
        <circle cx="210" cy="160" r="4.5" fill="var(--brand-accent-vibrant)" filter="url(#engNodeGlow)" />
        <rect x="204" y="154" width="12" height="12" stroke="var(--brand-accent)" strokeWidth="0.7" fill="none" opacity="0.5" />

        {/* Node 3: AI / RAG Junction (x: 340, y: 160) */}
        <circle cx="340" cy="160" r="3.5" fill="#ffffff" filter="url(#engNodeGlow)" />
        <circle cx="340" cy="160" r="8" stroke="var(--brand-accent-vibrant)" strokeWidth="0.7" opacity="0.4" />

        {/* Node 4: Data Pipeline Anchor (x: 340, y: 280) */}
        <circle cx="340" cy="280" r="3.5" fill="var(--brand-primary)" stroke="var(--brand-accent)" strokeWidth="1" />

        {/* Node 5: Output Bus Endpoint (x: 480, y: 160) */}
        <circle cx="480" cy="160" r="3" fill="var(--brand-accent)" />
        <circle cx="480" cy="160" r="6" stroke="var(--brand-accent)" strokeWidth="0.6" opacity="0.3" />

        {/* Node 6: Cloud Infrastructure Node (x: 140, y: 280) */}
        <circle cx="140" cy="280" r="3" fill="var(--brand-primary)" stroke="var(--brand-accent)" strokeWidth="0.8" />

        {/* ========================================================================= */}
        {/* RESTING TRAVELING SIGNALS (Slow, 10s & 12s Architectural Motion)          */}
        {/* ========================================================================= */}

        {/* Signal 1: Travels along Primary Bus Trace */}
        <circle r="2.2" fill="#ffffff" filter="url(#engNodeGlow)" className="eng-signal-particle">
          <animateMotion
            path="M 20 60 L 210 60 L 210 160 L 480 160"
            dur="9s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Signal 2: Travels along Secondary Spine Branch */}
        <circle r="1.8" fill="var(--brand-accent)" filter="url(#engNodeGlow)" className="eng-signal-particle">
          <animateMotion
            path="M 340 30 L 340 280 L 140 280 L 140 340 L 500 340"
            dur="12s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      <style>{`
        @media (max-width: 992px) {
          .engineering-depth-graphic-container {
            display: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .eng-signal-particle animateMotion {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
