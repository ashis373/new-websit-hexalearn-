import React from 'react';

interface LearningTechnologyModernizationGraphicProps {
  className?: string;
}

/**
 * LearningTechnologyModernizationGraphic
 * 
 * Section-specific technical line graphic for Transformation Case 02:
 * "Rigid Learning Management Systems"
 * 
 * Visual Metaphor:
 * Legacy / Off-The-Shelf LMS → Integration & SCORM & xAPI Layer → HR / SSO / CRM Enterprise Bridges → Modernized Learning Ecosystem
 * 
 * Distinct Semantic Identity:
 * Stepped orthogonal modernisation trace with discrete enterprise integration hubs.
 * Visually distinct from Hero Signal, Delivery Wave, IP Architecture Trace, and CTA Convergence.
 */
export const LearningTechnologyModernizationGraphic: React.FC<LearningTechnologyModernizationGraphicProps> = ({ 
  className = '' 
}) => {
  return (
    <div
      className={`learning-tech-modernization-graphic-container ${className}`}
      style={{
        position: 'absolute',
        top: '20%',
        right: '4%',
        width: '40%',
        maxWidth: '380px',
        height: '65%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.65
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 380 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Legacy to Modern Gradient Path */}
          <linearGradient id="modTraceGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.2" />
            <stop offset="45%" stopColor="var(--brand-accent)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--brand-accent-vibrant)" stopOpacity="0.4" />
          </linearGradient>

          {/* Integration Bus Gradient */}
          <linearGradient id="modBusGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.3" />
          </linearGradient>

          {/* Restrained Glow Filter */}
          <filter id="modNodeGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ========================================================================= */}
        {/* ORTHOGONAL INTEGRATION PATHWAYS (Legacy LMS -> Custom Integration Hubs)    */}
        {/* ========================================================================= */}

        {/* Path 1: Primary Modernization Pathway (Legacy LMS -> API Integration Gateway -> Modern Ecosystem) */}
        <path
          d="M 20 40 L 120 40 L 120 120 L 260 120 L 260 210 L 360 210"
          stroke="url(#modTraceGrad1)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d="M 20 40 L 120 40 L 120 120 L 260 120 L 260 210 L 360 210"
          stroke="url(#modTraceGrad1)"
          strokeWidth="0.8"
          fill="none"
          filter="url(#modNodeGlow)"
        />

        {/* Path 2: SCORM & xAPI Telemetry Bus */}
        <path
          d="M 120 40 L 120 200 L 200 200"
          stroke="url(#modBusGrad)"
          strokeWidth="0.9"
          strokeDasharray="2 3"
          fill="none"
        />

        {/* Path 3: HR systems / SSO / Enterprise Systems Interconnect */}
        <path
          d="M 260 60 L 260 120 M 200 120 L 340 120"
          stroke="var(--brand-accent)"
          strokeOpacity="0.4"
          strokeWidth="0.8"
          fill="none"
        />

        {/* ========================================================================= */}
        {/* SYSTEM INTEGRATION JUNCTION NODES & MICRO LABELS                           */}
        {/* ========================================================================= */}

        {/* Node 1: Legacy LMS Entry Ingress (x: 20, y: 40) */}
        <circle cx="20" cy="40" r="3" fill="var(--brand-primary)" stroke="var(--brand-accent)" strokeWidth="0.8" />

        {/* Node 2: API Gateway Core (x: 120, y: 120) */}
        <circle cx="120" cy="120" r="4.5" fill="var(--brand-accent)" filter="url(#modNodeGlow)" />
        <circle cx="120" cy="120" r="8.5" stroke="var(--brand-accent)" strokeWidth="0.6" opacity="0.4" />
        <text x="128" y="112" fill="var(--brand-accent)" fillOpacity="0.8" fontSize="8" fontFamily="monospace" fontWeight="700">API</text>

        {/* Node 3: SCORM & xAPI Integration Hub (x: 120, y: 200) */}
        <circle cx="120" cy="200" r="3.5" fill="var(--brand-accent-vibrant)" filter="url(#modNodeGlow)" />
        <text x="128" y="196" fill="rgba(255, 255, 255, 0.6)" fontSize="7.5" fontFamily="monospace">xAPI</text>

        {/* Node 4: HR / SSO Bridge (x: 260, y: 60) */}
        <circle cx="260" cy="60" r="3" fill="var(--brand-primary)" stroke="var(--brand-accent)" strokeWidth="0.8" />
        <text x="268" y="64" fill="rgba(255, 255, 255, 0.6)" fontSize="7.5" fontFamily="monospace">HR/SSO</text>

        {/* Node 5: Enterprise Systems Hub (x: 260, y: 120) */}
        <rect x="254" y="114" width="12" height="12" stroke="var(--brand-accent)" strokeWidth="0.8" fill="none" opacity="0.6" />
        <circle cx="260" cy="120" r="3" fill="#ffffff" />

        {/* Node 6: Modernized Learning Ecosystem Terminal (x: 360, y: 210) */}
        <circle cx="360" cy="210" r="4" fill="var(--brand-accent)" filter="url(#modNodeGlow)" />
        <circle cx="360" cy="210" r="8" stroke="var(--brand-accent)" strokeWidth="0.7" opacity="0.35" />

        {/* ========================================================================= */}
        {/* SLOW TRAVELING INTEGRATION SIGNAL (11s Period)                             */}
        {/* ========================================================================= */}

        <circle r="2.2" fill="#ffffff" filter="url(#modNodeGlow)" className="mod-signal-particle">
          <animateMotion
            path="M 20 40 L 120 40 L 120 120 L 260 120 L 260 210 L 360 210"
            dur="11s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>

      <style>{`
        @media (max-width: 992px) {
          .learning-tech-modernization-graphic-container {
            display: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .mod-signal-particle animateMotion {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
