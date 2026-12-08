import React from 'react';

export const LxdPhilosophyDiagram: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`lxd-philosophy-diagram-wrapper ${className}`}
      style={{
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        padding: '1.75rem',
        boxShadow: '0 15px 35px rgba(0, 18, 56, 0.05)'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.25rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          paddingBottom: '0.65rem'
        }}
      >
        <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Human-centered LXD DYNAMICS</span>
        <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--brand-primary, #49A429)', backgroundColor: 'rgba(73, 164, 41, 0.1)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
          COGNITIVE PARITY
        </span>
      </div>

      <svg
        viewBox="0 0 380 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        aria-label="HexaLearn learning experience design philosophy interaction diagram"
        role="img"
      >
        {/* Layer 1: Learner Needs & Cognitive Load (Top) */}
        <g transform="translate(10, 15)">
          <rect width="170" height="46" rx="8" fill="#f0fdf4" stroke="#49A429" strokeWidth="1.2" />
          <text x="12" y="18" fill="#49A429" fontSize="7.5" fontWeight="800">LEARNER CENTRICITY</text>
          <text x="12" y="34" fill="#001238" fontSize="9.5" fontWeight="700">Cognitive scaffolding & roles</text>
        </g>

        {/* Layer 2: Business Objectives (Top Right) */}
        <g transform="translate(200, 15)">
          <rect width="170" height="46" rx="8" fill="#eff6ff" stroke="#004593" strokeWidth="1.2" />
          <text x="12" y="18" fill="#004593" fontSize="7.5" fontWeight="800">ENTERPRISE GOALS</text>
          <text x="12" y="34" fill="#001238" fontSize="9.5" fontWeight="700">SOP compliance & KPIs</text>
        </g>

        {/* Dynamic Intersection Signal Paths */}
        <path d="M 95 61 L 95 90 C 95 105, 170 105, 170 115" stroke="#49A429" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
        <path d="M 285 61 L 285 90 C 285 105, 210 105, 210 115" stroke="#004593" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />

        {/* Center: The Core Interaction & Instructional Strategy Core (Vertically Centered) */}
        <g transform="translate(60, 115)">
          <rect width="260" height="64" rx="10" fill="#001238" stroke="#49A429" strokeWidth="2" />
          <circle cx="24" cy="32" r="8" fill="#67C84A" />
          <path d="M 21 32 L 23.5 34.5 L 27.5 29.5" stroke="#001238" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <text x="42" y="22" fill="#67C84A" fontSize="8" fontWeight="900" letterSpacing="0.06em">INSTRUCTIONAL DESIGN RIGOR</text>
          <text x="42" y="37" fill="#ffffff" fontSize="11" fontWeight="800">What learners do differently</text>
          <text x="42" y="50" fill="#94a3b8" fontSize="8">Scenario decisions · Real consequence feedback</text>
        </g>

        {/* Connecting Paths Down to Enterprise Execution Layer */}
        <path d="M 190 179 L 190 205" stroke="#004593" strokeWidth="1.75" fill="none" />
        <polygon points="186,203 190,210 194,203" fill="#004593" />

        {/* Layer 4: Technology, Accessibility & Telemetry (Bottom) */}
        <g transform="translate(10, 210)">
          <rect width="360" height="42" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="180" y="18" textAnchor="middle" fill="#004593" fontSize="8" fontWeight="800" letterSpacing="0.06em">ENGINEERED FOR SCALE</text>
          <text x="180" y="32" textAnchor="middle" fill="#001238" fontSize="9" fontWeight="700">WCAG, ADA, and 508 compliance · xAPI/SCORM · Global LMS parity</text>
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
          fontSize: '0.72rem',
          color: 'var(--text-muted, #64748b)'
        }}
      >
        <span>Adult learning (Bloom & ADDIE)</span>
        <span style={{ color: 'var(--brand-primary, #49A429)', fontWeight: 700 }}>Zero waste instruction</span>
      </div>
    </div>
  );
};
