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
        padding: '1.75rem',
        boxShadow: '0 12px 30px rgba(0, 18, 56, 0.04)'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.25rem',
          fontSize: '0.72rem',
          fontWeight: 800,
          color: 'var(--brand-blue-600, #004593)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          paddingBottom: '0.65rem'
        }}
      >
        <span>AMAZON ATROPS TRANSFORMATION ARCHITECTURE</span>
        <span style={{ color: 'var(--brand-primary, #49A429)' }}>STORYLINE SIMULATION ENGINE</span>
      </div>

      <svg
        viewBox="0 0 380 235"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
        aria-label="Amazon ATROPS Systems Training Transformation Flow Light Architecture"
        role="img"
      >
        {/* ============================================================= */}
        {/* 01. CONNECTOR PATHS & ARROWS (Rendered with high visibility)  */}
        {/* ============================================================= */}

        {/* Path 1 -> 2: Top Left (165, 37) to Top Right (215, 37) */}
        <circle cx="165" cy="37" r="3" fill="#004593" />
        <path
          d="M 165 37 L 208 37"
          stroke="#004593"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="206,33 213,37 206,41" fill="#004593" />

        {/* Path 2 -> 3: Top Right (292.5, 59) down to Middle Right (292.5, 85) */}
        <circle cx="292.5" cy="59" r="3" fill="#49A429" />
        <path
          d="M 292.5 59 L 292.5 79"
          stroke="#49A429"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="288.5,77 292.5,84 296.5,77" fill="#49A429" />

        {/* Path 3 -> 4: Middle Right (215, 107) left to Middle Left (165, 107) */}
        <circle cx="215" cy="107" r="3" fill="#004593" />
        <path
          d="M 215 107 L 172 107"
          stroke="#004593"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="174,103 167,107 174,111" fill="#004593" />

        {/* Path 4 -> 5: Middle Left (87.5, 129) down to Bottom Block (87.5, 155) */}
        <circle cx="87.5" cy="129" r="3" fill="#49A429" />
        <path
          d="M 87.5 129 L 87.5 149"
          stroke="#49A429"
          strokeWidth="1.75"
          fill="none"
        />
        <polygon points="83.5,147 87.5,154 91.5,147" fill="#49A429" />

        {/* ============================================================= */}
        {/* 02. STAGE BOXES (Clean, crisp enterprise styling)             */}
        {/* ============================================================= */}

        {/* Step 1: Complex Retail Systems (Top Left) */}
        <g transform="translate(10, 15)">
          <rect width="155" height="44" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="12" y="17" fill="#64748b" fontSize="7.5" fontWeight="800">STAGE 01 · FRICTION</text>
          <text x="12" y="32" fill="#001238" fontSize="9.5" fontWeight="700">Complex Retail IT Systems</text>
        </g>

        {/* Step 2: Role-Based Learning (Top Right) */}
        <g transform="translate(215, 15)">
          <rect width="155" height="44" rx="7" fill="#f0fdf4" stroke="#49A429" strokeWidth="1.2" />
          <text x="12" y="17" fill="#49A429" fontSize="7.5" fontWeight="800">STAGE 02 · LXD</text>
          <text x="12" y="32" fill="#001238" fontSize="9.5" fontWeight="700">Role-Based Micro-Paths</text>
        </g>

        {/* Step 3: Interactive Simulation (Middle Right) */}
        <g transform="translate(215, 85)">
          <rect width="155" height="44" rx="7" fill="#eff6ff" stroke="#004593" strokeWidth="1.2" />
          <text x="12" y="17" fill="#004593" fontSize="7.5" fontWeight="800">STAGE 03 · SIMULATION</text>
          <text x="12" y="32" fill="#001238" fontSize="9.5" fontWeight="700">Storyline Guided Practice</text>
        </g>

        {/* Step 4: Tiered Certification (Middle Left) */}
        <g transform="translate(10, 85)">
          <rect width="155" height="44" rx="7" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="12" y="17" fill="#004593" fontSize="7.5" fontWeight="800">STAGE 04 · GATING</text>
          <text x="12" y="32" fill="#001238" fontSize="9.5" fontWeight="700">Bronze · Silver · Gold</text>
        </g>

        {/* Step 5: Verified Business Outcome (Full-width Bottom) */}
        <g transform="translate(10, 155)">
          <rect width="360" height="58" rx="8" fill="#001238" stroke="#49A429" strokeWidth="2" />
          <circle cx="20" cy="29" r="7" fill="#67C84A" />
          <path d="M 17 29 L 19.5 31.5 L 23.5 26.5" stroke="#001238" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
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
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          fontSize: '0.75rem',
          color: 'var(--text-muted, #64748b)'
        }}
      >
        <span>Practices: <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>eLearning</strong> + <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>Multimedia</strong> + <strong style={{ color: 'var(--brand-navy-950, #001238)' }}>QA Testing</strong></span>
        <span style={{ color: 'var(--brand-primary, #49A429)', fontWeight: 700 }}>Articulate Storyline</span>
      </div>
    </div>
  );
};
