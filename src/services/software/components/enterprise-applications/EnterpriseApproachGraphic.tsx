import React from 'react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface EnterpriseApproachGraphicProps {
  activeStage: number;
  onSelectStage?: (index: number) => void;
  className?: string;
}

export const EnterpriseApproachGraphic: React.FC<EnterpriseApproachGraphicProps> = ({
  activeStage,
  onSelectStage,
  className = ''
}) => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <div
      className={`enterprise-approach-graphic-root ${className}`}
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
        @keyframes eaSignalPulse {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes eaBeaconPulse {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        .ea-signal-flow {
          stroke-dasharray: 4 8;
          animation: eaSignalPulse 1.8s linear infinite;
        }
        /* Stable, jerk-free hover styles: absolutely no transform: translateY or layout shifts */
        .ea-interactive-node {
          cursor: pointer;
        }
        .ea-interactive-node .ea-node-bg {
          transition: stroke 0.22s ease, fill 0.22s ease;
        }
        .ea-interactive-node:hover .ea-node-bg {
          stroke: #67C84A !important;
          stroke-width: 1.5px !important;
        }
        .ea-beacon-dot {
          animation: eaBeaconPulse 2s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>

      <svg
        viewBox="0 0 620 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 48px rgba(0, 12, 34, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="Enterprise Engineering Architecture & Delivery Flow"
      >
        <defs>
          {/* Background Gradient */}
          <linearGradient id="eaBgGrad" x1="0" y1="0" x2="620" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000c22" />
            <stop offset="45%" stopColor="#001438" />
            <stop offset="100%" stopColor="#00091a" />
          </linearGradient>

          {/* Window Chrome Header Gradient */}
          <linearGradient id="eaHeaderGrad" x1="0" y1="0" x2="620" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00173d" />
            <stop offset="100%" stopColor="#000e26" />
          </linearGradient>

          {/* Neutral Card Fill */}
          <linearGradient id="eaCardGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.05)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          {/* Active Stage Green Gradient */}
          <linearGradient id="eaActiveGreenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(62, 143, 42, 0.28)" />
            <stop offset="100%" stopColor="rgba(103, 200, 74, 0.12)" />
          </linearGradient>

          {/* Active Stage Cyan Gradient */}
          <linearGradient id="eaActiveCyanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.24)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0.10)" />
          </linearGradient>

          {/* Chart Trend Gradient */}
          <linearGradient id="eaChartGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Chart Area Gradient */}
          <linearGradient id="eaChartFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.32)" />
            <stop offset="100%" stopColor="rgba(0, 210, 212, 0)" />
          </linearGradient>

          {/* Glow Filter */}
          <filter id="eaGreenGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Base Canvas Background */}
        <rect width="620" height="540" rx="20" fill="url(#eaBgGrad)" />

        {/* Subtle Tech Grid Lines */}
        <g opacity="0.07" stroke="#38bdf8" strokeWidth="0.8">
          <line x1="0" y1="100" x2="620" y2="100" strokeDasharray="3 6" />
          <line x1="0" y1="210" x2="620" y2="210" strokeDasharray="3 6" />
          <line x1="0" y1="330" x2="620" y2="330" strokeDasharray="3 6" />
          <line x1="0" y1="440" x2="620" y2="440" strokeDasharray="3 6" />
          <line x1="155" y1="40" x2="155" y2="540" strokeDasharray="3 6" />
          <line x1="310" y1="40" x2="310" y2="540" strokeDasharray="3 6" />
          <line x1="465" y1="40" x2="465" y2="540" strokeDasharray="3 6" />
        </g>

        {/* Ambient Radial Color Accents */}
        <circle cx="310" cy="260" r="150" fill="#3E8F2A" opacity="0.07" filter="blur(55px)" />
        <circle cx="520" cy="440" r="120" fill="#00D2D4" opacity="0.08" filter="blur(50px)" />
        <circle cx="100" cy="120" r="95" fill="#38BDF8" opacity="0.06" filter="blur(40px)" />

        {/* 2. Top Window Chrome */}
        <rect width="620" height="40" fill="url(#eaHeaderGrad)" />
        <line x1="0" y1="40" x2="620" y2="40" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

        {/* Control Dots */}
        <circle cx="22" cy="20" r="4.5" fill="#EF4444" opacity="0.85" />
        <circle cx="36" cy="20" r="4.5" fill="#F59E0B" opacity="0.85" />
        <circle cx="50" cy="20" r="4.5" fill="#10B981" opacity="0.85" />

        {/* Title */}
        <text
          x="68"
          y="24"
          fill="#94a3b8"
          fontSize="11"
          fontFamily="var(--font-sans, Inter, sans-serif)"
          fontWeight="600"
          letterSpacing="0.02em"
        >
          HexaLearn Architecture Engine • Delivery Schematic
        </text>

        {/* ISO Badge Pill (Spaced cleanly from title - Issue 12) */}
        <g transform="translate(456, 8)">
          <rect
            width="148"
            height="22"
            rx="11"
            fill="rgba(62, 143, 42, 0.16)"
            stroke="rgba(62, 143, 42, 0.35)"
            strokeWidth="1"
          />
          <circle cx="12" cy="11" r="3" fill="#67C84A" className="ea-beacon-dot" />
          <text
            x="22"
            y="15"
            fill="#67C84A"
            fontSize="9"
            fontFamily="var(--font-heading, Inter, sans-serif)"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            {iso27001Fact.display || 'ISO/IEC 27001:2022'}
          </text>
        </g>

        {/* 3. TIER 1: ENTERPRISE SOURCES & DISCOVERY (Stage 01 Focus) */}
        <g
          className="ea-interactive-node"
          onClick={() => onSelectStage && onSelectStage(0)}
          transform="translate(20, 56)"
        >
          {/* Section Eyebrow Label */}
          <text
            x="2"
            y="14"
            fill={activeStage === 0 ? '#67C84A' : '#64748b'}
            fontSize="10"
            fontFamily="var(--font-heading, Inter, sans-serif)"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            01. ENTERPRISE SOURCES &amp; DISCOVERY
          </text>

          {/* Node 1: ERP & HR Systems */}
          <g transform="translate(0, 24)">
            <rect
              className="ea-node-bg"
              width="180"
              height="58"
              rx="10"
              fill={activeStage === 0 ? 'url(#eaActiveGreenGrad)' : 'url(#eaCardGrad)'}
              stroke={activeStage === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.1)'}
              strokeWidth={activeStage === 0 ? '1.5' : '1'}
            />
            {/* Database Icon */}
            <circle cx="26" cy="29" r="14" fill="rgba(62, 143, 42, 0.18)" />
            <path
              d="M20 23c0-1.5 2.7-2.5 6-2.5s6 1 6 2.5v12c0 1.5-2.7 2.5-6 2.5s-6-1-6-2.5V23z"
              stroke="#67C84A"
              strokeWidth="1.3"
              fill="none"
            />
            <path d="M20 27c0 1.5 2.7 2.5 6 2.5s6-1 6-2.5" stroke="#67C84A" strokeWidth="1.3" />
            <path d="M20 31c0 1.5 2.7 2.5 6 2.5s6-1 6-2.5" stroke="#67C84A" strokeWidth="1.3" />
            <text x="48" y="27" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              ERP &amp; HR Systems
            </text>
            <text x="48" y="42" fill="#94a3b8" fontSize="9.5" fontWeight="500">
              Legacy data &amp; workflows
            </text>
          </g>

          {/* Node 2: SSO & IAM Identity */}
          <g transform="translate(200, 24)">
            <rect
              className="ea-node-bg"
              width="180"
              height="58"
              rx="10"
              fill={activeStage === 0 ? 'url(#eaActiveGreenGrad)' : 'url(#eaCardGrad)'}
              stroke={activeStage === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.1)'}
              strokeWidth={activeStage === 0 ? '1.5' : '1'}
            />
            {/* Shield Icon */}
            <circle cx="26" cy="29" r="14" fill="rgba(0, 210, 212, 0.18)" />
            <path
              d="M26 21l6 2.5v4.5c0 4-2.5 7.5-6 9-3.5-1.5-6-5-6-9v-4.5l6-2.5z"
              stroke="#00D2D4"
              strokeWidth="1.3"
              fill="none"
            />
            <text x="48" y="27" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              SSO &amp; IAM Identity
            </text>
            <text x="48" y="42" fill="#94a3b8" fontSize="9.5" fontWeight="500">
              SAML 2.0/OIDC zero-trust
            </text>
          </g>

          {/* Node 3: External APIs & Cloud */}
          <g transform="translate(400, 24)">
            <rect
              className="ea-node-bg"
              width="180"
              height="58"
              rx="10"
              fill={activeStage === 0 ? 'url(#eaActiveGreenGrad)' : 'url(#eaCardGrad)'}
              stroke={activeStage === 0 ? '#67C84A' : 'rgba(255, 255, 255, 0.1)'}
              strokeWidth={activeStage === 0 ? '1.5' : '1'}
            />
            {/* Cloud Icon */}
            <circle cx="26" cy="29" r="14" fill="rgba(56, 189, 248, 0.18)" />
            <path
              d="M22 33h9a4 4 0 001-7.8 5 5 0 00-9.6-1.2A3.5 3.5 0 0022 33z"
              stroke="#38BDF8"
              strokeWidth="1.3"
              fill="none"
            />
            <text x="48" y="27" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              External APIs &amp; Cloud
            </text>
            <text x="48" y="42" fill="#94a3b8" fontSize="9.5" fontWeight="500">
              Webhooks &amp; microservices
            </text>
          </g>
        </g>

        {/* Animated Connector Signal Beams (Tier 1 -> Tier 2) */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5">
          {/* Left Flow */}
          <path d="M110 138 L110 160 Q110 166 118 166 L200 166 Q208 166 208 172 L208 182" fill="none" />
          <path
            d="M110 138 L110 160 Q110 166 118 166 L200 166 Q208 166 208 172 L208 182"
            fill="none"
            stroke="#67C84A"
            strokeWidth="1.8"
            className="ea-signal-flow"
          />

          {/* Center Flow */}
          <path d="M310 138 L310 182" fill="none" />
          <path
            d="M310 138 L310 182"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="1.8"
            className="ea-signal-flow"
          />

          {/* Right Flow */}
          <path d="M510 138 L510 160 Q510 166 502 166 L420 166 Q412 166 412 172 L412 182" fill="none" />
          <path
            d="M510 138 L510 160 Q510 166 502 166 L420 166 Q412 166 412 172 L412 182"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.8"
            className="ea-signal-flow"
          />
        </g>

        {/* 4. TIER 2: HEXALEARN CORE ENGINE (Stages 02 & 03 Focus) */}
        <g transform="translate(20, 182)">
          {/* Core Shell Container */}
          <rect
            className="ea-node-bg"
            width="580"
            height="146"
            rx="14"
            fill="rgba(0, 18, 56, 0.78)"
            stroke={activeStage === 1 || activeStage === 2 ? '#00D2D4' : 'rgba(255, 255, 255, 0.12)'}
            strokeWidth={activeStage === 1 || activeStage === 2 ? '1.5' : '1'}
          />

          {/* Core Shell Header Bar */}
          <path
            d="M0 14 C0 6.27 6.27 0 14 0 L566 0 C573.73 0 580 6.27 580 14 L580 28 L0 28 Z"
            fill="rgba(255, 255, 255, 0.04)"
          />
          <text
            x="16"
            y="18"
            fill={activeStage === 1 || activeStage === 2 ? '#00D2D4' : '#94a3b8'}
            fontSize="10"
            fontFamily="var(--font-heading, Inter, sans-serif)"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            02 &amp; 03. HEXALEARN MODULAR CORE PLATFORM • RBAC • APIs • EVENT BUS
          </text>

          {/* Module A: API Gateway & RBAC (Stage 02) */}
          <g
            className="ea-interactive-node"
            onClick={() => onSelectStage && onSelectStage(1)}
            transform="translate(14, 38)"
          >
            <rect
              className="ea-node-bg"
              width="174"
              height="94"
              rx="10"
              fill={activeStage === 1 ? 'url(#eaActiveCyanGrad)' : 'rgba(255, 255, 255, 0.04)'}
              stroke={activeStage === 1 ? '#00D2D4' : 'rgba(255, 255, 255, 0.08)'}
              strokeWidth={activeStage === 1 ? '1.5' : '1'}
            />
            {/* Key / Gateway Icon (Issue 18) */}
            <circle cx="24" cy="26" r="11" fill="rgba(0, 210, 212, 0.18)" />
            <path d="M21 26a3 3 0 106 0 3 3 0 00-6 0zm6 0h4m-1.5 0v2" stroke="#00D2D4" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="42" y="27" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              API Gateway &amp; RBAC
            </text>
            <text x="14" y="52" fill="#cbd5e1" fontSize="9.5" fontWeight="500">
              REST/GraphQL endpoints
            </text>
            <text x="14" y="68" fill="#94a3b8" fontSize="9" fontWeight="500">
              Token auth &amp; rate limiting
            </text>
            <text x="14" y="84" fill="#67C84A" fontSize="9" fontWeight="700">
              • Zero-trust permission gate
            </text>
          </g>

          {/* Module B: Business Engine & Events (Stage 03) */}
          <g
            className="ea-interactive-node"
            onClick={() => onSelectStage && onSelectStage(2)}
            transform="translate(202, 38)"
          >
            <rect
              className="ea-node-bg"
              width="174"
              height="94"
              rx="10"
              fill={activeStage === 2 ? 'url(#eaActiveGreenGrad)' : 'rgba(255, 255, 255, 0.04)'}
              stroke={activeStage === 2 ? '#67C84A' : 'rgba(255, 255, 255, 0.08)'}
              strokeWidth={activeStage === 2 ? '1.5' : '1'}
            />
            {/* Decoupled Event Bus & Circuit Nodes Icon (Issue 18) */}
            <circle cx="24" cy="26" r="11" fill="rgba(62, 143, 42, 0.2)" />
            <circle cx="20" cy="23" r="1.8" fill="#67C84A" />
            <circle cx="28" cy="23" r="1.8" fill="#67C84A" />
            <circle cx="24" cy="30" r="1.8" fill="#67C84A" />
            <path d="M20 23v2.5l4 4.5 4-4.5v-2.5" stroke="#67C84A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="42" y="27" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              Event Bus &amp; Logic
            </text>
            <text x="14" y="52" fill="#cbd5e1" fontSize="9.5" fontWeight="500">
              Decoupled microservices
            </text>
            <text x="14" y="68" fill="#94a3b8" fontSize="9" fontWeight="500">
              Async queue &amp; workers
            </text>
            <text x="14" y="84" fill="#38BDF8" fontSize="9" fontWeight="700">
              • Automated CI/CD verified
            </text>
          </g>

          {/* Module C: Data Pipeline & Storage */}
          <g
            className="ea-interactive-node"
            onClick={() => onSelectStage && onSelectStage(2)}
            transform="translate(390, 38)"
          >
            <rect
              className="ea-node-bg"
              width="176"
              height="94"
              rx="10"
              fill={activeStage === 2 ? 'url(#eaActiveCyanGrad)' : 'rgba(255, 255, 255, 0.04)'}
              stroke={activeStage === 2 ? '#00D2D4' : 'rgba(255, 255, 255, 0.08)'}
              strokeWidth={activeStage === 2 ? '1.5' : '1'}
            />
            {/* Database Layers & Cache Sync Icon (Issue 18) */}
            <circle cx="24" cy="26" r="11" fill="rgba(56, 189, 248, 0.18)" />
            <ellipse cx="24" cy="22" rx="5" ry="1.8" stroke="#38BDF8" strokeWidth="1.2" fill="none" />
            <path d="M19 22v4c0 1 2.2 1.8 5 1.8s5-.8 5-1.8v-4" stroke="#38BDF8" strokeWidth="1.2" fill="none" />
            <path d="M19 26v4c0 1 2.2 1.8 5 1.8s5-.8 5-1.8v-4" stroke="#38BDF8" strokeWidth="1.2" fill="none" />
            <text x="42" y="27" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-heading, Inter, sans-serif)">
              Data Sync &amp; Cache
            </text>
            <text x="14" y="52" fill="#cbd5e1" fontSize="9.5" fontWeight="500">
              PostgreSQL &amp; Redis layers
            </text>
            <text x="14" y="68" fill="#94a3b8" fontSize="9" fontWeight="500">
              Distributed read replicas
            </text>
            <text x="14" y="84" fill="#00D2D4" fontSize="9" fontWeight="700">
              • Sub-120ms P99 latency
            </text>
          </g>
        </g>

        {/* Animated Connector Signal Beams (Tier 2 -> Tier 3) */}
        <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5">
          <path d="M110 328 L110 366" fill="none" />
          <path d="M110 328 L110 366" fill="none" stroke="#67C84A" strokeWidth="1.8" className="ea-signal-flow" />

          <path d="M310 328 L310 366" fill="none" />
          <path d="M310 328 L310 366" fill="none" stroke="#00D2D4" strokeWidth="1.8" className="ea-signal-flow" />

          <path d="M510 328 L510 366" fill="none" />
          <path d="M510 328 L510 366" fill="none" stroke="#38BDF8" strokeWidth="1.8" className="ea-signal-flow" />
        </g>

        {/* 5. TIER 3: UNIFIED ENTERPRISE RUNTIME & TELEMETRY (Stage 04 Focus) */}
        <g
          className="ea-interactive-node"
          onClick={() => onSelectStage && onSelectStage(3)}
          transform="translate(20, 366)"
        >
          {/* Main Runtime Container */}
          <rect
            className="ea-node-bg"
            width="580"
            height="150"
            rx="14"
            fill={activeStage === 3 ? 'url(#eaActiveGreenGrad)' : 'rgba(0, 14, 40, 0.92)'}
            stroke={activeStage === 3 ? '#67C84A' : 'rgba(255, 255, 255, 0.14)'}
            strokeWidth={activeStage === 3 ? '1.5' : '1'}
          />

          {/* Left Telemetry Overview */}
          <g transform="translate(18, 16)">
            <text
              x="0"
              y="12"
              fill={activeStage === 3 ? '#67C84A' : '#94a3b8'}
              fontSize="10"
              fontFamily="var(--font-heading, Inter, sans-serif)"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              04. PRODUCTION DEPLOYMENT • LIVE TELEMETRY • SLA RUNTIME
            </text>

            <text x="0" y="38" fill="#ffffff" fontSize="13.5" fontWeight="800" fontFamily="var(--font-heading, Inter, sans-serif)">
              Unified enterprise portal &amp; operations
            </text>

            {/* Badges strip (Issue 19: proper breathing room from edges) */}
            <g transform="translate(0, 56)">
              {/* Badge 1: 99.99% SLA */}
              <rect width="112" height="24" rx="6" fill="rgba(62, 143, 42, 0.2)" stroke="rgba(62, 143, 42, 0.38)" />
              <circle cx="10" cy="12" r="3" fill="#67C84A" />
              <text x="18" y="16" fill="#67C84A" fontSize="8.5" fontWeight="700">99.99% Uptime SLA</text>

              {/* Badge 2: Zero-Downtime */}
              <g transform="translate(118, 0)">
                <rect width="98" height="24" rx="6" fill="rgba(0, 210, 212, 0.16)" stroke="rgba(0, 210, 212, 0.38)" />
                <circle cx="10" cy="12" r="3" fill="#00D2D4" />
                <text x="18" y="16" fill="#00D2D4" fontSize="8.5" fontWeight="700">Zero-Downtime</text>
              </g>

              {/* Badge 3: WCAG, ADA, and 508 compliance */}
              <g transform="translate(222, 0)">
                <rect width="176" height="24" rx="6" fill="rgba(56, 189, 248, 0.16)" stroke="rgba(56, 189, 248, 0.38)" />
                <circle cx="10" cy="12" r="3" fill="#38BDF8" />
                <text x="18" y="16" fill="#38BDF8" fontSize="8.5" fontWeight="700">WCAG, ADA, and 508 compliance</text>
              </g>
            </g>

            {/* Sub-note */}
            <text x="0" y="112" fill="#94a3b8" fontSize="9.5" fontWeight="500">
              Blue/green releases • Automated monitoring • Disaster recovery ready
            </text>
          </g>

          {/* Right Live Mini-Chart Telemetry Graphic */}
          <g transform="translate(414, 16)">
            {/* Chart Frame */}
            <rect
              width="152"
              height="118"
              rx="10"
              fill="rgba(0, 8, 24, 0.72)"
              stroke="rgba(255, 255, 255, 0.08)"
            />

            {/* Mini Chart Header (Issue 19: proper breathing room) */}
            <text x="12" y="18" fill="#94a3b8" fontSize="9" fontWeight="600">
              SLA Health
            </text>
            <text x="88" y="18" fill="#67C84A" fontSize="9" fontWeight="700">
              • 100% LIVE
            </text>

            {/* Chart Area Fill */}
            <path
              d="M10 82 L26 70 L46 74 L68 56 L90 62 L112 48 L140 38 L140 92 L10 92 Z"
              fill="url(#eaChartFillGrad)"
            />

            {/* Chart Trend Line */}
            <path
              d="M10 82 L26 70 L46 74 L68 56 L90 62 L112 48 L140 38"
              fill="none"
              stroke="url(#eaChartGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Mini Chart Dots */}
            <circle cx="68" cy="56" r="3" fill="#00D2D4" />
            <circle cx="140" cy="38" r="3.5" fill="#67C84A" filter="url(#eaGreenGlow)" />

            {/* Live Status Chip (Issue 20: 0 errors clearly legible) */}
            <g transform="translate(10, 94)">
              <text x="2" y="14" fill="#cbd5e1" fontSize="9" fontWeight="600">
                P95: 28ms • <tspan fill="#67C84A" fontWeight="700">0 errors</tspan>
              </text>
            </g>
          </g>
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
          Click any layer or phase to inspect architecture
        </span>
        <span style={{ fontWeight: 700, color: '#001738' }}>
          Phase {activeStage + 1} of 4 active
        </span>
      </div>
    </div>
  );
};
