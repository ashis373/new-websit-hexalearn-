import React from 'react';

interface OperatingModelSvgProps {
  className?: string;
}

/**
 * OperatingModelSvg
 * Bespoke Enterprise Operating Model Architecture for Why HexaLearn.
 * Visualizes: Business Objective (Top) -> Connected Disciplines (Tier) -> Central Quality Governance Spine -> Client Enterprise Outcome (Bottom).
 * Features structured geometric paths, orthogonal bus routing, and directional data packet flows.
 */
export const OperatingModelSvg: React.FC<OperatingModelSvgProps> = ({ className = '' }) => {
  return (
    <div 
      className={`operating-model-svg-canvas ${className}`}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 650"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.9 }}
      >
        <defs>
          <linearGradient id="op-grad-accent" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="var(--brand-cyan-300, #00d2d4)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="op-grad-spine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-primary, #3E8F2A)" stopOpacity="0.3" />
            <stop offset="50%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.75" />
            <stop offset="100%" stopColor="var(--brand-primary, #3E8F2A)" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Top Node: Strategic Business Objective Input */}
        <g transform="translate(850, 80)">
          <rect x="-85" y="-20" width="170" height="40" rx="6" fill="rgba(0, 34, 79, 0.65)" stroke="var(--brand-accent, #49A429)" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4" fill="var(--brand-accent, #49A429)" />
        </g>

        {/* Central Vertical Bus Line */}
        <line x1="850" y1="100" x2="850" y2="180" stroke="var(--brand-accent, #49A429)" strokeWidth="2" strokeDasharray="4 4" />

        {/* Horizontal Distribution Manifold Bar */}
        <line x1="650" y1="180" x2="1050" y2="180" stroke="var(--brand-accent, #49A429)" strokeWidth="2" />
        <circle cx="650" cy="180" r="4" fill="var(--brand-cyan-300, #00d2d4)" />
        <circle cx="850" cy="180" r="5" fill="var(--brand-accent, #49A429)" />
        <circle cx="1050" cy="180" r="4" fill="var(--brand-cyan-300, #00d2d4)" />

        {/* 3 Orthogonal Downward Feeder Trunks */}
        {/* Left: Learning Architecture */}
        <path d="M 650,180 L 650,250 L 730,290" stroke="url(#op-grad-accent)" strokeWidth="1.5" strokeDasharray="6 4" className="flow-line-animated" />
        <rect x="580" y="240" width="140" height="34" rx="4" fill="rgba(0, 12, 34, 0.7)" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1" />
        
        {/* Middle: Software & Cloud Engineering */}
        <path d="M 850,180 L 850,290" stroke="var(--brand-accent, #49A429)" strokeWidth="2" />
        <rect x="780" y="240" width="140" height="34" rx="4" fill="rgba(0, 12, 34, 0.7)" stroke="var(--brand-accent, #49A429)" strokeWidth="1.2" />

        {/* Right: Creative, Multimedia & Growth */}
        <path d="M 1050,180 L 1050,250 L 970,290" stroke="url(#op-grad-accent)" strokeWidth="1.5" strokeDasharray="6 4" className="flow-line-animated" />
        <rect x="980" y="240" width="140" height="34" rx="4" fill="rgba(0, 12, 34, 0.7)" stroke="rgba(73, 164, 41, 0.4)" strokeWidth="1" />

        {/* Central Core Governance Convergence Hub */}
        <g transform="translate(850, 360)">
          <rect x="-130" y="-35" width="260" height="70" rx="8" fill="rgba(0, 20, 56, 0.85)" stroke="url(#op-grad-spine)" strokeWidth="2" />
          <line x1="-120" y1="0" x2="120" y2="0" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="-100" cy="0" r="5" fill="var(--brand-accent, #49A429)" />
          <circle cx="0" cy="0" r="7" fill="var(--brand-accent, #49A429)" />
          <circle cx="100" cy="0" r="5" fill="var(--brand-accent, #49A429)" />
        </g>

        {/* Lower Trunk into Client Enterprise Outcome */}
        <path d="M 850,395 L 850,490" stroke="var(--brand-accent, #49A429)" strokeWidth="2.5" strokeDasharray="6 4" className="flow-line-animated" />

        {/* Bottom Destination Node: Client Enterprise Outcome */}
        <g transform="translate(850, 525)">
          <rect x="-105" y="-25" width="210" height="50" rx="6" fill="rgba(0, 34, 79, 0.7)" stroke="var(--brand-accent, #49A429)" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="5" fill="var(--brand-accent, #49A429)" />
        </g>

        {/* Architectural Grid Background Overlay Vectors */}
        <line x1="450" y1="180" x2="650" y2="180" stroke="rgba(73, 164, 41, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="1050" y1="180" x2="1180" y2="180" stroke="rgba(73, 164, 41, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="500" y1="360" x2="720" y2="360" stroke="rgba(0, 210, 212, 0.18)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="980" y1="360" x2="1180" y2="360" stroke="rgba(0, 210, 212, 0.18)" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
    </div>
  );
};
