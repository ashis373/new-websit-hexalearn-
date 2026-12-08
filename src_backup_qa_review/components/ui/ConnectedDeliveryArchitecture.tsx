import React from 'react';

export const ConnectedDeliveryArchitecture: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`connected-delivery-architecture-wrapper ${className}`}
      style={{
        width: '100%',
        maxWidth: '1080px',
        margin: '0 auto',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '2.5rem',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 30px 80px rgba(0, 0, 0, 0.5)'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '1rem'
        }}
      >
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            5-IN-1 SYNCHRONIZED POD ARCHITECTURE
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginTop: '0.2rem' }}>
            From Fragmented Enterprise Friction to Verified Business Value
          </div>
        </div>
        <div
          style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            color: '#00d2d4',
            backgroundColor: 'rgba(0, 210, 212, 0.12)',
            padding: '0.3rem 0.85rem',
            borderRadius: 'var(--radius-full, 9999px)',
            border: '1px solid rgba(0, 210, 212, 0.3)'
          }}
        >
          1 MSA · ZERO VENDOR FRICTION
        </div>
      </div>

      {/* Synchronized Network SVG Graphic */}
      <svg
        viewBox="0 0 980 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        aria-label="HexaLearn Connected Delivery Model SVG Architecture"
        role="img"
      >
        <defs>
          <linearGradient id="podLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#002d72" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#001438" stopOpacity="0.95" />
          </linearGradient>
          <filter id="glowPillar" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 01. Left Anchor: Enterprise Problem Space */}
        <g transform="translate(20, 115)">
          <rect width="160" height="110" rx="10" fill="url(#pillarGrad)" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1.5" />
          <rect x="12" y="14" width="28" height="28" rx="6" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(255, 255, 255, 0.2)" />
          <text x="26" y="32" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">00</text>
          <text x="48" y="26" fill="#94a3b8" fontSize="8" fontWeight="800" letterSpacing="0.08em">ENTERPRISE INITIATIVE</text>
          <text x="48" y="38" fill="#ffffff" fontSize="11" fontWeight="800">Complex Challenge</text>

          <text x="14" y="66" fill="#cbd5e1" fontSize="8.5">• High-Volume Course Catalog</text>
          <text x="14" y="80" fill="#cbd5e1" fontSize="8.5">• Legacy Software Modernization</text>
          <text x="14" y="94" fill="#cbd5e1" fontSize="8.5">• Stringent ISO / WCAG Audits</text>
        </g>

        {/* Connecting Data Bus Paths from Left to 5 Central Practice Nodes */}
        <path d="M 180 170 C 240 170, 240 38, 300 38" stroke="url(#podLineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M 180 170 C 240 170, 250 102, 300 102" stroke="url(#podLineGrad)" strokeWidth="1.5" />
        <path d="M 180 170 L 300 170" stroke="url(#podLineGrad)" strokeWidth="2.5" />
        <path d="M 180 170 C 240 170, 250 238, 300 238" stroke="url(#podLineGrad)" strokeWidth="1.5" />
        <path d="M 180 170 C 240 170, 240 302, 300 302" stroke="url(#podLineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* 02. Center Synchronized Practice Hub (5 Practices) */}
        {/* Practice 1: Learning Architecture & LXD */}
        <g transform="translate(300, 15)">
          <rect width="360" height="46" rx="8" fill="#001845" stroke="#00d2d4" strokeWidth="1.5" />
          <circle cx="16" cy="23" r="5" fill="#00d2d4" filter="url(#glowPillar)" />
          <text x="32" y="22" fill="#ffffff" fontSize="10.5" fontWeight="800">01 eLearning & LXD</text>
          <text x="32" y="34" fill="#94a3b8" fontSize="8.5">Pedagogical blueprints · Scenario branching · Microlearning</text>
          <text x="320" y="27" fill="#00d2d4" fontSize="8.5" fontWeight="700">8 Services</text>
        </g>

        {/* Practice 2: Software Engineering */}
        <g transform="translate(300, 79)">
          <rect width="360" height="46" rx="8" fill="#001845" stroke="#67C84A" strokeWidth="1.5" />
          <circle cx="16" cy="23" r="5" fill="#67C84A" filter="url(#glowPillar)" />
          <text x="32" y="22" fill="#ffffff" fontSize="10.5" fontWeight="800">02 Software Engineering</text>
          <text x="32" y="34" fill="#94a3b8" fontSize="8.5">Multi-tenant LMS · Custom web/mobile apps · Cloud APIs</text>
          <text x="320" y="27" fill="#67C84A" fontSize="8.5" fontWeight="700">8 Services</text>
        </g>

        {/* Practice 3: Multimedia & Creative */}
        <g transform="translate(300, 147)">
          <rect width="360" height="46" rx="8" fill="#001845" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="16" cy="23" r="5" fill="#38bdf8" filter="url(#glowPillar)" />
          <text x="32" y="22" fill="#ffffff" fontSize="10.5" fontWeight="800">03 Multimedia & 3D Visuals</text>
          <text x="32" y="34" fill="#94a3b8" fontSize="8.5">3D industrial animations · UI/UX prototyping · Video FX</text>
          <text x="320" y="27" fill="#38bdf8" fontSize="8.5" fontWeight="700">4 Services</text>
        </g>

        {/* Practice 4: Digital Marketing & Growth */}
        <g transform="translate(300, 215)">
          <rect width="360" height="46" rx="8" fill="#001845" stroke="#ffcd26" strokeWidth="1.5" />
          <circle cx="16" cy="23" r="5" fill="#ffcd26" />
          <text x="32" y="22" fill="#ffffff" fontSize="10.5" fontWeight="800">04 Digital Marketing & Growth</text>
          <text x="32" y="34" fill="#94a3b8" fontSize="8.5">Enterprise SEO · AI Search discovery · Conversion pipelines</text>
          <text x="320" y="27" fill="#ffcd26" fontSize="8.5" fontWeight="700">3 Services</text>
        </g>

        {/* Practice 5: QA & Quality Engineering */}
        <g transform="translate(300, 279)">
          <rect width="360" height="46" rx="8" fill="#001845" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="16" cy="23" r="5" fill="#10b981" filter="url(#glowPillar)" />
          <text x="32" y="22" fill="#ffffff" fontSize="10.5" fontWeight="800">05 QA & Quality Engineering</text>
          <text x="32" y="34" fill="#94a3b8" fontSize="8.5">ISO 9001/27001 · WCAG 2.1 AA audits · Automated regression</text>
          <text x="320" y="27" fill="#10b981" fontSize="8.5" fontWeight="700">5 Services</text>
        </g>

        {/* Convergence Paths: 5 Practices -> Single Synchronized Outcome */}
        <path d="M 660 38 C 720 38, 720 170, 780 170" stroke="url(#podLineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M 660 102 C 710 102, 720 170, 780 170" stroke="url(#podLineGrad)" strokeWidth="1.5" />
        <path d="M 660 170 L 780 170" stroke="url(#podLineGrad)" strokeWidth="2.5" />
        <path d="M 660 238 C 710 238, 720 170, 780 170" stroke="url(#podLineGrad)" strokeWidth="1.5" />
        <path d="M 660 302 C 720 302, 720 170, 780 170" stroke="url(#podLineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* 03. Right Anchor: Verified Enterprise Outcome */}
        <g transform="translate(780, 115)">
          <rect width="180" height="110" rx="10" fill="url(#pillarGrad)" stroke="#67C84A" strokeWidth="2" filter="url(#glowPillar)" />
          <text x="90" y="28" textAnchor="middle" fill="#67C84A" fontSize="8.5" fontWeight="900" letterSpacing="0.08em">VERIFIED BUSINESS PROOF</text>
          <text x="90" y="44" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800">Measurable Impact</text>

          <text x="18" y="70" fill="#cbd5e1" fontSize="8.5">• 100% Milestone Compliance</text>
          <text x="18" y="85" fill="#cbd5e1" fontSize="8.5">• Zero Architecture Defects</text>
          <text x="18" y="100" fill="#67C84A" fontSize="8.5" fontWeight="700">• Audited Client ROI</text>
        </g>
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          fontSize: '0.8rem',
          color: 'rgba(255, 255, 255, 0.7)'
        }}
      >
        <span>Synchronized Cadence across 28 Priority Enterprise Services</span>
        <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)', fontWeight: 800 }}>Guaranteed Executive Governance</span>
      </div>
    </div>
  );
};
