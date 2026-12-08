
import React from 'react';
import { useBusinessFact } from '../../services/businessFacts';

export const ConnectedDeliveryArchitecture: React.FC<{ className?: string }> = ({
  className = ''
}) => {
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  return (
    <div
      className={`connected-delivery-architecture-wrapper ${className}`}
      style={{
        width: '100%',
        maxWidth: '1120px',
        margin: '0 auto',
        backgroundColor: '#000c22',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.35), transparent 75%), radial-gradient(ellipse 60% 40% at 90% 100%, rgba(62, 143, 42, 0.15), transparent 70%)',
        borderRadius: '24px',
        border: '1.5px solid rgba(0, 69, 147, 0.35)',
        padding: 'clamp(1.75rem, 3vw, 2.5rem)',
        boxShadow:
          '0 24px 64px rgba(0, 12, 34, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.06)',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '1.25rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-accent-vibrant, #67C84A)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            5-IN-1 SYNCHRONIZED POD ARCHITECTURE
          </div>

          <div
            style={{
              fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
              fontWeight: 800,
              color: '#ffffff',
              marginTop: '0.3rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            From fragmented enterprise friction to verified business value
          </div>
        </div>

        <div
          style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            color: '#00d2d4',
            backgroundColor: 'rgba(0, 210, 212, 0.12)',
            padding: '0.35rem 0.95rem',
            borderRadius: '9999px',
            border: '1px solid rgba(0, 210, 212, 0.3)',
            letterSpacing: '0.05em'
          }}
        >
          1 MSA · ZERO PARTNER FRICTION
        </div>
      </div>

      {/* ARCHITECTURE SVG */}
      <svg
        viewBox="0 0 1060 370"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block'
        }}
        aria-label="HexaLearn connected delivery model SVG architecture"
        role="img"
      >
        <defs>
          {/* LEFT CONNECTOR GRADIENTS */}
          <linearGradient id="connLeft01" x1="210" y1="185" x2="280" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004593" />
            <stop offset="100%" stopColor="#00d2d4" />
          </linearGradient>

          <linearGradient id="connLeft02" x1="210" y1="185" x2="280" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004593" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="connLeft03" x1="210" y1="185" x2="280" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004593" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>

          <linearGradient id="connLeft04" x1="210" y1="185" x2="280" y2="262" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004593" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>

          <linearGradient id="connLeft05" x1="210" y1="185" x2="280" y2="332" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004593" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>

          {/* RIGHT CONNECTOR GRADIENTS */}
          <linearGradient id="connRight01" x1="720" y1="38" x2="800" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="connRight02" x1="720" y1="108" x2="800" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="connRight03" x1="720" y1="185" x2="800" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="connRight04" x1="720" y1="262" x2="800" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="connRight05" x1="720" y1="332" x2="800" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* PILLAR GRADIENTS */}
          <linearGradient id="pillarLeftGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#001845" />
            <stop offset="100%" stopColor="#000c22" />
          </linearGradient>

          <linearGradient id="pillarRightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#002414" />
            <stop offset="100%" stopColor="#001228" />
          </linearGradient>

          <filter id="glowNode" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* ===================================================== */}
        {/* LEFT ANCHOR - Vertically Centered Within Box */}
        {/* ===================================================== */}
        <g transform="translate(15, 110)">
          <rect
            width="195"
            height="150"
            rx="12"
            fill="url(#pillarLeftGrad)"
            stroke="rgba(0, 180, 216, 0.45)"
            strokeWidth="1.5"
          />

          <text
            x="17"
            y="24"
            fill="#00d2d4"
            fontSize="9.5"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            ENTERPRISE INITIATIVE
          </text>

          <text
            x="17"
            y="43"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
          >
            Complex challenge
          </text>

          <circle cx="21" cy="67" r="3" fill="#00d2d4" />

          <text
            x="31"
            y="71"
            fill="#cbd5e1"
            fontSize="11"
            fontWeight="500"
          >
            High-volume course
          </text>
          <text
            x="31"
            y="83"
            fill="#cbd5e1"
            fontSize="11"
            fontWeight="500"
          >
            catalog
          </text>

          <circle cx="21" cy="99" r="3" fill="#00d2d4" />

          <text
            x="31"
            y="103"
            fill="#cbd5e1"
            fontSize="11"
            fontWeight="500"
          >
            Legacy software
          </text>
          <text
            x="31"
            y="115"
            fill="#cbd5e1"
            fontSize="11"
            fontWeight="500"
          >
            modernization
          </text>

          <circle cx="21" cy="131" r="3" fill="#00d2d4" />

          <text
            x="31"
            y="135"
            fill="#cbd5e1"
            fontSize="11"
            fontWeight="500"
          >
            Quality Assurance
          </text>
        </g>

        {/* LEFT CONNECTORS */}
        <g className="delivery-connectors">
          <path className="flow-line flow-left" d="M 210 185 C 245 185, 245 38, 280 38" stroke="url(#connLeft01)" strokeWidth="1.8" />
          <path className="flow-line flow-left" d="M 210 185 C 245 185, 250 108, 280 108" stroke="url(#connLeft02)" strokeWidth="2" />
          <path className="flow-line flow-left" d="M 210 185 L 280 185" stroke="url(#connLeft03)" strokeWidth="2.5" />
          <path className="flow-line flow-left" d="M 210 185 C 245 185, 250 262, 280 262" stroke="url(#connLeft04)" strokeWidth="2" />
          <path className="flow-line flow-left" d="M 210 185 C 245 185, 245 332, 280 332" stroke="url(#connLeft05)" strokeWidth="1.8" />
        </g>

        <circle cx="210" cy="185" r="4" fill="#00d2d4" filter="url(#glowNode)" className="junction-node" />

        {/* ===================================================== */}
        {/* PRACTICE 1 */}
        {/* ===================================================== */}
        <g transform="translate(280, 12)">
          <rect width="440" height="52" rx="10" fill="rgba(0, 24, 69, 0.85)" stroke="#00d2d4" strokeWidth="1.5" />
          <circle cx="20" cy="26" r="5" fill="#00d2d4" filter="url(#glowNode)" />

          <text x="36" y="24" fill="#ffffff" fontSize="12.5" fontWeight="800">
            01 eLearning & LXD
          </text>
          <text x="36" y="40" fill="#94a3b8" fontSize="10.5">
            Pedagogical blueprints · Scenario branching · Microlearning
          </text>

          <rect x="350" y="14" width="76" height="24" rx="12" fill="rgba(0, 210, 212, 0.15)" stroke="rgba(0, 210, 212, 0.4)" />
          <text x="388" y="30" textAnchor="middle" fill="#00d2d4" fontSize="10.5" fontWeight="800">
            8 services
          </text>
        </g>

        {/* ===================================================== */}
        {/* PRACTICE 2 */}
        {/* ===================================================== */}
        <g transform="translate(280, 82)">
          <rect width="440" height="52" rx="10" fill="rgba(0, 24, 69, 0.85)" stroke="#67C84A" strokeWidth="1.5" />
          <circle cx="20" cy="26" r="5" fill="#67C84A" filter="url(#glowNode)" />

          <text x="36" y="24" fill="#ffffff" fontSize="12.5" fontWeight="800">
            02 Software Engineering
          </text>
          <text x="36" y="40" fill="#94a3b8" fontSize="10.5">
            Multi-tenant LMS · Custom web/mobile apps · Cloud APIs
          </text>

          <rect x="350" y="14" width="76" height="24" rx="12" fill="rgba(103, 200, 74, 0.15)" stroke="rgba(103, 200, 74, 0.4)" />
          <text x="388" y="30" textAnchor="middle" fill="#67C84A" fontSize="10.5" fontWeight="800">
            8 services
          </text>
        </g>

        {/* ===================================================== */}
        {/* PRACTICE 3 */}
        {/* ===================================================== */}
        <g transform="translate(280, 159)">
          <rect width="440" height="52" rx="10" fill="rgba(0, 24, 69, 0.85)" stroke="#3b82f6" strokeWidth="1.5" />
          <circle cx="20" cy="26" r="5" fill="#3b82f6" filter="url(#glowNode)" />

          <text x="36" y="24" fill="#ffffff" fontSize="12.5" fontWeight="800">
            03 Multimedia
          </text>
          <text x="36" y="40" fill="#94a3b8" fontSize="10.5">
            3D industrial animations · UI/UX prototyping · Video FX
          </text>

          <rect x="350" y="14" width="76" height="24" rx="12" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.4)" />
          <text x="388" y="30" textAnchor="middle" fill="#60a5fa" fontSize="10.5" fontWeight="800">
            4 services
          </text>
        </g>

        {/* ===================================================== */}
        {/* PRACTICE 4 */}
        {/* ===================================================== */}
        <g transform="translate(280, 236)">
          <rect width="440" height="52" rx="10" fill="rgba(0, 24, 69, 0.85)" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="20" cy="26" r="5" fill="#f59e0b" filter="url(#glowNode)" />

          <text x="36" y="24" fill="#ffffff" fontSize="12.5" fontWeight="800">
            04 Digital Growth
          </text>
          <text x="36" y="40" fill="#94a3b8" fontSize="10.5">
            Enterprise SEO · AI search discovery · Conversion pipelines
          </text>

          <rect x="350" y="14" width="76" height="24" rx="12" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.4)" />
          <text x="388" y="30" textAnchor="middle" fill="#fbbf24" fontSize="10.5" fontWeight="800">
            3 services
          </text>
        </g>

        {/* ===================================================== */}
        {/* PRACTICE 5 */}
        {/* ===================================================== */}
        <g transform="translate(280, 306)">
          <rect width="440" height="52" rx="10" fill="rgba(0, 24, 69, 0.85)" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="20" cy="26" r="5" fill="#10b981" filter="url(#glowNode)" />

          <text x="36" y="24" fill="#ffffff" fontSize="12.5" fontWeight="800">
            05 Quality Assurance
          </text>
          <text x="36" y="40" fill="#94a3b8" fontSize="10.5">
            {iso9001Fact.display || 'ISO 9001:2015'} · WCAG, ADA, and 508 compliance
          </text>

          <rect x="350" y="14" width="76" height="24" rx="12" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.4)" />
          <text x="388" y="30" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="800">
            5 services
          </text>
        </g>

        {/* ===================================================== */}
        {/* RIGHT CONNECTORS */}
        {/* ===================================================== */}
        <g className="delivery-connectors">
          <path className="flow-line flow-right" d="M 720 38 C 760 38, 760 185, 800 185" stroke="url(#connRight01)" strokeWidth="1.8" />
          <path className="flow-line flow-right" d="M 720 108 C 760 108, 770 185, 800 185" stroke="url(#connRight02)" strokeWidth="2" />
          <path className="flow-line flow-right" d="M 720 185 L 800 185" stroke="url(#connRight03)" strokeWidth="2.5" />
          <path className="flow-line flow-right" d="M 720 262 C 760 262, 770 185, 800 185" stroke="url(#connRight04)" strokeWidth="2" />
          <path className="flow-line flow-right" d="M 720 332 C 760 332, 760 185, 800 185" stroke="url(#connRight05)" strokeWidth="1.8" />
        </g>

        <circle cx="760" cy="185" r="3.5" fill="#3b82f6" filter="url(#glowNode)" className="junction-node" />
        <circle cx="800" cy="185" r="4.5" fill="#67C84A" filter="url(#glowNode)" className="junction-node" />

        {/* ===================================================== */}
        {/* RIGHT ANCHOR */}
        {/* ===================================================== */}
        <g transform="translate(800, 110)">
          <rect
            width="240"
            height="150"
            rx="12"
            fill="url(#pillarRightGrad)"
            stroke="#67C84A"
            strokeWidth="2"
          />

          <text x="20" y="30" fill="#67C84A" fontSize="9.5" fontWeight="800" letterSpacing="0.06em">
            VERIFIED BUSINESS PROOF
          </text>

          <text x="20" y="52" fill="#ffffff" fontSize="13" fontWeight="800">
            Measurable impact
          </text>

          <circle cx="24" cy="78" r="3" fill="#67C84A" />
          <text x="34" y="82" fill="#cbd5e1" fontSize="11" fontWeight="500">
            100% milestone compliance
          </text>

          <circle cx="24" cy="103" r="3" fill="#67C84A" />
          <text x="34" y="107" fill="#cbd5e1" fontSize="11" fontWeight="500">
            Zero architecture defects
          </text>

          <circle cx="24" cy="128" r="3" fill="#67C84A" />
          <text x="34" y="132" fill="#cbd5e1" fontSize="11" fontWeight="500">
            Audited enterprise ROI
          </text>
        </g>
      </svg>

      {/* FOOTER */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '1.75rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          fontSize: '0.85rem',
          color: 'rgba(255, 255, 255, 0.85)',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}
      >
        <span>
          Synchronized cadence across 28 priority enterprise services
        </span>

        <span
          style={{
            color: 'var(--brand-accent-vibrant, #67C84A)',
            fontWeight: 800
          }}
        >
          Guaranteed executive governance
        </span>
      </div>

      {/* ANIMATION */}
      <style>{`
        .connected-delivery-architecture-wrapper .flow-line {
          fill: none;
          stroke-dasharray: 7 9;
          stroke-linecap: round;
          animation: deliveryFlow 3.2s linear infinite;
        }

        .connected-delivery-architecture-wrapper .flow-right {
          animation-direction: reverse;
          animation-duration: 3.8s;
        }

        .connected-delivery-architecture-wrapper .flow-line:nth-child(2n) {
          animation-duration: 4.2s;
        }

        .connected-delivery-architecture-wrapper .junction-node {
          transform-box: fill-box;
          transform-origin: center;
          animation: deliveryNodePulse 2.4s ease-in-out infinite;
        }

        @keyframes deliveryFlow {
          from {
            stroke-dashoffset: 64;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes deliveryNodePulse {
          0%, 100% {
            opacity: .65;
            transform: scale(.85);
          }
          50% {
            opacity: 1;
            transform: scale(1.25);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .connected-delivery-architecture-wrapper .flow-line,
          .connected-delivery-architecture-wrapper .junction-node {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};
