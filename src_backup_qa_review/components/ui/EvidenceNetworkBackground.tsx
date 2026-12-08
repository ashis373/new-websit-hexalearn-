import React from 'react';

export const EvidenceNetworkBackground: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`evidence-network-bg ${className}`}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.6
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="netLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#004593" stopOpacity="0.12" />
            <stop offset="50%" stopColor="#49A429" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Flow Paths */}
        <path d="M -50 150 C 300 150, 400 350, 750 350 S 1050 200, 1250 200" stroke="url(#netLineGrad)" strokeWidth="1.2" strokeDasharray="6 6" />
        <path d="M -50 450 C 250 450, 450 600, 850 600 S 1100 480, 1250 480" stroke="url(#netLineGrad)" strokeWidth="1.2" />
        <path d="M 200 -50 C 200 250, 500 400, 500 850" stroke="url(#netLineGrad)" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M 950 -50 C 950 300, 750 500, 750 850" stroke="url(#netLineGrad)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Strategic Intersection Nodes */}
        <circle cx="400" cy="350" r="3.5" fill="#49A429" fillOpacity="0.3" />
        <circle cx="750" cy="350" r="3.5" fill="#004593" fillOpacity="0.3" />
        <circle cx="500" cy="600" r="3.5" fill="#00d2d4" fillOpacity="0.3" />
      </svg>
    </div>
  );
};
