import React from 'react';

export const FeaturedTransformationFlow: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`featured-transformation-flow-wrapper ${className}`}
      style={{
        width: '100%',
        backgroundColor: 'rgba(0, 18, 56, 0.65)',
        borderRadius: 'var(--radius-lg, 12px)',
        border: '1px solid rgba(73, 164, 41, 0.25)',
        padding: '1.5rem',
        backdropFilter: 'blur(12px)'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '1rem',
          fontSize: '0.7rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          flexWrap: 'wrap',
          gap: '0.75rem',
          textAlign: 'center'
        }}
      >
        <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)' }}>
          ENTERPRISE TRANSFORMATION ARCHITECTURE
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.2rem 0.65rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(0, 210, 212, 0.12)',
            border: '1px solid rgba(0, 210, 212, 0.3)',
            color: '#00d2d4',
            fontSize: '0.65rem',
            letterSpacing: '0.06em'
          }}
        >
          SIMULATION & ACCELERATION ENGINE
        </span>
      </div>

      <svg
        viewBox="0 0 380 235"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
        aria-label="Enterprise systems training transformation flow"
        role="img"
      >
        {/* ============================================================= */}
        {/* 01. CONNECTOR PATHS & ARROWS (Solid colors for crisp visibility) */}
        {/* ============================================================= */}

        {/* Path 1 -> 2 */}
        <circle cx="165" cy="37" r="3" fill="#00d2d4" />
        <path
          d="M 165 37 L 208 37"
          stroke="#00d2d4"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="206,33 213,37 206,41" fill="#00d2d4" />

        {/* Path 2 -> 3 */}
        <circle cx="292.5" cy="59" r="3" fill="#67C84A" />
        <path
          d="M 292.5 59 L 292.5 79"
          stroke="#67C84A"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="288.5,77 292.5,84 296.5,77" fill="#67C84A" />

        {/* Path 3 -> 4 */}
        <circle cx="215" cy="107" r="3" fill="#38bdf8" />
        <path
          d="M 215 107 L 172 107"
          stroke="#38bdf8"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="174,103 167,107 174,111" fill="#38bdf8" />

        {/* Path 4 -> 5 */}
        <circle cx="87.5" cy="129" r="3" fill="#67C84A" />
        <path
          d="M 87.5 129 L 87.5 149"
          stroke="#67C84A"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="83.5,147 87.5,154 91.5,147" fill="#67C84A" />

        {/* ============================================================= */}
        {/* 02. STAGE BOXES                                               */}
        {/* ============================================================= */}

        {/* Step 1: Complex Retail Systems (Top Left) */}
        <g transform="translate(10, 15)">
          <rect width="155" height="44" rx="7" fill="#001845" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.2" />
          <text x="12" y="18" fill="#94a3b8" fontSize="7.5" fontWeight="800">STAGE 01 · FRICTION</text>
          <text x="12" y="32" fill="#ffffff" fontSize="8.8" fontWeight="700">Complex retail IT systems</text>
        </g>

        {/* Step 2: Adaptive Learning (Top Right) */}
        <g transform="translate(215, 15)">
          <rect width="155" height="44" rx="7" fill="#002266" stroke="#00d2d4" strokeWidth="1.2" />
          <text x="12" y="18" fill="#00d2d4" fontSize="7.5" fontWeight="800">STAGE 02 · LXD</text>
          <text x="12" y="32" fill="#ffffff" fontSize="8.8" fontWeight="700">Adaptive learning pathways</text>
        </g>

        {/* Step 3: Interactive Simulation (Middle Right) */}
        <g transform="translate(215, 85)">
          <rect width="155" height="44" rx="7" fill="#002266" stroke="#67C84A" strokeWidth="1.2" />
          <text x="12" y="18" fill="#67C84A" fontSize="7.5" fontWeight="800">STAGE 03 · SIMULATION</text>
          <text x="12" y="32" fill="#ffffff" fontSize="8.8" fontWeight="700">Storyline guided practice</text>
        </g>

        {/* Step 4: Tiered Certification (Middle Left) */}
        <g transform="translate(10, 85)">
          <rect width="155" height="44" rx="7" fill="#002266" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="12" y="18" fill="#38bdf8" fontSize="7.5" fontWeight="800">STAGE 04 · GATING</text>
          <text x="12" y="32" fill="#ffffff" fontSize="9.5" fontWeight="700">Bronze · Silver · Gold</text>
        </g>

        {/* Step 5: Verified Business Outcome (Full-width Bottom) */}
        <g transform="translate(10, 155)">
          <rect width="360" height="58" rx="8" fill="#001845" stroke="#67C84A" strokeWidth="2" />
          <circle cx="20" cy="29" r="7" fill="#67C84A" />
          <path d="M 17 29 L 19.5 31.5 L 23.5 26.5" stroke="#001845" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <text x="36" y="23" fill="#67C84A" fontSize="8" fontWeight="900" letterSpacing="0.06em">VERIFIED BUSINESS OUTCOME</text>
          <text x="36" y="38" fill="#ffffff" fontSize="11" fontWeight="800">100% Risk-Free System Readiness</text>
          <text x="36" y="49" fill="#94a3b8" fontSize="8">Zero live production downtime during employee ramp-up</text>
        </g>
      </svg>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '0.85rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          fontSize: '0.72rem',
          color: 'rgba(255, 255, 255, 0.65)'
        }}
      >
        <span>Practices: <strong>eLearning</strong> + <strong>Multimedia</strong> + <strong>QA testing</strong></span>
        <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)', fontWeight: 700 }}>Articulate Storyline</span>
      </div>
    </div>
  );
};
