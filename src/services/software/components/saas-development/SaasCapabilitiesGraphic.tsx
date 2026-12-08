import React from 'react';

interface SaasCapabilitiesGraphicProps {
  activeCapability: number;
  onSelectCapability?: (index: number) => void;
  className?: string;
}

export const SaasCapabilitiesGraphic: React.FC<SaasCapabilitiesGraphicProps> = ({
  activeCapability,
  onSelectCapability,
  className = ''
}) => {
  return (
    <div
      className={`saas-capabilities-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '680px',
        margin: '0 auto',
        userSelect: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      <style>{`
        @keyframes scFlowPulse {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes scCoreGlow {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes scRingRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes scLiveBeacon {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.4); opacity: 1; }
        }
        .sc-beam-stream {
          stroke-dasharray: 4 8;
          animation: scFlowPulse 1.8s linear infinite;
        }
        .sc-fast-beam {
          stroke-dasharray: 3 6;
          animation: scFlowPulse 1.2s linear infinite;
        }
        /* Completely stable hover with zero jerk */
        .sc-visual-node {
          cursor: pointer;
        }
        .sc-visual-node .sc-halo {
          transition: stroke 0.25s ease, opacity 0.25s ease, fill 0.25s ease;
        }
        .sc-visual-node:hover .sc-halo {
          stroke: #67C84A !important;
          stroke-width: 2px !important;
          opacity: 1 !important;
        }
        .sc-beacon {
          animation: scLiveBeacon 2s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>

      <svg
        viewBox="0 0 620 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 48px rgba(0, 12, 34, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="SaaS Multi-Tenant Architecture Visual Engine"
      >
        <defs>
          {/* Main Background Gradient */}
          <linearGradient id="scMainBg" x1="0" y1="0" x2="620" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00091a" />
            <stop offset="45%" stopColor="#001238" />
            <stop offset="100%" stopColor="#000714" />
          </linearGradient>

          {/* Window Chrome Header Gradient */}
          <linearGradient id="scHeaderBar" x1="0" y1="0" x2="620" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#001842" />
            <stop offset="100%" stopColor="#000d26" />
          </linearGradient>

          {/* Central Hub Core Gradient */}
          <linearGradient id="scCoreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Pod Glass Gradient */}
          <linearGradient id="scPodGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.08)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          {/* Active Pod Green Gradient */}
          <linearGradient id="scActiveGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(62, 143, 42, 0.35)" />
            <stop offset="100%" stopColor="rgba(103, 200, 74, 0.15)" />
          </linearGradient>

          {/* Active Pod Cyan Gradient */}
          <linearGradient id="scActiveCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.35)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0.15)" />
          </linearGradient>

          {/* Vault Disc Gradient */}
          <linearGradient id="scVaultGradA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="scVaultGradB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <linearGradient id="scVaultGradC" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          {/* Telemetry Waveform Gradient */}
          <linearGradient id="scWaveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="scGlowPulse" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="scIntenseGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Canvas Base Background */}
        <rect width="620" height="500" rx="20" fill="url(#scMainBg)" />

        {/* Ambient Radial Colored Glows */}
        <circle cx="310" cy="240" r="160" fill="#00D2D4" opacity="0.08" filter="blur(65px)" />
        <circle cx="120" cy="110" r="120" fill="#3E8F2A" opacity="0.09" filter="blur(55px)" />
        <circle cx="500" cy="380" r="130" fill="#67C84A" opacity="0.08" filter="blur(60px)" />

        {/* Subtle Tech Hexagon Mesh Accents in Background */}
        <g opacity="0.05" stroke="#38bdf8" strokeWidth="1" fill="none">
          <polygon points="310,190 350,215 350,265 310,290 270,265 270,215" />
          <polygon points="310,160 375,198 375,272 310,310 245,272 245,198" />
          <polygon points="310,130 405,185 405,295 310,350 215,295 215,185" />
        </g>

        {/* 2. Top Window Chrome */}
        <rect width="620" height="38" fill="url(#scHeaderBar)" />
        <line x1="0" y1="38" x2="620" y2="38" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

        {/* Window Control Dots */}
        <circle cx="22" cy="19" r="4.5" fill="#EF4444" opacity="0.85" />
        <circle cx="36" cy="19" r="4.5" fill="#F59E0B" opacity="0.85" />
        <circle cx="50" cy="19" r="4.5" fill="#10B981" opacity="0.85" />

        {/* Window Title */}
        <text
          x="72"
          y="23"
          fill="#94a3b8"
          fontSize="11.5"
          fontFamily="var(--font-sans, Inter, sans-serif)"
          fontWeight="600"
          letterSpacing="0.03em"
        >
          HexaLearn SaaS Architecture Fabric
        </text>

        {/* Live Status Pill (Properly aligned with pill container) */}
        <g transform="translate(460, 8)">
          <rect
            width="142"
            height="22"
            rx="11"
            fill="rgba(62, 143, 42, 0.16)"
            stroke="rgba(62, 143, 42, 0.35)"
            strokeWidth="1"
          />
          <circle cx="14" cy="11" r="3.5" fill="#67C84A" className="sc-beacon" />
          <text
            x="24"
            y="11.5"
            fill="#67C84A"
            fontSize="9"
            fontFamily="var(--font-heading, Inter, sans-serif)"
            fontWeight="700"
            letterSpacing="0.04em"
            dominantBaseline="central"
          >
            MULTI-TENANT ACTIVE
          </text>
        </g>

        {/* ======================================================== */}
        {/* 3. TOP TIER: TENANT ORGANIZATIONS (CORRECT ENTERPRISE ICONS) */}
        {/* ======================================================== */}

        {/* Tenant 01: Enterprise Organization */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(0)}
          transform="translate(60, 56)"
        >
          <rect
            className="sc-halo"
            width="130"
            height="44"
            rx="22"
            fill={activeCapability === 0 ? 'url(#scActiveGreen)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 0 ? '1.8' : '1'}
          />
          {/* Corporate Headquarters Tower */}
          <circle cx="22" cy="22" r="12" fill="rgba(62, 143, 42, 0.2)" />
          <rect x="15" y="13" width="14" height="18" rx="2" stroke="#67C84A" strokeWidth="1.3" fill="none" />
          <line x1="18" y1="17" x2="20" y2="17" stroke="#67C84A" strokeWidth="1.2" />
          <line x1="24" y1="17" x2="26" y2="17" stroke="#67C84A" strokeWidth="1.2" />
          <line x1="18" y1="21" x2="20" y2="21" stroke="#67C84A" strokeWidth="1.2" />
          <line x1="24" y1="21" x2="26" y2="21" stroke="#67C84A" strokeWidth="1.2" />
          <rect x="20" y="26" width="4" height="5" fill="#67C84A" />
          <text x="42" y="26" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            Tenant Alpha
          </text>
        </g>

        {/* Tenant 02: Commercial Business Organization */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(0)}
          transform="translate(245, 56)"
        >
          <rect
            className="sc-halo"
            width="130"
            height="44"
            rx="22"
            fill={activeCapability === 0 ? 'url(#scActiveGreen)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 0 ? '1.8' : '1'}
          />
          {/* Commercial Office Building Complex */}
          <circle cx="22" cy="22" r="12" fill="rgba(0, 210, 212, 0.2)" />
          <rect x="13" y="17" width="9" height="14" rx="1.5" stroke="#00D2D4" strokeWidth="1.3" fill="none" />
          <rect x="21" y="13" width="10" height="18" rx="1.5" stroke="#00D2D4" strokeWidth="1.3" fill="none" />
          <line x1="16" y1="21" x2="18" y2="21" stroke="#00D2D4" strokeWidth="1.2" />
          <line x1="24" y1="17" x2="27" y2="17" stroke="#00D2D4" strokeWidth="1.2" />
          <line x1="24" y1="21" x2="27" y2="21" stroke="#00D2D4" strokeWidth="1.2" />
          <text x="42" y="26" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            Tenant Beta
          </text>
        </g>

        {/* Tenant 03: Scale Innovation Organization */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(0)}
          transform="translate(430, 56)"
        >
          <rect
            className="sc-halo"
            width="130"
            height="44"
            rx="22"
            fill={activeCapability === 0 ? 'url(#scActiveGreen)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 0 ? '1.8' : '1'}
          />
          {/* Modern Innovation Hub Building */}
          <circle cx="22" cy="22" r="12" fill="rgba(56, 189, 248, 0.2)" />
          <path d="M14 19 L22 13 L30 19 L30 30 L14 30 Z" stroke="#38BDF8" strokeWidth="1.3" fill="none" />
          <rect x="19" y="21" width="6" height="5" stroke="#38BDF8" strokeWidth="1" fill="none" />
          <rect x="20" y="26" width="4" height="4" fill="#38BDF8" />
          <text x="42" y="26" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            Tenant Gamma
          </text>
        </g>

        {/* Animated Connector Signal Beams into Central Gateway */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5">
          <path d="M125 100 L125 125 Q125 135 145 138 L185 140" fill="none" />
          <path
            d="M125 100 L125 125 Q125 135 145 138 L185 140"
            fill="none"
            stroke="#67C84A"
            strokeWidth="1.8"
            className="sc-beam-stream"
          />

          <path d="M310 100 L310 138" fill="none" />
          <path
            d="M310 100 L310 138"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="2"
            className="sc-beam-stream"
          />

          <path d="M495 100 L495 125 Q495 135 475 138 L435 140" fill="none" />
          <path
            d="M495 100 L495 125 Q495 135 475 138 L435 140"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.8"
            className="sc-beam-stream"
          />
        </g>

        {/* ======================================================== */}
        {/* 4. REDESIGNED MIDDLE TIER: CRYSTAL-CLEAR MULTI-TENANT GATEWAY & CORE SERVICES */}
        {/* ======================================================== */}

        {/* Multi-Tenant Router & API Gateway Bar */}
        <g transform="translate(115, 132)">
          <rect
            width="390"
            height="38"
            rx="12"
            fill="rgba(0, 24, 64, 0.85)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.4"
          />
          <circle cx="20" cy="19" r="6" fill="rgba(0, 210, 212, 0.25)" />
          <circle cx="20" cy="19" r="3" fill="#00D2D4" className="sc-beacon" />
          <text
            x="36"
            y="19"
            fill="#ffffff"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-heading, Inter, sans-serif)"
            dominantBaseline="central"
          >
            Multi-Tenant Router &amp; API Gateway
          </text>
          <rect x="298" y="10" width="80" height="18" rx="9" fill="rgba(62, 143, 42, 0.2)" stroke="#67C84A" strokeWidth="0.8" />
          <text
            x="338"
            y="19"
            fill="#67C84A"
            fontSize="8.5"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="central"
          >
            ACTIVE ROUTING
          </text>
        </g>

        {/* Connector Traces down from Gateway to 4 Core Services */}
        <line x1="165" y1="170" x2="95" y2="200" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="260" y1="170" x2="230" y2="200" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="360" y1="170" x2="390" y2="200" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="455" y1="170" x2="525" y2="200" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* The 4 Core Platform Services in a Clear, Intuitive Grid */}
        {/* Core Service 1: Identity & SSO */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(2)}
          transform="translate(35, 200)"
        >
          <rect
            className="sc-halo"
            width="125"
            height="62"
            rx="10"
            fill={activeCapability === 2 ? 'url(#scActiveCyan)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 2 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 2 ? '1.8' : '1'}
          />
          <circle cx="24" cy="22" r="11" fill="rgba(0, 210, 212, 0.2)" />
          <path d="M24 16l4 2v3c0 2.5-1.5 4.5-4 5.5-2.5-1-4-3-4-5.5v-3l4-2z" stroke="#00D2D4" strokeWidth="1.2" fill="none" />
          <text x="42" y="24" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            Identity &amp; SSO
          </text>
          <text x="14" y="48" fill="#94a3b8" fontSize="8.5" fontWeight="500">
            SAML, OIDC &amp; RBAC
          </text>
        </g>

        {/* Core Service 2: Subscription & Billing */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(1)}
          transform="translate(170, 200)"
        >
          <rect
            className="sc-halo"
            width="125"
            height="62"
            rx="10"
            fill={activeCapability === 1 ? 'url(#scActiveGreen)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 1 ? '#67C84A' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 1 ? '1.8' : '1'}
          />
          <circle cx="24" cy="22" r="11" fill="rgba(62, 143, 42, 0.2)" />
          <rect x="17" y="16" width="14" height="11" rx="2" stroke="#67C84A" strokeWidth="1.2" fill="none" />
          <line x1="17" y1="20" x2="31" y2="20" stroke="#67C84A" strokeWidth="1" />
          <text x="42" y="24" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            Billing Engine
          </text>
          <text x="14" y="48" fill="#94a3b8" fontSize="8.5" fontWeight="500">
            Recurring &amp; Tiering
          </text>
        </g>

        {/* Core Service 3: API Mesh & Integrations */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(3)}
          transform="translate(305, 200)"
        >
          <rect
            className="sc-halo"
            width="125"
            height="62"
            rx="10"
            fill={activeCapability === 3 ? 'url(#scActiveCyan)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 3 ? '#38BDF8' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 3 ? '1.8' : '1'}
          />
          <circle cx="24" cy="22" r="11" fill="rgba(56, 189, 248, 0.2)" />
          <path d="M20 18l-3 4 3 4M28 18l3 4-3 4" stroke="#38BDF8" strokeWidth="1.2" strokeLinecap="round" />
          <text x="42" y="24" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            API Mesh
          </text>
          <text x="14" y="48" fill="#94a3b8" fontSize="8.5" fontWeight="500">
            REST &amp; Webhooks
          </text>
        </g>

        {/* Core Service 4: Elastic Cloud & Scaling */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(4)}
          transform="translate(440, 200)"
        >
          <rect
            className="sc-halo"
            width="125"
            height="62"
            rx="10"
            fill={activeCapability === 4 ? 'url(#scActiveGreen)' : 'url(#scPodGrad)'}
            stroke={activeCapability === 4 ? '#67C84A' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeCapability === 4 ? '1.8' : '1'}
          />
          <circle cx="24" cy="22" r="11" fill="rgba(62, 143, 42, 0.2)" />
          <path d="M18 25h12a3 3 0 000-6 4 4 0 00-7.8-.5A2.5 2.5 0 0018 25z" stroke="#67C84A" strokeWidth="1.2" fill="none" />
          <text x="42" y="24" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            Elastic Cloud
          </text>
          <text x="14" y="48" fill="#94a3b8" fontSize="8.5" fontWeight="500">
            Compute &amp; Caching
          </text>
        </g>

        {/* Beams down from Core Services to Isolated Vaults */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5">
          <path d="M145 262 L145 320 Q145 340 145 360" fill="none" />
          <path d="M145 262 L145 320 Q145 340 145 360" fill="none" stroke="#67C84A" strokeWidth="1.8" className="sc-beam-stream" />

          <path d="M310 262 L310 360" fill="none" />
          <path d="M310 262 L310 360" fill="none" stroke="#00D2D4" strokeWidth="2" className="sc-beam-stream" />

          <path d="M475 262 L475 320 Q475 340 475 360" fill="none" />
          <path d="M475 262 L475 320 Q475 340 475 360" fill="none" stroke="#38BDF8" strokeWidth="1.8" className="sc-beam-stream" />
        </g>

        {/* VAULT 01: Tenant Alpha Isolated DB (Green) */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(0)}
          transform="translate(105, 360)"
        >
          {/* Cylinder Top Ellipse */}
          <ellipse cx="40" cy="12" rx="36" ry="10" fill="rgba(62, 143, 42, 0.3)" stroke="#67C84A" strokeWidth="1.4" />
          {/* Cylinder Body */}
          <path
            d="M4 12 v26 c0 6 16 10 36 10 s36 -4 36 -10 v-26"
            fill="rgba(0, 18, 56, 0.85)"
            stroke={activeCapability === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth="1.4"
          />
          {/* Mid Data Ring */}
          <path d="M4 25 c0 6 16 10 36 10 s36 -4 36 -10" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" fill="none" />
          {/* Bottom Ellipse */}
          <ellipse cx="40" cy="38" rx="36" ry="10" fill="none" stroke="#67C84A" strokeWidth="1.4" />
          <circle cx="40" cy="25" r="2.5" fill="#67C84A" />
          <text x="40" y="62" fill="#cbd5e1" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="var(--font-heading, Inter, sans-serif)">
            Vault Alpha
          </text>
        </g>

        {/* VAULT 02: Tenant Beta RLS Partition (Cyan) */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(0)}
          transform="translate(270, 360)"
        >
          {/* Cylinder Top Ellipse */}
          <ellipse cx="40" cy="12" rx="36" ry="10" fill="rgba(0, 210, 212, 0.3)" stroke="#00D2D4" strokeWidth="1.4" />
          {/* Cylinder Body */}
          <path
            d="M4 12 v26 c0 6 16 10 36 10 s36 -4 36 -10 v-26"
            fill="rgba(0, 18, 56, 0.85)"
            stroke={activeCapability === 0 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth="1.4"
          />
          {/* Mid Data Ring */}
          <path d="M4 25 c0 6 16 10 36 10 s36 -4 36 -10" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" fill="none" />
          {/* Bottom Ellipse */}
          <ellipse cx="40" cy="38" rx="36" ry="10" fill="none" stroke="#00D2D4" strokeWidth="1.4" />
          <circle cx="40" cy="25" r="2.5" fill="#00D2D4" />
          <text x="40" y="62" fill="#cbd5e1" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="var(--font-heading, Inter, sans-serif)">
            Vault Beta
          </text>
        </g>

        {/* VAULT 03: Tenant Gamma Scale Store (Sky) */}
        <g
          className="sc-visual-node"
          onClick={() => onSelectCapability && onSelectCapability(0)}
          transform="translate(435, 360)"
        >
          {/* Cylinder Top Ellipse */}
          <ellipse cx="40" cy="12" rx="36" ry="10" fill="rgba(56, 189, 248, 0.3)" stroke="#38BDF8" strokeWidth="1.4" />
          {/* Cylinder Body */}
          <path
            d="M4 12 v26 c0 6 16 10 36 10 s36 -4 36 -10 v-26"
            fill="rgba(0, 18, 56, 0.85)"
            stroke={activeCapability === 0 ? '#38BDF8' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth="1.4"
          />
          {/* Mid Data Ring */}
          <path d="M4 25 c0 6 16 10 36 10 s36 -4 36 -10" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" fill="none" />
          {/* Bottom Ellipse */}
          <ellipse cx="40" cy="38" rx="36" ry="10" fill="none" stroke="#38BDF8" strokeWidth="1.4" />
          <circle cx="40" cy="25" r="2.5" fill="#38BDF8" />
          <text x="40" y="62" fill="#cbd5e1" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="var(--font-heading, Inter, sans-serif)">
            Vault Gamma
          </text>
        </g>

        {/* 6. BOTTOM TELEMETRY WAVEFORM STRIP (CLEAN & MINIMAL) */}
        <g transform="translate(40, 442)">
          {/* Ambient Frame */}
          <rect
            width="540"
            height="42"
            rx="12"
            fill="rgba(0, 14, 40, 0.75)"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />

          {/* SLA Metrics on Left */}
          <circle cx="22" cy="21" r="3.5" fill="#67C84A" className="sc-beacon" />
          <text x="34" y="25" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            99.99% Uptime SLA
          </text>

          <text x="175" y="25" fill="#00D2D4" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            &bull; Zero-Trust
          </text>

          <text x="270" y="25" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
            &bull; Sub-40ms P99
          </text>

          {/* Telemetry Wave Line on Right */}
          <path
            d="M370 26 L395 18 L415 24 L435 14 L455 22 L475 16 L500 24 L525 15"
            fill="none"
            stroke="url(#scWaveGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="525" cy="15" r="3" fill="#67C84A" filter="url(#scGlowPulse)" />
        </g>
      </svg>

      {/* Interactive Helper Label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '0.85rem',
          padding: '0 0.5rem',
          fontSize: '0.8rem',
          color: '#64748b'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#3E8F2A' }} />
          Click any architecture node to inspect capability
        </span>
        <span style={{ fontWeight: 700, color: '#001738' }}>
          Pillar {activeCapability + 1} of 5 Active
        </span>
      </div>
    </div>
  );
};
