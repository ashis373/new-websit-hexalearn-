import React from 'react';

export const CaseStudyProofSignal: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`proof-signal-graphic-wrapper ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '460px',
        margin: '0 auto',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '1.75rem',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.4)'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.25rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '0.65rem'
        }}
      >
        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          EVIDENCE SIGNAL ARCHITECTURE
        </span>
        <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#00d2d4', backgroundColor: 'rgba(0, 210, 212, 0.12)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
          VERIFIED ROI
        </span>
      </div>

      <svg
        viewBox="0 0 400 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        aria-label="Enterprise Proof Signal Flow Diagram"
        role="img"
      >
        <defs>
          <linearGradient id="proofGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002d72" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#001438" stopOpacity="0.95" />
          </linearGradient>
          <filter id="glowF" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 01. Left Anchor: Enterprise Challenge */}
        <g transform="translate(15, 110)">
          <rect width="90" height="60" rx="8" fill="url(#cardGrad)" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
          <text x="45" y="26" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="800" letterSpacing="0.06em">CHALLENGE</text>
          <text x="45" y="42" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">Complex Risk</text>
          <text x="45" y="52" textAnchor="middle" fill="#67C84A" fontSize="7.5" fontWeight="600">& Scale Friction</text>
        </g>

        {/* Signal Paths: Challenge -> 5 Connected Practice Nodes */}
        <path d="M 105 140 C 130 140, 135 45, 175 45" stroke="url(#proofGlow)" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M 105 140 C 135 140, 140 92, 175 92" stroke="url(#proofGlow)" strokeWidth="1.5" />
        <path d="M 105 140 L 175 140" stroke="url(#proofGlow)" strokeWidth="2" />
        <path d="M 105 140 C 135 140, 140 188, 175 188" stroke="url(#proofGlow)" strokeWidth="1.5" />
        <path d="M 105 140 C 130 140, 135 235, 175 235" stroke="url(#proofGlow)" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* 02. Center Synchronized Practice Hub */}
        {/* Node 1: Learning / LXD */}
        <g transform="translate(175, 28)">
          <rect width="95" height="34" rx="6" fill="#001a4d" stroke="#00d2d4" strokeWidth="1.2" />
          <circle cx="12" cy="17" r="4" fill="#00d2d4" filter="url(#glowF)" />
          <text x="24" y="16" fill="#ffffff" fontSize="8.5" fontWeight="700">01 LXD Architecture</text>
          <text x="24" y="26" fill="#94a3b8" fontSize="7">Cognitive Scaffolding</text>
        </g>

        {/* Node 2: Software Engineering */}
        <g transform="translate(175, 75)">
          <rect width="95" height="34" rx="6" fill="#001a4d" stroke="#67C84A" strokeWidth="1.2" />
          <circle cx="12" cy="17" r="4" fill="#67C84A" filter="url(#glowF)" />
          <text x="24" y="16" fill="#ffffff" fontSize="8.5" fontWeight="700">02 Custom Software</text>
          <text x="24" y="26" fill="#94a3b8" fontSize="7">Cloud & Multi-Tenant</text>
        </g>

        {/* Node 3: Multimedia / 3D */}
        <g transform="translate(175, 123)">
          <rect width="95" height="34" rx="6" fill="#001a4d" stroke="#38bdf8" strokeWidth="1.2" />
          <circle cx="12" cy="17" r="4" fill="#38bdf8" filter="url(#glowF)" />
          <text x="24" y="16" fill="#ffffff" fontSize="8.5" fontWeight="700">03 3D Multimedia</text>
          <text x="24" y="26" fill="#94a3b8" fontSize="7">Simulations & UX</text>
        </g>

        {/* Node 4: Digital Growth */}
        <g transform="translate(175, 171)">
          <rect width="95" height="34" rx="6" fill="#001a4d" stroke="#ffcd26" strokeWidth="1.2" />
          <circle cx="12" cy="17" r="4" fill="#ffcd26" />
          <text x="24" y="16" fill="#ffffff" fontSize="8.5" fontWeight="700">04 Digital Growth</text>
          <text x="24" y="26" fill="#94a3b8" fontSize="7">AI Discovery & ROI</text>
        </g>

        {/* Node 5: QA & Testing */}
        <g transform="translate(175, 218)">
          <rect width="95" height="34" rx="6" fill="#001a4d" stroke="#10b981" strokeWidth="1.2" />
          <circle cx="12" cy="17" r="4" fill="#10b981" filter="url(#glowF)" />
          <text x="24" y="16" fill="#ffffff" fontSize="8.5" fontWeight="700">05 ISO QA & WCAG</text>
          <text x="24" y="26" fill="#94a3b8" fontSize="7">Zero-Defect Release</text>
        </g>

        {/* Convergence Paths: 5 Nodes -> Enterprise Outcome */}
        <path d="M 270 45 C 295 45, 300 140, 315 140" stroke="url(#proofGlow)" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M 270 92 C 290 92, 295 140, 315 140" stroke="url(#proofGlow)" strokeWidth="1.5" />
        <path d="M 270 140 L 315 140" stroke="url(#proofGlow)" strokeWidth="2" />
        <path d="M 270 188 C 290 188, 295 140, 315 140" stroke="url(#proofGlow)" strokeWidth="1.5" />
        <path d="M 270 235 C 295 235, 300 140, 315 140" stroke="url(#proofGlow)" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* 03. Right Anchor: Verified Enterprise Outcome */}
        <g transform="translate(315, 105)">
          <rect width="75" height="70" rx="8" fill="url(#cardGrad)" stroke="#67C84A" strokeWidth="2" filter="url(#glowF)" />
          <text x="37.5" y="22" textAnchor="middle" fill="#67C84A" fontSize="7.5" fontWeight="900" letterSpacing="0.08em">VERIFIED</text>
          <text x="37.5" y="38" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">OUTCOME</text>
          <text x="37.5" y="52" textAnchor="middle" fill="#00d2d4" fontSize="8" fontWeight="700">100% Impact</text>
          <text x="37.5" y="62" textAnchor="middle" fill="#94a3b8" fontSize="6.5">Zero IP Loss</text>
        </g>
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1rem',
          fontSize: '0.72rem',
          color: 'rgba(255, 255, 255, 0.65)',
          fontWeight: 600
        }}
      >
        <span>Integrated Delivery Engine</span>
        <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)' }}>1 Synchronized Partner</span>
      </div>
    </div>
  );
};
