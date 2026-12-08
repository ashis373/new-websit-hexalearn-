import React from 'react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const EnterpriseHeroIllustration: React.FC = () => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '680px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes devLineFlow {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes devGlowPulse {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
        @keyframes devBlinkCursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .dev-signal-dash {
          stroke-dasharray: 4 6;
          animation: devLineFlow 1.6s linear infinite;
        }
        .dev-live-beacon {
          animation: devGlowPulse 2s ease-in-out infinite;
        }
        .dev-terminal-cursor {
          animation: devBlinkCursor 0.9s step-start infinite;
        }

        /* Desktop vs Mobile Display */
        .ent-desktop-svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .ent-mobile-flow {
          display: none;
          width: 100%;
        }
        @media (max-width: 768px) {
          .ent-desktop-svg {
            display: none !important;
          }
          .ent-mobile-flow {
            display: flex !important;
            flex-direction: column;
            gap: 1.25rem;
            width: 100%;
          }
        }
      `}</style>

      {/* Main High-Precision SVG Diagram (Desktop & Tablet >= 769px) */}
      <svg
        className="ent-desktop-svg"
        viewBox="0 0 740 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible',
          filter: 'drop-shadow(0 20px 50px rgba(0, 10, 30, 0.65))'
        }}
        role="img"
        aria-label="Enterprise Application Development: Typed Code Architecture and Live Enterprise Application Interface"
      >
        <defs>
          {/* Gradients */}
          {/* Panel Backgrounds */}
          <linearGradient id="devCodeBg" x1="0" y1="0" x2="340" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#07162e" />
            <stop offset="60%" stopColor="#040e1f" />
            <stop offset="100%" stopColor="#020813" />
          </linearGradient>

          <linearGradient id="devAppBg" x1="0" y1="0" x2="360" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0a1d3b" />
            <stop offset="50%" stopColor="#061327" />
            <stop offset="100%" stopColor="#020914" />
          </linearGradient>

          {/* Window Chrome Headers */}
          <linearGradient id="devCodeHeader" x1="0" y1="0" x2="340" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0d264e" />
            <stop offset="100%" stopColor="#071833" />
          </linearGradient>

          <linearGradient id="devAppHeader" x1="0" y1="0" x2="360" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#102d5a" />
            <stop offset="100%" stopColor="#091b38" />
          </linearGradient>

          {/* Chart Gradient */}
          <linearGradient id="devChartLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="50%" stopColor="#3E8F2A" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          <linearGradient id="devChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.32)" />
            <stop offset="100%" stopColor="rgba(0, 210, 212, 0)" />
          </linearGradient>

          {/* Glass Card Tint */}
          <linearGradient id="devGlassCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.06)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="devGreenGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient Backlight Radiance */}
        <circle cx="170" cy="220" r="160" fill="#00D2D4" opacity="0.10" filter="blur(70px)" />
        <circle cx="550" cy="240" r="170" fill="#3E8F2A" opacity="0.12" filter="blur(70px)" />

        {/* Subtle Tech Blueprint Grid */}
        <g opacity="0.04" stroke="#38BDF8" strokeWidth="0.8">
          <line x1="0" y1="80" x2="740" y2="80" strokeDasharray="3 6" />
          <line x1="0" y1="180" x2="740" y2="180" strokeDasharray="3 6" />
          <line x1="0" y1="280" x2="740" y2="280" strokeDasharray="3 6" />
          <line x1="0" y1="380" x2="740" y2="380" strokeDasharray="3 6" />
          <line x1="120" y1="0" x2="120" y2="470" strokeDasharray="3 6" />
          <line x1="365" y1="0" x2="365" y2="470" strokeDasharray="3 6" />
          <line x1="610" y1="0" x2="610" y2="470" strokeDasharray="3 6" />
        </g>

        {/* ============================================================ */}
        {/* PANEL 1: DEVELOPER CODE ARCHITECTURE (LEFT - 100% VISIBLE)   */}
        {/* ============================================================ */}
        <g transform="translate(16, 20)">
          {/* Main IDE Container */}
          <rect
            width="336"
            height="430"
            rx="14"
            fill="url(#devCodeBg)"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
          />

          {/* IDE Window Header */}
          <rect width="336" height="34" rx="14" fill="url(#devCodeHeader)" />
          <rect y="18" width="336" height="16" fill="url(#devCodeHeader)" />
          <line x1="0" y1="34" x2="336" y2="34" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* macOS Window Controls */}
          <circle cx="16" cy="17" r="4" fill="#EF4444" opacity="0.85" />
          <circle cx="28" cy="17" r="4" fill="#F59E0B" opacity="0.85" />
          <circle cx="40" cy="17" r="4" fill="#10B981" opacity="0.85" />

          {/* File Tab: EnterpriseApp.tsx */}
          <g transform="translate(56, 6)">
            <rect width="136" height="23" rx="5" fill="#061226" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
            {/* TypeScript Badge */}
            <rect x="7" y="5" width="13" height="13" rx="2.5" fill="#3178C6" />
            <text x="9.5" y="15" fill="#ffffff" fontSize="8" fontWeight="800" fontFamily="var(--font-sans, Inter, sans-serif)">TS</text>
            <text x="25" y="15.5" fill="#e2e8f0" fontSize="9.5" fontWeight="600" fontFamily="var(--font-sans, Inter, sans-serif)">
              EnterpriseApp.tsx
            </text>
          </g>

          {/* Branch Indicator */}
          <text x="312" y="21" fill="#64748b" fontSize="8.5" fontWeight="600" textAnchor="end" fontFamily="var(--font-mono, monospace)">
            git:main
          </text>

          {/* Line Numbers Gutter */}
          <g transform="translate(14, 50)" opacity="0.4" fontFamily="var(--font-mono, monospace)" fontSize="9" fontWeight="600" fill="#64748b" textAnchor="end">
            <text x="14" y="14">01</text>
            <text x="14" y="32">02</text>
            <text x="14" y="50">03</text>
            <text x="14" y="68">04</text>
            <text x="14" y="86">05</text>
            <text x="14" y="104">06</text>
            <text x="14" y="122">07</text>
            <text x="14" y="140">08</text>
            <text x="14" y="158">09</text>
            <text x="14" y="176">10</text>
            <text x="14" y="194">11</text>
            <text x="14" y="212">12</text>
          </g>

          <line x1="36" y1="44" x2="36" y2="280" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1" />

          {/* Syntax Highlighted Enterprise Code (100% Visible - No Overlap) */}
          <g transform="translate(44, 50)" fontFamily="var(--font-mono, 'Fira Code', 'Consolas', monospace)" fontSize="9.2" fontWeight="500">
            {/* Line 01 */}
            <text y="14">
              <tspan fill="#38BDF8">import</tspan> <tspan fill="#F8FAFC">&#123; EnterpriseApp &#125;</tspan> <tspan fill="#38BDF8">from</tspan> <tspan fill="#67C84A">'@hexalearn'</tspan>;
            </text>

            {/* Line 02 */}
            <text y="32">
              <tspan fill="#F43F5E">interface</tspan> <tspan fill="#FBBF24">AppConfig</tspan> <tspan fill="#F8FAFC">&#123;</tspan>
            </text>

            {/* Line 03 */}
            <text y="50">
              <tspan fill="#94A3B8">  security:</tspan> <tspan fill="#67C84A">'RBAC + SSO'</tspan>;
            </text>

            {/* Line 04 */}
            <text y="68">
              <tspan fill="#94A3B8">  compliance:</tspan> <tspan fill="#67C84A">{`'${iso27001Label}'`}</tspan>;
            </text>

            {/* Line 05 */}
            <text y="86">
              <tspan fill="#94A3B8">  architecture:</tspan> <tspan fill="#67C84A">'Modular Engine'</tspan>;
            </text>

            {/* Line 06 */}
            <text y="104">
              <tspan fill="#F8FAFC">&#125;</tspan>
            </text>

            {/* Line 07 */}
            <text y="122">
              <tspan fill="#38BDF8">export const</tspan> <tspan fill="#60A5FA">buildApp</tspan> = <tspan fill="#38BDF8">async</tspan> () =&gt; &#123;
            </text>

            {/* Line 08 */}
            <text y="140">
              <tspan fill="#94A3B8">  const</tspan> <tspan fill="#F8FAFC">cluster</tspan> = <tspan fill="#38BDF8">await</tspan> <tspan fill="#60A5FA">createCluster</tspan>(&#123;
            </text>

            {/* Line 09 */}
            <text y="158">
              <tspan fill="#94A3B8">    autoScale:</tspan> <tspan fill="#FBBF24">true</tspan>, <tspan fill="#94A3B8">sla:</tspan> <tspan fill="#A78BFA">'99.99%'</tspan>
            </text>

            {/* Line 10 */}
            <text y="176">
              <tspan fill="#F8FAFC">  &#125;);</tspan>
            </text>

            {/* Line 11 */}
            <text y="194">
              <tspan fill="#38BDF8">  return</tspan> <tspan fill="#F8FAFC">cluster.</tspan><tspan fill="#34D399">deployProduction</tspan>();<tspan fill="#00D2D4" className="dev-terminal-cursor">|</tspan>
            </text>

            {/* Line 12 */}
            <text y="212">
              <tspan fill="#F8FAFC">&#125;;</tspan>
            </text>
          </g>

          {/* Terminal / Compilation Box */}
          <g transform="translate(14, 280)">
            <rect width="308" height="68" rx="8" fill="#020712" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

            <g transform="translate(12, 16)" fontFamily="var(--font-mono, monospace)" fontSize="8.6">
              <text y="0">
                <tspan fill="#67C84A" fontWeight="700">➜</tspan> <tspan fill="#38BDF8">hexalearn-cli</tspan> <tspan fill="#cbd5e1">deploy:enterprise --stage=prod</tspan>
              </text>
              <text y="17">
                <tspan fill="#00D2D4">ℹ</tspan> <tspan fill="#94a3b8">Bundling TypeScript &amp; React modules...</tspan>
              </text>
              <text y="34">
                <tspan fill="#34D399" fontWeight="700">✓</tspan> <tspan fill="#34D399">Build succeeded (184ms)</tspan> <tspan fill="#64748B">• 0 errors • SLA 99.99%</tspan>
              </text>
            </g>
          </g>

          {/* Tech Stack Chips Bar at Bottom of Left Panel */}
          <g transform="translate(14, 360)">
            <rect width="308" height="56" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.06)" />
            <text x="12" y="16" fill="#64748b" fontSize="8" fontWeight="700" letterSpacing="0.08em" style={{ textTransform: 'uppercase' }}>
              CORE ENTERPRISE STACK
            </text>

            {/* 5 Clean Stack Pills */}
            <g transform="translate(12, 24)">
              {/* React */}
              <rect width="48" height="20" rx="4" fill="rgba(0, 210, 212, 0.12)" stroke="rgba(0, 210, 212, 0.3)" />
              <text x="24" y="13.5" fill="#00D2D4" fontSize="8" fontWeight="700" textAnchor="middle">React</text>

              {/* TypeScript */}
              <g transform="translate(53, 0)">
                <rect width="66" height="20" rx="4" fill="rgba(49, 120, 198, 0.15)" stroke="rgba(49, 120, 198, 0.35)" />
                <text x="33" y="13.5" fill="#38BDF8" fontSize="8" fontWeight="700" textAnchor="middle">TypeScript</text>
              </g>

              {/* Node.js */}
              <g transform="translate(124, 0)">
                <rect width="52" height="20" rx="4" fill="rgba(62, 143, 42, 0.15)" stroke="rgba(62, 143, 42, 0.35)" />
                <text x="26" y="13.5" fill="#67C84A" fontSize="8" fontWeight="700" textAnchor="middle">Node.js</text>
              </g>

              {/* Docker */}
              <g transform="translate(181, 0)">
                <rect width="48" height="20" rx="4" fill="rgba(56, 189, 248, 0.12)" stroke="rgba(56, 189, 248, 0.3)" />
                <text x="24" y="13.5" fill="#38BDF8" fontSize="8" fontWeight="700" textAnchor="middle">Docker</text>
              </g>

              {/* AWS */}
              <g transform="translate(234, 0)">
                <rect width="48" height="20" rx="4" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.3)" />
                <text x="24" y="13.5" fill="#FBBF24" fontSize="8" fontWeight="700" textAnchor="middle">AWS</text>
              </g>
            </g>
          </g>
        </g>

        {/* ============================================================ */}
        {/* CENTRAL PIPELINE SIGNAL CONNECTORS (Code -> Live App)       */}
        {/* ============================================================ */}
        <g stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1.5">
          {/* Top Beam */}
          <path d="M352 140 L376 140" fill="none" />
          <path d="M352 140 L376 140" fill="none" stroke="#00D2D4" strokeWidth="2" className="dev-signal-dash" />

          {/* Middle Beam */}
          <path d="M352 235 L376 235" fill="none" />
          <path d="M352 235 L376 235" fill="none" stroke="#67C84A" strokeWidth="2" className="dev-signal-dash" />

          {/* Bottom Beam */}
          <path d="M352 320 L376 320" fill="none" />
          <path d="M352 320 L376 320" fill="none" stroke="#38BDF8" strokeWidth="2" className="dev-signal-dash" />
        </g>

        {/* Central Pipeline Micro Node Indicator */}
        <g transform="translate(358, 225)">
          <rect width="12" height="20" rx="6" fill="#041226" stroke="#67C84A" strokeWidth="1.5" />
          <line x1="6" y1="4" x2="6" y2="16" stroke="#67C84A" strokeWidth="1.2" />
        </g>

        {/* ============================================================ */}
        {/* PANEL 2: LIVE RUNNING ENTERPRISE APPLICATION (RIGHT - 100%)  */}
        {/* ============================================================ */}
        <g transform="translate(376, 20)">
          {/* Main App Container */}
          <rect
            width="348"
            height="430"
            rx="14"
            fill="url(#devAppBg)"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.2"
          />

          {/* App Header Bar */}
          <rect width="348" height="38" rx="14" fill="url(#devAppHeader)" />
          <rect y="22" width="348" height="16" fill="url(#devAppHeader)" />
          <line x1="0" y1="38" x2="348" y2="38" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* App Title */}
          <g transform="translate(14, 11)">
            {/* HexaLearn Gem Logo Icon */}
            <circle cx="8" cy="8" r="8" fill="rgba(62, 143, 42, 0.25)" stroke="#3E8F2A" strokeWidth="1" />
            <polygon points="8,3 12,7 8,13 4,7" fill="#67C84A" />
            <text
              x="22"
              y="12"
              fill="#ffffff"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-heading, Inter, sans-serif)"
            >
              HexaLearn enterprise portal
            </text>
          </g>

          {/* Live Production Status Pill */}
          <g transform="translate(230, 9)">
            <rect
              width="104"
              height="20"
              rx="10"
              fill="rgba(62, 143, 42, 0.22)"
              stroke="rgba(62, 143, 42, 0.5)"
              strokeWidth="1"
            />
            <circle cx="9" cy="10" r="2.8" fill="#67C84A" className="dev-live-beacon" />
            <text
              x="18"
              y="13.5"
              fill="#67C84A"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="var(--font-heading, Inter, sans-serif)"
            >
              Production live
            </text>
          </g>

          {/* ============================================================ */}
          {/* APP MODULE 1: APPLICATION PERFORMANCE & SLA TELEMETRY        */}
          {/* ============================================================ */}
          <g transform="translate(14, 48)">
            <rect
              width="320"
              height="140"
              rx="10"
              fill="url(#devGlassCard)"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />

            {/* Header Metrics */}
            <g transform="translate(12, 14)">
              <text fill="#94a3b8" fontSize="8.5" fontWeight="600" style={{ textTransform: 'uppercase' }} letterSpacing="0.06em">
                APPLICATION THROUGHPUT &amp; SLA
              </text>
              <text x="210" y="0" fill="#67C84A" fontSize="8.5" fontWeight="700">
                +42% OPTIMIZED
              </text>

              {/* 3 Metric Stat Values */}
              <text y="24" fill="#ffffff" fontSize="15" fontWeight="800" fontFamily="var(--font-heading, Inter, sans-serif)">
                48,250 <tspan fontSize="9" fontWeight="500" fill="#94a3b8">req/s</tspan>
              </text>
              <text x="110" y="24" fill="#00D2D4" fontSize="15" fontWeight="800" fontFamily="var(--font-heading, Inter, sans-serif)">
                16ms <tspan fontSize="9" fontWeight="500" fill="#94a3b8">latency</tspan>
              </text>
              <text x="215" y="24" fill="#67C84A" fontSize="15" fontWeight="800" fontFamily="var(--font-heading, Inter, sans-serif)">
                99.99% <tspan fontSize="9" fontWeight="500" fill="#94a3b8">uptime</tspan>
              </text>
            </g>

            {/* Live Telemetry Wave Chart */}
            <g transform="translate(12, 68)">
              {/* Grid Lines */}
              <line x1="0" y1="15" x2="296" y2="15" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />
              <line x1="0" y1="35" x2="296" y2="35" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />

              {/* Gradient Area */}
              <path
                d="M0 48 Q35 38 70 42 T140 24 T210 20 T260 8 T296 4 L296 56 L0 56 Z"
                fill="url(#devChartFill)"
              />

              {/* Smooth Stroke Line */}
              <path
                d="M0 48 Q35 38 70 42 T140 24 T210 20 T260 8 T296 4"
                fill="none"
                stroke="url(#devChartLine)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Peak Indicators */}
              <circle cx="210" cy="20" r="3" fill="#00D2D4" />
              <circle cx="296" cy="4" r="4" fill="#67C84A" filter="url(#devGreenGlow)" />
            </g>
          </g>

          {/* ============================================================ */}
          {/* APP MODULE 2: ROLE-BASED ACCESS CONTROL (RBAC)               */}
          {/* ============================================================ */}
          <g transform="translate(14, 198)">
            {/* Left Sub-Card: Role-Based Access Control */}
            <g>
              <rect
                width="154"
                height="146"
                rx="10"
                fill="url(#devGlassCard)"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
              />

              {/* Header */}
              <g transform="translate(10, 14)">
                <circle cx="8" cy="8" r="8" fill="rgba(0, 210, 212, 0.16)" />
                <path d="M8 4l3.5 1.5v2.8c0 2.2-1.4 4.2-3.5 5.1-2.1-.9-3.5-2.9-3.5-5.1V5.5L8 4z" stroke="#00D2D4" strokeWidth="1" fill="none" />
                <text x="21" y="8" fill="#ffffff" fontSize="9.5" fontWeight="700">Access control</text>
                <text x="21" y="18" fill="#94a3b8" fontSize="7.5" fontWeight="500">RBAC &amp; SSO auth</text>
              </g>

              {/* Toggle 1: Admin Console */}
              <g transform="translate(10, 46)">
                <rect width="134" height="24" rx="5" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.06)" />
                <text x="7" y="15.5" fill="#e2e8f0" fontSize="8.5" fontWeight="600">Admin console</text>
                <rect x="98" y="5" width="28" height="14" rx="7" fill="#3E8F2A" />
                <circle cx="118" cy="12" r="4.5" fill="#ffffff" />
              </g>

              {/* Toggle 2: HR Systems SSO */}
              <g transform="translate(10, 76)">
                <rect width="134" height="24" rx="5" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.06)" />
                <text x="7" y="15.5" fill="#e2e8f0" fontSize="8.5" fontWeight="600">HR systems SSO</text>
                <rect x="98" y="5" width="28" height="14" rx="7" fill="#00D2D4" />
                <circle cx="118" cy="12" r="4.5" fill="#ffffff" />
              </g>

              {/* Status Note */}
              <g transform="translate(10, 115)">
                <text fill="#67C84A" fontSize="8" fontWeight="600">
                  ✓ SAML 2.0/OIDC active
                </text>
                <text y="12" fill="#94a3b8" fontSize="7.5" fontWeight="500">
                  Zero-trust boundary
                </text>
              </g>
            </g>

            {/* Right Sub-Card: Data Architecture & Pipeline */}
            <g transform="translate(166, 0)">
              <rect
                width="154"
                height="146"
                rx="10"
                fill="url(#devGlassCard)"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
              />

              {/* Header */}
              <g transform="translate(10, 14)">
                <circle cx="8" cy="8" r="8" fill="rgba(62, 143, 42, 0.2)" />
                <ellipse cx="8" cy="6" rx="4" ry="1.5" stroke="#67C84A" strokeWidth="1" fill="none" />
                <path d="M4 6v2.5c0 .8 1.8 1.5 4 1.5s4-.7 4-1.5V6" stroke="#67C84A" strokeWidth="1" fill="none" />
                <path d="M4 8.5v2.5c0 .8 1.8 1.5 4 1.5s4-.7 4-1.5V8.5" stroke="#67C84A" strokeWidth="1" fill="none" />
                <text x="21" y="8" fill="#ffffff" fontSize="9.5" fontWeight="700">Data pipeline</text>
                <text x="21" y="18" fill="#94a3b8" fontSize="7.5" fontWeight="500">PostgreSQL + cache</text>
              </g>

              {/* Status Row 1 */}
              <g transform="translate(10, 46)">
                <rect width="134" height="24" rx="5" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.06)" />
                <text x="7" y="15.5" fill="#e2e8f0" fontSize="8.5" fontWeight="600">Event bus</text>
                <text x="126" y="15.5" fill="#38BDF8" fontSize="8" fontWeight="700" textAnchor="end">Kafka 100%</text>
              </g>

              {/* Status Row 2 */}
              <g transform="translate(10, 76)">
                <rect width="134" height="24" rx="5" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.06)" />
                <text x="7" y="15.5" fill="#e2e8f0" fontSize="8.5" fontWeight="600">DB replica</text>
                <text x="126" y="15.5" fill="#67C84A" fontSize="8" fontWeight="700" textAnchor="end">0ms lag</text>
              </g>

              {/* Status Note */}
              <g transform="translate(10, 115)">
                <text fill="#38BDF8" fontSize="8" fontWeight="600">
                  ✓ Multi-region sync
                </text>
                <text y="12" fill="#94a3b8" fontSize="7.5" fontWeight="500">
                  Auto-failover enabled
                </text>
              </g>
            </g>
          </g>

          {/* ============================================================ */}
          {/* APP MODULE 3: BOTTOM GOVERNANCE BADGE STRIP                  */}
          {/* ============================================================ */}
          <g transform="translate(14, 356)">
            <rect width="320" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.06)" />
            <text x="12" y="16" fill="#64748b" fontSize="8" fontWeight="700" letterSpacing="0.08em" style={{ textTransform: 'uppercase' }}>
              DEPLOYMENT &amp; COMPLIANCE STATUS
            </text>

            <g transform="translate(12, 26)">
              {/* Badge 1: ISO 27001 */}
              <rect width="138" height="22" rx="5" fill="rgba(62, 143, 42, 0.15)" stroke="rgba(62, 143, 42, 0.35)" />
              <text x="69" y="14.5" fill="#67C84A" fontSize="8.5" fontWeight="700" textAnchor="middle">
                {iso27001Label}
              </text>

              {/* Badge 2: WCAG 508 */}
              <g transform="translate(146, 0)">
                <rect width="150" height="22" rx="5" fill="rgba(0, 210, 212, 0.12)" stroke="rgba(0, 210, 212, 0.3)" />
                <text x="75" y="14.5" fill="#00D2D4" fontSize="8" fontWeight="700" textAnchor="middle">
                  WCAG, ADA, and 508
                </text>
              </g>
            </g>
          </g>
        </g>
      </svg>

      {/* Mobile Responsive Layout (Screens <= 768px) - Zero Horizontal Scrolling */}
      <div className="ent-mobile-flow">
        {/* Module 1: Code Architecture (IDE Preview) */}
        <div
          style={{
            backgroundColor: '#07162e',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            overflow: 'hidden',
            boxShadow: '0 12px 30px rgba(0, 10, 30, 0.5)'
          }}
        >
          {/* Editor Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.65rem 0.85rem',
              backgroundColor: '#0d264e',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#EF4444' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#F59E0B' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#10B981' }} />
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginLeft: '0.5rem',
                  padding: '0.15rem 0.5rem',
                  backgroundColor: '#061226',
                  borderRadius: '4px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  color: '#e2e8f0'
                }}
              >
                <span style={{ backgroundColor: '#3178C6', color: '#ffffff', fontSize: '0.65rem', padding: '0.05rem 0.25rem', borderRadius: '2px', fontWeight: 800 }}>TS</span>
                EnterpriseApp.tsx
              </div>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'monospace' }}>git:main</span>
          </div>

          {/* Syntax Code Body */}
          <div
            style={{
              padding: '1rem',
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.78rem',
              lineHeight: 1.6,
              color: '#F8FAFC'
            }}
          >
            <div><span style={{ color: '#38BDF8' }}>import</span> &#123; EnterpriseApp &#125; <span style={{ color: '#38BDF8' }}>from</span> <span style={{ color: '#67C84A' }}>'@hexalearn'</span>;</div>
            <div style={{ marginTop: '0.25rem' }}><span style={{ color: '#38BDF8' }}>export const</span> <span style={{ color: '#60A5FA' }}>app</span> = <span style={{ color: '#38BDF8' }}>new</span> <span style={{ color: '#FBBF24' }}>EnterpriseApp</span>(&#123;</div>
            <div style={{ paddingLeft: '1rem' }}><span style={{ color: '#94A3B8' }}>security:</span> <span style={{ color: '#67C84A' }}>'RBAC + SSO'</span>,</div>
            <div style={{ paddingLeft: '1rem' }}><span style={{ color: '#94A3B8' }}>compliance:</span> <span style={{ color: '#67C84A' }}>{`'${iso27001Label}'`}</span>,</div>
            <div style={{ paddingLeft: '1rem' }}><span style={{ color: '#94A3B8' }}>sla:</span> <span style={{ color: '#A78BFA' }}>'99.99%'</span></div>
            <div>&#125;);</div>
            <div style={{ marginTop: '0.25rem' }}><span style={{ color: '#F8FAFC' }}>app.</span><span style={{ color: '#34D399' }}>deployProduction</span>();</div>
          </div>

          {/* Terminal Box */}
          <div
            style={{
              backgroundColor: '#020712',
              padding: '0.65rem 0.85rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem'
            }}
          >
            <div style={{ color: '#cbd5e1' }}>
              <span style={{ color: '#67C84A', fontWeight: 800 }}>➜</span> <span style={{ color: '#38BDF8' }}>hexalearn-cli</span> deploy --stage=prod
            </div>
            <div style={{ color: '#34D399', marginTop: '0.2rem', fontWeight: 600 }}>
              ✓ Build succeeded (184ms) • 0 errors • SLA 99.99%
            </div>
          </div>

          {/* Stack Pills Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              padding: '0.65rem 0.85rem',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)'
            }}
          >
            <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.18rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(0, 210, 212, 0.12)', color: '#00D2D4' }}>React</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.18rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(49, 120, 198, 0.15)', color: '#38BDF8' }}>TypeScript</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.18rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(62, 143, 42, 0.15)', color: '#67C84A' }}>Node.js</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.18rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.12)', color: '#38BDF8' }}>Docker</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '0.18rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(245, 158, 11, 0.12)', color: '#FBBF24' }}>AWS</span>
          </div>
        </div>

        {/* Central Pipeline Beam */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            color: '#67C84A',
            fontSize: '0.78rem',
            fontWeight: 700
          }}
        >
          <span style={{ width: '2px', height: '14px', backgroundColor: '#67C84A' }} />
          <span>Continuous code-to-cloud deployment</span>
          <span style={{ width: '2px', height: '14px', backgroundColor: '#67C84A' }} />
        </div>

        {/* Module 2: Live Running Enterprise Portal */}
        <div
          style={{
            backgroundColor: '#0a1d3b',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            overflow: 'hidden',
            boxShadow: '0 16px 36px rgba(0, 10, 30, 0.55)'
          }}
        >
          {/* App Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem 1rem',
              backgroundColor: '#102d5a',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A', boxShadow: '0 0 10px #67C84A' }} />
              <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff' }}>
                HexaLearn enterprise portal
              </span>
            </div>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#67C84A',
                backgroundColor: 'rgba(62, 143, 42, 0.22)',
                padding: '0.2rem 0.55rem',
                borderRadius: '9999px',
                border: '1px solid rgba(62, 143, 42, 0.5)'
              }}
            >
              • Production live
            </span>
          </div>

          <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {/* Live Throughput Metrics */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: '10px',
                padding: '0.85rem',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  PERFORMANCE &amp; SLA
                </span>
                <span style={{ fontSize: '0.74rem', color: '#67C84A', fontWeight: 800 }}>
                  +42% OPTIMIZED
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '0.65rem' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>48.2k</div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>req/sec</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#00D2D4' }}>16ms</div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>P95 latency</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#67C84A' }}>99.99%</div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>uptime SLA</div>
                </div>
              </div>

              {/* Sparkline Chart */}
              <svg viewBox="0 0 300 45" style={{ width: '100%', height: '32px', display: 'block' }}>
                <defs>
                  <linearGradient id="mobEntWaveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00D2D4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points="0,40 40,32 80,36 140,18 200,22 250,8 300,4 300,45 0,45" fill="url(#mobEntWaveGrad)" />
                <path d="M0,40 L40,32 L80,36 L140,18 L200,22 L250,8 L300,4" fill="none" stroke="#00D2D4" strokeWidth="2" />
                <circle cx="300" cy="4" r="3" fill="#67C84A" />
              </svg>
            </div>

            {/* Access Control & Data Architecture Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
              {/* Access Control Card */}
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '10px',
                  padding: '0.75rem',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.45rem' }}>
                  Access control
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.72rem', color: '#cbd5e1' }}>
                  <span>Admin SSO</span>
                  <span style={{ color: '#67C84A', fontWeight: 700 }}>ON</span>
                </div>
                <div style={{ fontSize: '0.68rem', color: '#67C84A', fontWeight: 600 }}>
                  ✓ SAML 2.0/OIDC
                </div>
              </div>

              {/* Data Pipeline Card */}
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '10px',
                  padding: '0.75rem',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.45rem' }}>
                  Data pipeline
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.72rem', color: '#cbd5e1' }}>
                  <span>DB Replica</span>
                  <span style={{ color: '#00D2D4', fontWeight: 700 }}>0ms</span>
                </div>
                <div style={{ fontSize: '0.68rem', color: '#38BDF8', fontWeight: 600 }}>
                  ✓ Kafka Bus 100%
                </div>
              </div>
            </div>

            {/* Compliance Badge Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <span style={{ fontSize: '0.74rem', color: '#67C84A', fontWeight: 700 }}>
                {iso27001Label}
              </span>
              <span style={{ fontSize: '0.74rem', color: '#00D2D4', fontWeight: 700 }}>
                WCAG, ADA, and 508
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
