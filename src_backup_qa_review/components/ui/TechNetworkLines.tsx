import React from 'react';

interface TechNetworkCanvasProps {
  className?: string;
  variant?: 'cyan' | 'blue' | 'light';
  height?: number | string;
  showFlowMotion?: boolean;
}

/**
 * TechNetworkLines
 * Distinctive Foundation-inspired geometric line graphics and connected nodes.
 * Provides subtle technical architecture, precision vectors, directional paths, and knowledge flow motion.
 */
export const TechNetworkLines: React.FC<TechNetworkCanvasProps> = ({
  className = '',
  variant = 'cyan',
  height = '100%',
  showFlowMotion = true
}) => {
  const strokeColor = variant === 'cyan' 
    ? 'var(--border-accent, rgba(0, 210, 212, 0.22))' 
    : variant === 'blue' 
    ? 'rgba(0, 69, 147, 0.18)' 
    : 'rgba(0, 69, 147, 0.08)';

  const activeStroke = variant === 'cyan'
    ? 'var(--brand-accent, rgba(0, 210, 212, 0.45))'
    : variant === 'blue'
    ? 'rgba(0, 69, 147, 0.35)'
    : 'var(--brand-accent, rgba(0, 210, 212, 0.35))';

  const nodeColor = variant === 'cyan'
    ? 'var(--brand-accent)'
    : variant === 'blue'
    ? 'var(--brand-primary)'
    : 'var(--brand-accent-vibrant)';

  return (
    <div 
      className={`tech-network-bg ${className}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ opacity: 0.95 }}
      >
        <defs>
          <linearGradient id={`grad-flow-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={nodeColor} stopOpacity="0.7" />
            <stop offset="50%" stopColor={strokeColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={nodeColor} stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Primary Precision Flow Path (Animated Stroke Dash Flow) */}
        <path
          d="M 80,60 L 340,60 L 460,160 L 860,160 L 980,60 L 1360,60"
          stroke={showFlowMotion ? activeStroke : strokeColor}
          strokeWidth="1.2"
          className={showFlowMotion ? "flow-line-animated" : ""}
          strokeDasharray={showFlowMotion ? "8 12" : "4 4"}
        />

        {/* Secondary Lower Architectural Horizon */}
        <path
          d="M 40,320 L 260,320 L 420,460 L 760,460 L 920,320 L 1400,320"
          stroke={strokeColor}
          strokeWidth="1.2"
        />

        {/* Cross-Section Architectural Connector Columns */}
        <path
          d="M 340,60 L 420,460"
          stroke={strokeColor}
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M 860,160 L 760,460"
          stroke={strokeColor}
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Diagonal Knowledge Flow Trajectory */}
        <path
          d="M 460,160 L 620,290 L 860,160"
          stroke={`url(#grad-flow-${variant})`}
          strokeWidth="1.6"
        />

        {/* Precision Architectural Nodes */}
        <circle cx="80" cy="60" r="3" fill={nodeColor} />
        <circle cx="340" cy="60" r="4" fill={nodeColor} />
        <circle cx="460" cy="160" r="4.5" fill={nodeColor} />
        <circle cx="620" cy="290" r="5.5" fill={nodeColor} className="node-pulsing" />
        <circle cx="860" cy="160" r="4.5" fill={nodeColor} />
        <circle cx="980" cy="60" r="4" fill={nodeColor} />
        <circle cx="1360" cy="60" r="3" fill={nodeColor} />

        <circle cx="260" cy="320" r="3.5" fill={nodeColor} />
        <circle cx="420" cy="460" r="4" fill={nodeColor} />
        <circle cx="760" cy="460" r="4" fill={nodeColor} />
        <circle cx="920" cy="320" r="3.5" fill={nodeColor} />

        {/* Concentric Measurement & Junction Rings */}
        <circle cx="620" cy="290" r="16" stroke={strokeColor} strokeWidth="0.8" strokeDasharray="3 3" />
        <circle cx="620" cy="290" r="8" stroke={strokeColor} strokeWidth="1" className="ring-pulsing" />
        <circle cx="460" cy="160" r="11" stroke={strokeColor} strokeWidth="0.8" />
        <circle cx="860" cy="160" r="11" stroke={strokeColor} strokeWidth="0.8" />
      </svg>
    </div>
  );
};
