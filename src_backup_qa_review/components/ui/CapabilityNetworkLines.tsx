import React from 'react';

interface CapabilityNetworkLinesProps {
  className?: string;
  scale?: number;
}

export const CapabilityNetworkLines: React.FC<CapabilityNetworkLinesProps> = ({ 
  className = '',
  scale = 1.0
}) => {
  return (
    <div 
      className={`capability-network-canvas ${className}`}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end'
      }}
      aria-hidden="true"
    >
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '-2%',
        transform: `translateY(-50%) scale(${scale})`,
        transformOrigin: 'right center',
        width: '1100px',
        maxWidth: '100%',
        height: '600px',
        opacity: 0.85
      }}>
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1200 650"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="exp-grad-primary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--brand-accent)" stopOpacity="0.8" />
              <stop offset="50%" stopColor="var(--brand-primary)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="exp-grad-subtle" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.1" />
              <stop offset="50%" stopColor="var(--brand-accent)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Central Convergence Orbital Ring */}
          <circle cx="920" cy="320" r="180" stroke="var(--border-accent)" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="920" cy="320" r="110" stroke="rgba(0, 69, 147, 0.35)" strokeWidth="1.2" />
          <circle cx="920" cy="320" r="45" fill="var(--border-accent)" stroke="var(--brand-accent)" strokeWidth="1.5" />

          {/* 5 Primary Flow Paths converging from left narrative toward central capability hub */}
          {/* Pathway 1: eLearning & LXD */}
          <path
            d="M 120,120 C 380,120 620,180 875,320"
            stroke="url(#exp-grad-primary)"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            className="flow-line-animated"
          />
          <circle cx="120" cy="120" r="5" fill="#00d2d4" />
          <circle cx="480" cy="145" r="3.5" fill="#004593" />

          {/* Pathway 2: Software Engineering */}
          <path
            d="M 80,230 C 340,230 640,260 875,320"
            stroke="#004593"
            strokeWidth="1.8"
            opacity="0.6"
          />
          <circle cx="80" cy="230" r="5" fill="#004593" />
          <circle cx="520" cy="245" r="4" fill="#00d2d4" />

          {/* Pathway 3: Central Delivery Core Axis */}
          <path
            d="M 60,340 L 450,340 C 660,340 760,320 875,320"
            stroke="#00d2d4"
            strokeWidth="2"
            opacity="0.75"
          />
          <circle cx="60" cy="340" r="6" fill="#00d2d4" />

          {/* Pathway 4: Multimedia & 3D */}
          <path
            d="M 100,450 C 360,450 640,400 875,320"
            stroke="url(#exp-grad-primary)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            className="flow-line-animated"
          />
          <circle cx="100" cy="450" r="5" fill="var(--brand-primary)" />
          <circle cx="500" cy="425" r="4" fill="var(--brand-accent)" />

          {/* Pathway 5: QA & Quality Engineering */}
          <path
            d="M 140,560 C 400,560 650,480 875,320"
            stroke="var(--brand-accent)"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <circle cx="140" cy="560" r="5" fill="var(--brand-accent)" />

          {/* Vertical Cross-Discipline Sync Columns */}
          <line x1="480" y1="145" x2="500" y2="425" stroke="var(--border-accent)" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.5" />
          <line x1="680" y1="210" x2="680" y2="460" stroke="rgba(0, 69, 147, 0.2)" strokeWidth="1" strokeDasharray="4 4" />

          {/* Central Core Focal Center */}
          <circle cx="920" cy="320" r="8" fill="var(--brand-accent)" />
        </svg>
      </div>
    </div>
  );
};

