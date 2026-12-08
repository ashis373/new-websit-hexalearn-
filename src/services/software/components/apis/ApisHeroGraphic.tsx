import React from 'react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface ApisHeroGraphicProps {
  className?: string;
}

export const ApisHeroGraphic: React.FC<ApisHeroGraphicProps> = ({
  className = ''
}) => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <div
      className={`apis-hero-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes apiPulseGlow {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.7));
          }
          50% {
            transform: scale(1.05);
            filter: drop-shadow(0 0 32px rgba(103, 200, 74, 0.85));
          }
        }
        @keyframes apiFlowDash {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes apiRadarSpinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes apiBobSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes apiBobReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(5px); }
        }

        .api-conduit-anim {
          stroke-dasharray: 6 5;
          animation: apiFlowDash 2s linear infinite;
        }
        .api-hub-pulse {
          animation: apiPulseGlow 3.5s ease-in-out infinite;
          transform-origin: 480px 185px;
        }
        .api-radar-orbit {
          animation: apiRadarSpinSlow 22s linear infinite;
          transform-origin: 480px 185px;
        }
        .api-bob-1 {
          animation: apiBobSlow 4s ease-in-out infinite;
        }
        .api-bob-2 {
          animation: apiBobReverse 4.5s ease-in-out infinite;
        }

        /* Complete SVG Illustration displays responsively on all screens */
        .api-desktop-view {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
        }
        .api-mobile-view {
          display: none !important;
        }

        @media (max-width: 940px) {
          .api-desktop-view {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
          }
          .api-mobile-view {
            display: none !important;
          }
        }
      `}</style>

      {/* =========================================================================
          DESKTOP BLUEPRINT VIEW (viewBox="0 0 960 510")
          - Less content, 100% readable, high contrast, clean typography (min 11px-14px)
          - Central glowing API Hub with radiating neon conduits
          - Left: Custom API Engine, Developer Console, Real-Time Webhooks
          - Right: High-impact Enterprise Connectors (Workday HR, Salesforce, SAP, Stripe)
            and visual Event Pipeline
          - Bottom: 4 Spacious, high-contrast capability cards with bold icons
      ========================================================================= */}
      <svg
        className="api-desktop-view"
        viewBox="0 0 960 510"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          maxWidth: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: 'clamp(14px, 2.5vw, 24px)',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0, 10, 28, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Enterprise API Development and Deep HR System Integration Architecture"
      >
        <defs>
          {/* Main Background Gradient */}
          <linearGradient id="apiMainBg" x1="0" y1="0" x2="960" y2="510" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00091d" />
            <stop offset="50%" stopColor="#00142e" />
            <stop offset="100%" stopColor="#000c22" />
          </linearGradient>

          {/* Central Hub Radiant Glow */}
          <radialGradient id="apiHubAura" cx="480" cy="185" r="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#0284c7" stopOpacity="0.15" />
            <stop offset="85%" stopColor="#00142e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="apiGreenAura" cx="220" cy="380" r="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.22" />
            <stop offset="70%" stopColor="#67C84A" stopOpacity="0" />
          </radialGradient>

          {/* Central API Hub Gradient */}
          <linearGradient id="apiCoreDisc" x1="430" y1="135" x2="530" y2="235" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="40%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#002d59" />
          </linearGradient>

          {/* Terminal Screen Gradient */}
          <linearGradient id="termBg" x1="95" y1="135" x2="275" y2="255" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#031d44" />
            <stop offset="100%" stopColor="#010e24" />
          </linearGradient>

          {/* Filters */}
          <filter id="apiGlowCyan" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#001738" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* 1. Base Dark Canvas */}
        <rect width="960" height="510" fill="url(#apiMainBg)" />
        <rect width="960" height="510" fill="url(#apiHubAura)" pointerEvents="none" />
        <rect width="960" height="510" fill="url(#apiGreenAura)" pointerEvents="none" />

        {/* Subtle Cyber Floor Grid Lines */}
        <g opacity="0.14" stroke="#38BDF8" strokeWidth="0.8">
          <line x1="36" y1="360" x2="924" y2="360" />
          <line x1="262" y1="330" x2="262" y2="470" />
          <line x1="488" y1="330" x2="488" y2="470" />
          <line x1="714" y1="330" x2="714" y2="470" />
        </g>

        {/* 2. DYNAMIC NEON CONDUITS (STREAMING DATA INTO AND OUT OF API HUB) */}
        <g id="api-conduits" strokeLinecap="round">
          {/* Left 1: Custom API (275, 86) -> Hub (430, 160) */}
          <path d="M 275 86 C 335 86 380 135 430 160" stroke="#38BDF8" strokeWidth="2.5" fill="none" opacity="0.8" />
          <path d="M 275 86 C 335 86 380 135 430 160" stroke="#00F0FF" strokeWidth="2.5" fill="none" className="api-conduit-anim" />

          {/* Left 2: Terminal Console (275, 195) -> Hub (425, 185) */}
          <path d="M 275 195 C 330 195 375 185 425 185" stroke="#67C84A" strokeWidth="2.5" fill="none" opacity="0.85" />
          <path d="M 275 195 C 330 195 375 185 425 185" stroke="#67C84A" strokeWidth="2.5" fill="none" className="api-conduit-anim" />

          {/* Left 3: Webhooks (275, 301) -> Hub (430, 210) */}
          <path d="M 275 301 C 335 301 380 235 430 210" stroke="#F59E0B" strokeWidth="2.2" fill="none" opacity="0.8" />
          <path d="M 275 301 C 335 301 380 235 430 210" stroke="#F59E0B" strokeWidth="2.2" fill="none" className="api-conduit-anim" />

          {/* Right 1: Hub (530, 160) -> Workday HR (570, 86) */}
          <path d="M 530 160 C 545 130 550 86 570 86" stroke="#67C84A" strokeWidth="2.5" fill="none" opacity="0.85" />
          <path d="M 530 160 C 545 130 550 86 570 86" stroke="#67C84A" strokeWidth="2.5" fill="none" className="api-conduit-anim" />

          {/* Right 2: Hub (535, 175) -> Salesforce CRM (570, 146) */}
          <path d="M 535 175 C 550 160 555 146 570 146" stroke="#38BDF8" strokeWidth="2.5" fill="none" opacity="0.85" />
          <path d="M 535 175 C 550 160 555 146 570 146" stroke="#00F0FF" strokeWidth="2.5" fill="none" className="api-conduit-anim" />

          {/* Right 3: Hub (535, 195) -> SAP ERP (570, 206) */}
          <path d="M 535 195 C 550 200 555 206 570 206" stroke="#F59E0B" strokeWidth="2.5" fill="none" opacity="0.85" />
          <path d="M 535 195 C 550 200 555 206 570 206" stroke="#F59E0B" strokeWidth="2.5" fill="none" className="api-conduit-anim" />

          {/* Right 4: Hub (530, 210) -> Stripe Payments (570, 266) */}
          <path d="M 530 210 C 545 240 550 266 570 266" stroke="#38BDF8" strokeWidth="2.2" fill="none" opacity="0.8" />

          {/* Inter-Connectors to Event Pipeline */}
          <path d="M 735 146 L 760 146" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" opacity="0.7" />
          <path d="M 735 206 L 760 206" stroke="#67C84A" strokeWidth="2" strokeDasharray="3 3" opacity="0.7" />
        </g>

        {/* 3. CENTRAL GLOWING API INTEGRATION HUB */}
        <g id="central-api-hub">
          {/* Radar Ring 1 (Outer Orbit) */}
          <circle cx="480" cy="185" r="90" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 6" opacity="0.4" className="api-radar-orbit" />
          {/* Radar Ring 2 (Mid Green Accent Ring) */}
          <circle cx="480" cy="185" r="74" fill="none" stroke="#67C84A" strokeWidth="1.6" opacity="0.65" />
          {/* Glowing Aura Halo */}
          <circle cx="480" cy="185" r="60" fill="#0284c7" opacity="0.35" filter="url(#apiGlowCyan)" />

          {/* Crosshair Sights */}
          <line x1="480" y1="90" x2="480" y2="112" stroke="#00F0FF" strokeWidth="2" />
          <line x1="480" y1="258" x2="480" y2="280" stroke="#00F0FF" strokeWidth="2" />
          <line x1="385" y1="185" x2="407" y2="185" stroke="#00F0FF" strokeWidth="2" />
          <line x1="553" y1="185" x2="575" y2="185" stroke="#00F0FF" strokeWidth="2" />

          {/* Core Pulsing Disc */}
          <g className="api-hub-pulse">
            <circle cx="480" cy="185" r="50" fill="url(#apiCoreDisc)" stroke="#00F0FF" strokeWidth="3" filter="url(#apiGlowCyan)" />
            <circle cx="480" cy="185" r="44" fill="none" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.8" />

            {/* Bold High-Impact API Title (34px bold) */}
            <text
              x="480"
              y="197"
              fill="#FFFFFF"
              fontSize="34"
              fontWeight="900"
              textAnchor="middle"
              letterSpacing="0.08em"
              fontFamily="'Plus Jakarta Sans', sans-serif"
            >
              API
            </text>
          </g>

          {/* Integration Hub Badge */}
          <g transform="translate(415, 248)">
            <rect width="130" height="26" rx="13" fill="rgba(15, 23, 42, 0.95)" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="65" y="17.5" fill="#F8FAFC" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.06em">
              INTEGRATION HUB
            </text>
          </g>
        </g>

        {/* 4. LEFT ZONE: CUSTOM APIS, DEVELOPER CONSOLE & WEBHOOKS (BOLD & HIGH CONTRAST) */}
        <g id="developer-zone">
          {/* Card 1: Custom API Engine (Top Left) */}
          <g transform="translate(79, 65)">
            <g className="api-bob-1">
              <rect width="196" height="42" rx="21" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#cardShadow)" />
              <circle cx="21" cy="21" r="14" fill="rgba(14, 165, 233, 0.2)" stroke="#38BDF8" strokeWidth="1" />
              <text x="21" y="25" fill="#38BDF8" fontSize="11.5" fontWeight="900" textAnchor="middle">&lt;/&gt;</text>
              <text x="44" y="26" fill="#FFFFFF" fontSize="13" fontWeight="800">Custom API engine</text>
            </g>
          </g>

          {/* Terminal Console Screen (Mid Left) */}
          <g transform="translate(79, 135)">
            <rect width="196" height="120" rx="12" fill="#0b1329" stroke="#67C84A" strokeWidth="2" filter="url(#cardShadow)" />
            <rect x="5" y="5" width="186" height="110" rx="8" fill="url(#termBg)" />

            {/* Window Title Bar */}
            <rect x="5" y="5" width="186" height="22" rx="6" fill="#0f172a" />
            <circle cx="16" cy="16" r="3" fill="#EF4444" />
            <circle cx="26" cy="16" r="3" fill="#F59E0B" />
            <circle cx="36" cy="16" r="3" fill="#10B981" />
            <text x="108" y="20" fill="#94A3B8" fontSize="10.5" fontWeight="700" textAnchor="middle">REST &amp; GraphQL</text>

            {/* Terminal Live Data Streams (Bold 11px Monospace) */}
            <text x="16" y="48" fill="#38BDF8" fontSize="11" fontWeight="700" fontFamily="monospace">GET /v2/hr-sync</text>
            <text x="16" y="70" fill="#67C84A" fontSize="11" fontWeight="800" fontFamily="monospace">Status: 200 OK</text>
            <text x="16" y="92" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">Payload: 1,420 Recs</text>

            {/* Pulsing Active Beacon */}
            <circle cx="174" cy="98" r="4" fill="#67C84A" />
          </g>

          {/* Card 2: Real-Time Webhooks (Bottom Left) */}
          <g transform="translate(79, 280)">
            <g className="api-bob-2">
              <rect width="196" height="42" rx="21" fill="rgba(15, 23, 42, 0.92)" stroke="#F59E0B" strokeWidth="1.5" filter="url(#cardShadow)" />
              <circle cx="21" cy="21" r="14" fill="rgba(245, 158, 11, 0.2)" stroke="#F59E0B" strokeWidth="1" />
              <path d="M 21 15 L 18 22 L 23 22 L 20 28" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <text x="44" y="26" fill="#FFFFFF" fontSize="13" fontWeight="800">Real-time webhooks</text>
            </g>
          </g>
        </g>

        {/* 5. RIGHT ZONE: ENTERPRISE CLOUD CONNECTORS (CLEAR, BOLD & VISIBLE) */}
        <g id="enterprise-connectors">
          {/* Connector 1: Workday HR */}
          <g transform="translate(570, 65)">
            <rect width="165" height="42" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#67C84A" strokeWidth="1.5" filter="url(#cardShadow)" />
            <circle cx="21" cy="21" r="10" fill="#f0fdf4" />
            <circle cx="21" cy="21" r="5" fill="#3E8F2A" />
            <text x="42" y="26" fill="#FFFFFF" fontSize="13" fontWeight="800">Workday HR</text>
          </g>

          {/* Connector 2: Salesforce CRM */}
          <g transform="translate(570, 125)">
            <rect width="165" height="42" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#cardShadow)" />
            <circle cx="21" cy="21" r="10" fill="#eff6ff" />
            <path d="M 17 23 C 16 21 17 19 19 19 C 20 18 22 18 23 19 C 25 19 26 21 25 23 Z" fill="#0284c7" />
            <text x="42" y="26" fill="#FFFFFF" fontSize="13" fontWeight="800">Salesforce CRM</text>
          </g>

          {/* Connector 3: SAP/ERP Ledger */}
          <g transform="translate(570, 185)">
            <rect width="170" height="42" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#F59E0B" strokeWidth="1.5" filter="url(#cardShadow)" />
            <circle cx="21" cy="21" r="10" fill="#fffbeb" />
            <text x="21" y="24.5" fill="#d97706" fontSize="9" fontWeight="900" textAnchor="middle">SAP</text>
            <text x="42" y="26" fill="#FFFFFF" fontSize="12" fontWeight="800">SAP/ERP ledger</text>
          </g>

          {/* Connector 4: Stripe Payments */}
          <g transform="translate(570, 245)">
            <rect width="165" height="42" rx="10" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#cardShadow)" />
            <circle cx="21" cy="21" r="10" fill="#eff6ff" />
            <text x="21" y="25" fill="#0284c7" fontSize="11" fontWeight="900" textAnchor="middle">$</text>
            <text x="42" y="26" fill="#FFFFFF" fontSize="13" fontWeight="800">Stripe payments</text>
          </g>
        </g>

        {/* 6. FAR RIGHT: AUTOMATION WORKFLOW PIPELINE CARD (100% READABLE, ZERO MICRO-TEXT) */}
        <g transform="translate(760, 65)">
          <g className="api-bob-1">
            <rect
              width="165"
              height="222"
              rx="16"
              fill="rgba(15, 23, 42, 0.95)"
              stroke="#38BDF8"
              strokeWidth="1.6"
              filter="url(#cardShadow)"
            />
            {/* Header */}
            <rect x="12" y="12" width="141" height="26" rx="6" fill="rgba(14, 165, 233, 0.2)" stroke="#38BDF8" strokeWidth="0.8" />
            <text x="82" y="29" fill="#38BDF8" fontSize="11" fontWeight="800" textAnchor="middle" letterSpacing="0.06em">
              EVENT PIPELINE
            </text>

            {/* Connecting Dotted Line */}
            <line x1="22" y1="62" x2="22" y2="185" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />

            {/* Step 1: HR Trigger */}
            <g transform="translate(14, 52)">
              <circle cx="8" cy="8" r="5" fill="#38BDF8" />
              <text x="20" y="12" fill="#FFFFFF" fontSize="11.5" fontWeight="800">1. HR trigger</text>
            </g>

            {/* Step 2: Auto-Provision LMS */}
            <g transform="translate(14, 94)">
              <circle cx="8" cy="8" r="5" fill="#67C84A" />
              <text x="20" y="12" fill="#FFFFFF" fontSize="11.5" fontWeight="800">2. Provision LMS</text>
            </g>

            {/* Step 3: Sync Payroll */}
            <g transform="translate(14, 136)">
              <circle cx="8" cy="8" r="5" fill="#F59E0B" />
              <text x="20" y="12" fill="#FFFFFF" fontSize="11.5" fontWeight="800">3. Sync payroll</text>
            </g>

            {/* Step 4: Reconciled & Audited */}
            <g transform="translate(14, 178)">
              <circle cx="8" cy="8" r="6" fill="#3E8F2A" />
              <path d="M 5.5 8 L 7.5 10 L 11 6.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
              <text x="20" y="12" fill="#67C84A" fontSize="11.5" fontWeight="900">4. Zero data loss ✓</text>
            </g>
          </g>
        </g>

        {/* 7. BOTTOM ZONE: 4 SPACIOUS, HIGH-CONTRAST CAPABILITY CARDS */}
        <g id="bottom-capabilities" transform="translate(36, 385)">
          {/* Card 1: Seamless Integrations */}
          <g transform="translate(0, 0)">
            <rect width="210" height="70" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.4" filter="url(#cardShadow)" />
            <rect x="14" y="18" width="34" height="34" rx="8" fill="rgba(14, 165, 233, 0.2)" />
            <path d="M 26 35 L 36 35 M 25 32 C 23 32 21 33.5 21 35 C 21 36.5 23 38 25 38 L 27 38 M 35 32 C 37 32 39 33.5 39 35 C 39 36.5 37 38 35 38 L 33 38" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <text x="56" y="36" fill="#FFFFFF" fontSize="13.5" fontWeight="800">Integrations</text>
            <text x="56" y="52" fill="#94A3B8" fontSize="11" fontWeight="600">Workday, SAP, Salesforce</text>
          </g>

          {/* Card 2: Workflow Automation */}
          <g transform="translate(226, 0)">
            <rect width="210" height="70" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#67C84A" strokeWidth="1.4" filter="url(#cardShadow)" />
            <rect x="14" y="18" width="34" height="34" rx="8" fill="rgba(103, 200, 74, 0.2)" />
            <circle cx="31" cy="35" r="7" fill="none" stroke="#67C84A" strokeWidth="2" />
            <path d="M 31 25 L 31 27 M 31 43 L 31 45 M 21 35 L 23 35 M 39 35 L 41 35" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            <text x="56" y="36" fill="#FFFFFF" fontSize="13.5" fontWeight="800">Automation</text>
            <text x="56" y="52" fill="#86efac" fontSize="11" fontWeight="700">Event-driven webhooks</text>
          </g>

          {/* Card 3: Zero Data Loss */}
          <g transform="translate(452, 0)">
            <rect width="210" height="70" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#F59E0B" strokeWidth="1.4" filter="url(#cardShadow)" />
            <rect x="14" y="18" width="34" height="34" rx="8" fill="rgba(245, 158, 11, 0.2)" />
            <path d="M 31 25 L 38 28 L 38 35 C 38 40 31 43 31 43 C 31 43 24 40 24 35 L 24 28 Z" fill="#d97706" />
            <path d="M 28 34 L 30 36 L 34 32" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
            <text x="56" y="36" fill="#FFFFFF" fontSize="13.5" fontWeight="800">Zero data loss</text>
            <text x="56" y="52" fill="#fde68a" fontSize="11" fontWeight="700">99.999% delivery SLA</text>
          </g>

          {/* Card 4: Enterprise Security */}
          <g transform="translate(678, 0)">
            <rect width="210" height="70" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.4" filter="url(#cardShadow)" />
            <rect x="14" y="18" width="34" height="34" rx="8" fill="rgba(14, 165, 233, 0.2)" />
            <rect x="25" y="32" width="12" height="9" rx="2" fill="#0284c7" />
            <path d="M 27 32 L 27 29 C 27 27 28.5 25.5 31 25.5 C 33.5 25.5 35 27 35 29 L 35 32" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <text x="56" y="36" fill="#FFFFFF" fontSize="13.5" fontWeight="800">Enterprise security</text>
            <text x="56" y="52" fill="#93c5fd" fontSize="11" fontWeight="700">{iso27001Fact.display || 'ISO/IEC 27001:2022'}</text>
          </g>
        </g>

        {/* 8. BOTTOM TRUST STRIP */}
        <g transform="translate(80, 485)">
          <text x="400" y="0" fill="#CBD5E1" fontSize="11.5" fontWeight="700" textAnchor="middle">
            <tspan fill="#67C84A" fontWeight="900">✓</tspan> HR systems & payroll connectors &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <tspan fill="#67C84A" fontWeight="900">✓</tspan> Guaranteed zero data loss &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <tspan fill="#38BDF8" fontWeight="900">✓</tspan> WCAG, ADA, and 508 compliance
          </text>
        </g>
      </svg>

      {/* =========================================================================
          RESPONSIVE MOBILE BLUEPRINT (viewBox="0 0 440 680")
          - Self-contained definitions & gradients for reliable cross-browser rendering
          - For screens < 940px: Clean stacked layout with bold 12px-14px text
      ========================================================================= */}
      <svg
        className="api-mobile-view"
        viewBox="0 0 440 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 10, 28, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn Enterprise API Development Mobile View"
      >
        <defs>
          <linearGradient id="mobApiCoreDisc" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="40%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#002d59" />
          </linearGradient>
        </defs>

        <rect width="440" height="680" fill="#000e26" />
        <circle cx="220" cy="160" r="160" fill="#0284c7" opacity="0.18" />

        {/* Central Hub */}
        <g transform="translate(220, 140)">
          <circle cx="0" cy="0" r="62" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="0" cy="0" r="48" fill="url(#mobApiCoreDisc)" stroke="#00F0FF" strokeWidth="2.5" />
          <text x="0" y="11" fill="#FFFFFF" fontSize="30" fontWeight="900" textAnchor="middle">API</text>
        </g>

        {/* Connectors 2x2 */}
        <g transform="translate(30, 235)">
          <rect width="180" height="46" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#67C84A" strokeWidth="1.4" />
          <text x="20" y="28" fill="#FFFFFF" fontSize="13" fontWeight="800">Workday HR</text>
        </g>
        <g transform="translate(230, 235)">
          <rect width="180" height="46" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38BDF8" strokeWidth="1.4" />
          <text x="20" y="28" fill="#FFFFFF" fontSize="13" fontWeight="800">Salesforce CRM</text>
        </g>
        <g transform="translate(30, 295)">
          <rect width="180" height="46" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#F59E0B" strokeWidth="1.4" />
          <text x="20" y="28" fill="#FFFFFF" fontSize="13" fontWeight="800">SAP/ERP Ledger</text>
        </g>
        <g transform="translate(230, 295)">
          <rect width="180" height="46" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#00F0FF" strokeWidth="1.4" />
          <text x="20" y="28" fill="#FFFFFF" fontSize="13" fontWeight="800">Stripe Payments</text>
        </g>

        {/* Event Pipeline Card */}
        <g transform="translate(30, 365)">
          <rect width="380" height="150" rx="14" fill="rgba(15, 23, 42, 0.92)" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="20" y="32" fill="#38BDF8" fontSize="12" fontWeight="800">EVENT PIPELINE</text>
          <line x1="20" y1="44" x2="360" y2="44" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
          <text x="20" y="68" fill="#FFFFFF" fontSize="12" fontWeight="800">● 1. HR Trigger: Employee Onboarded</text>
          <text x="20" y="93" fill="#FFFFFF" fontSize="12" fontWeight="800">● 2. LMS Provisioning & Role Assign</text>
          <text x="20" y="118" fill="#FFFFFF" fontSize="12" fontWeight="800">● 3. Sync to Payroll & ERP Ledger</text>
          <text x="20" y="142" fill="#67C84A" fontSize="12" fontWeight="900">✓ 4. Reconciled with Zero Data Loss</text>
        </g>

        {/* 2x2 Bottom Capabilities */}
        <g transform="translate(30, 535)">
          <rect width="180" height="54" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="16" y="32" fill="#FFFFFF" fontSize="13" fontWeight="800">Integrations</text>
        </g>
        <g transform="translate(230, 535)">
          <rect width="180" height="54" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#67C84A" strokeWidth="1.2" />
          <text x="16" y="32" fill="#FFFFFF" fontSize="13" fontWeight="800">Automation</text>
        </g>
        <g transform="translate(30, 600)">
          <rect width="180" height="54" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="16" y="32" fill="#FFFFFF" fontSize="13" fontWeight="800">Zero Data Loss</text>
        </g>
        <g transform="translate(230, 600)">
          <rect width="180" height="54" rx="10" fill="rgba(15, 23, 42, 0.9)" stroke="#00F0FF" strokeWidth="1.2" />
          <text x="16" y="32" fill="#FFFFFF" fontSize="13" fontWeight="800">Enterprise Security</text>
        </g>
      </svg>
    </div>
  );
};
