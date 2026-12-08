import React from 'react';

export const FeaturedTransformationFlowLight: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`featured-transformation-flow-light ${className}`}
      style={{
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        padding: 'clamp(1rem, 2.5vw, 1.75rem)',
        boxShadow: '0 12px 30px rgba(0, 18, 56, 0.04)',
        boxSizing: 'border-box'
      }}
    >
      <div
        className="featured-flow-header"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '1.25rem',
          fontSize: '0.72rem',
          fontWeight: 800,
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          paddingBottom: '0.75rem',
          flexWrap: 'wrap',
          gap: '0.75rem',
          textAlign: 'center'
        }}
      >
        <span style={{ color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          ENTERPRISE TRANSFORMATION ARCHITECTURE
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.22rem 0.7rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(73, 164, 41, 0.08)',
            border: '1px solid rgba(73, 164, 41, 0.25)',
            color: 'var(--brand-primary, #3E8F2A)',
            fontSize: '0.68rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase'
          }}
        >
          SIMULATION & ACCELERATION ENGINE
        </span>
      </div>

      <svg
        viewBox="0 0 380 295"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: '100%' }}
        aria-label="Enterprise systems training transformation flow architecture"
        role="img"
      >
        {/* ============================================================= */}
        {/* 01. CONNECTOR PATHS & ARROWS (Rendered with high visibility)  */}
        {/* ============================================================= */}

        {/* Path 1 -> 2: Top Left (170, 41) to Top Right (210, 41) */}
        <circle cx="170" cy="41" r="3.5" fill="#004593" />
        <path
          d="M 170 41 L 203 41"
          stroke="#004593"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="201,36.5 209,41 201,45.5" fill="#004593" />

        {/* Path 2 -> 3: Top Right (290, 67) down to Middle Right (290, 105) */}
        <circle cx="290" cy="67" r="3.5" fill="#49A429" />
        <path
          d="M 290 67 L 290 98"
          stroke="#49A429"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="285.5,96 290,104 294.5,96" fill="#49A429" />

        {/* Path 3 -> 4: Middle Right (210, 131) left to Middle Left (170, 131) */}
        <circle cx="210" cy="131" r="3.5" fill="#004593" />
        <path
          d="M 210 131 L 177 131"
          stroke="#004593"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="179,126.5 171,131 179,135.5" fill="#004593" />

        {/* Path 4 -> 5: Middle Left (90, 157) down to Bottom Block (90, 198) */}
        <circle cx="90" cy="157" r="3.5" fill="#49A429" />
        <path
          d="M 90 157 L 90 191"
          stroke="#49A429"
          strokeWidth="2"
          fill="none"
        />
        <polygon points="85.5,189 90,197 94.5,189" fill="#49A429" />

        {/* ============================================================= */}
        {/* 02. STAGE BOXES (Clean, crisp enterprise styling)             */}
        {/* ============================================================= */}

        {/* Step 1: Complex Retail Systems (Top Left) */}
        <g transform="translate(10, 15)">
          <rect width="160" height="52" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
          <text x="12" y="20" fill="#64748b" fontSize="8.5" fontWeight="800" letterSpacing="0.05em">STAGE 01 · FRICTION</text>
          <text x="12" y="38" fill="#001238" fontSize="9.8" fontWeight="700">Complex retail IT systems</text>
        </g>

        {/* Step 2: Adaptive Learning (Top Right) */}
        <g transform="translate(210, 15)">
          <rect width="160" height="52" rx="8" fill="#f0fdf4" stroke="#49A429" strokeWidth="1.4" />
          <text x="12" y="20" fill="#49A429" fontSize="8.5" fontWeight="800" letterSpacing="0.05em">STAGE 02 · LXD</text>
          <text x="12" y="38" fill="#001238" fontSize="9.8" fontWeight="700">Adaptive learning pathways</text>
        </g>

        {/* Step 3: Interactive Simulation (Middle Right) */}
        <g transform="translate(210, 105)">
          <rect width="160" height="52" rx="8" fill="#eff6ff" stroke="#004593" strokeWidth="1.4" />
          <text x="12" y="20" fill="#004593" fontSize="8.5" fontWeight="800" letterSpacing="0.05em">STAGE 03 · SIMULATION</text>
          <text x="12" y="38" fill="#001238" fontSize="9.8" fontWeight="700">Storyline guided practice</text>
        </g>

        {/* Step 4: Tiered Certification (Middle Left) */}
        <g transform="translate(10, 105)">
          <rect width="160" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.4" />
          <text x="12" y="20" fill="#004593" fontSize="8.5" fontWeight="800" letterSpacing="0.05em">STAGE 04 · GATING</text>
          <text x="12" y="38" fill="#001238" fontSize="9.8" fontWeight="700">Bronze · Silver · Gold</text>
        </g>

        {/* Step 5: Verified Business Outcome (Full-width Bottom) */}
        <g transform="translate(10, 198)">
          <rect width="360" height="74" rx="10" fill="#001238" stroke="#49A429" strokeWidth="2" />
          <circle cx="24" cy="37" r="9" fill="#67C84A" />
          <path d="M 20 37 L 23 40 L 28 34" stroke="#001238" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="44" y="26" fill="#67C84A" fontSize="9" fontWeight="900" letterSpacing="0.08em">VERIFIED BUSINESS OUTCOME</text>
          <text x="44" y="45" fill="#ffffff" fontSize="13" fontWeight="800">100% Risk-Free System Readiness</text>
          <text x="44" y="60" fill="#94a3b8" fontSize="9.5" fontWeight="500">Zero live production downtime during employee ramp-up</text>
        </g>
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1rem',
          paddingTop: '0.85rem',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          fontSize: '0.78rem',
          color: 'var(--text-muted, #64748b)'
        }}
      >
        <span>Practices: <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>eLearning</strong> + <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>Multimedia</strong> + <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>QA testing</strong></span>
        <span style={{ color: 'var(--brand-primary, #49A429)', fontWeight: 700 }}>Articulate Storyline</span>
      </div>
    </div>
  );
};
