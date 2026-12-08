import React from 'react';

interface TrustedNetworkLinesProps {
  className?: string;
  variant?: 'blue' | 'light' | 'cyan';
}

/**
 * TrustedNetworkLines
 * Bespoke, subtle architectural line graphic communicating:
 * "72+ Organizations → Connected through HexaLearn → Global Delivery Network"
 * 
 * Features flowing vector trajectories, concentric connection orbits,
 * intelligent branch rays, and soft pulsing delivery nodes.
 */
export const TrustedNetworkLines: React.FC<TrustedNetworkLinesProps> = ({
  className = '',
  variant = 'blue'
}) => {
  const primaryStroke = variant === 'blue' 
    ? 'rgba(0, 69, 147, 0.16)' 
    : 'rgba(73, 164, 41, 0.2)';
    
  const accentStroke = variant === 'blue'
    ? 'rgba(73, 164, 41, 0.35)'
    : 'rgba(0, 69, 147, 0.28)';

  const activeDashColor = '#49A429';

  return (
    <div 
      className={`trusted-network-graphic ${className}`}
      style={{
        position: 'absolute',
        inset: 0,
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
        viewBox="0 0 1200 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.85 }}
      >
        <defs>
          <linearGradient id="trustFlowGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="25%" stopColor="rgba(0, 69, 147, 0.12)" />
            <stop offset="50%" stopColor="rgba(73, 164, 41, 0.4)" />
            <stop offset="75%" stopColor="rgba(0, 69, 147, 0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          <linearGradient id="trustFlowGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="40%" stopColor="rgba(73, 164, 41, 0.25)" />
            <stop offset="70%" stopColor="rgba(0, 69, 147, 0.25)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          <radialGradient id="hubCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(73, 164, 41, 0.25)" />
            <stop offset="60%" stopColor="rgba(0, 69, 147, 0.06)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Central HexaLearn Orchestration Field Ambient Glow */}
        <circle cx="600" cy="240" r="180" fill="url(#hubCenterGlow)" />

        {/* Outer Orbit Geometries Connecting Global Markets */}
        <ellipse cx="600" cy="240" rx="480" ry="170" stroke={primaryStroke} strokeWidth="1" strokeDasharray="6 8" />
        <ellipse cx="600" cy="240" rx="360" ry="120" stroke={accentStroke} strokeWidth="1.2" />
        <ellipse cx="600" cy="240" rx="220" ry="75" stroke={primaryStroke} strokeWidth="1" strokeDasharray="3 5" />

        {/* Continuous Flow Trajectories (Simulating Global Relationships Flow) */}
        <path
          d="M 60,240 C 220,120 400,320 600,240 C 800,160 980,360 1140,240"
          stroke="url(#trustFlowGrad1)"
          strokeWidth="1.5"
        />
        <path
          d="M 60,240 C 220,120 400,320 600,240 C 800,160 980,360 1140,240"
          stroke={activeDashColor}
          strokeWidth="1.2"
          strokeDasharray="6 14"
          className="flow-line-animated"
          opacity="0.65"
        />

        <path
          d="M 120,380 C 300,380 440,160 600,240 C 760,320 900,100 1080,100"
          stroke="url(#trustFlowGrad2)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />

        {/* Radial Connection Vectors Emanating to Enterprise Nodes */}
        {/* Node 1: Top-Left (AWS/Amazon) */}
        <line x1="600" y1="240" x2="200" y2="120" stroke={primaryStroke} strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="200" cy="120" r="3.5" fill="#49A429" />
        <circle cx="200" cy="120" r="8" stroke="rgba(73, 164, 41, 0.3)" strokeWidth="1" />

        {/* Node 2: Top-Right (Wiley/Signify) */}
        <line x1="600" y1="240" x2="1000" y2="120" stroke={primaryStroke} strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="1000" cy="120" r="3.5" fill="#004593" />
        <circle cx="1000" cy="120" r="8" stroke="rgba(0, 69, 147, 0.3)" strokeWidth="1" />

        {/* Node 3: Bottom-Left (Citi/HSBC) */}
        <line x1="600" y1="240" x2="220" y2="360" stroke={primaryStroke} strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="220" cy="360" r="3.5" fill="#004593" />
        <circle cx="220" cy="360" r="8" stroke="rgba(0, 69, 147, 0.3)" strokeWidth="1" />

        {/* Node 4: Bottom-Right (IKEA/L'Oréal) */}
        <line x1="600" y1="240" x2="980" y2="360" stroke={primaryStroke} strokeWidth="1" strokeDasharray="2 4" />
        <circle cx="980" cy="360" r="3.5" fill="#49A429" />
        <circle cx="980" cy="360" r="8" stroke="rgba(73, 164, 41, 0.3)" strokeWidth="1" />

        {/* Central Core Connection Hub */}
        <circle cx="600" cy="240" r="5" fill="#49A429" />
        <circle cx="600" cy="240" r="14" stroke="#49A429" strokeWidth="1.2" opacity="0.75" />
        <circle cx="600" cy="240" r="24" stroke="rgba(0, 69, 147, 0.35)" strokeWidth="1" strokeDasharray="3 4" />
      </svg>
    </div>
  );
};
