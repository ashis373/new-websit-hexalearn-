import React from 'react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface WebAppCloudPipelineConsoleProps {
  className?: string;
  style?: React.CSSProperties;
}

export const WebAppCloudPipelineConsole: React.FC<WebAppCloudPipelineConsoleProps> = ({
  className = '',
  style
}) => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <div
      className={`web-cloud-pipeline-console-wrapper ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '620px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxSizing: 'border-box',
        ...style
      }}
    >
      <style>{`
        .dash-flow-line {
          stroke-dasharray: 8 12;
          animation: webDashFlow 16s linear infinite;
        }
        @keyframes webDashFlow {
          to { stroke-dashoffset: -320; }
        }
        .pulse-green-glow {
          animation: webGreenPulse 4s infinite ease-in-out;
        }
        @keyframes webGreenPulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.03); }
        }
      `}</style>

      {/* Ambient Radial Glow */}
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          background: 'radial-gradient(circle, rgba(103, 200, 74, 0.22) 0%, rgba(0, 210, 212, 0.16) 40%, transparent 70%)',
          filter: 'blur(35px)',
          zIndex: 1,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Bespoke Interactive Architectural Console Frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px -12px rgba(0, 18, 56, 0.55), 0 0 35px rgba(103, 200, 74, 0.15)',
          border: '1.5px solid rgba(0, 69, 147, 0.35)',
          backgroundColor: '#000e24'
        }}
      >
        {/* Console Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.65rem',
            padding: '0.75rem 1.15rem',
            backgroundColor: 'rgba(0, 18, 56, 0.95)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.75)', letterSpacing: '0.04em' }}>
              WEB APP CLOUD PIPELINE
            </span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.22rem 0.6rem', borderRadius: '4px', backgroundColor: 'rgba(103, 200, 74, 0.12)', border: '1px solid rgba(103, 200, 74, 0.25)', flexShrink: 0 }}>
            <span style={{ width: '7px', height: '7px', minWidth: '7px', minHeight: '7px', flexShrink: 0, display: 'inline-block', borderRadius: '50%', backgroundColor: '#67C84A', boxShadow: '0 0 8px #67C84A' }} />
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#67C84A', letterSpacing: '0.05em' }}>
              LIVE ARCHITECTURE
            </span>
          </div>
        </div>

        {/* Pure SVG Cloud Web App Architecture Visualizer */}
        <div style={{ padding: '1rem', position: 'relative' }}>
          <svg
            viewBox="0 0 560 370"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          >
            {/* Definitions for Gradients and Filters */}
            <defs>
              <linearGradient id="cardGradConsole" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#001a45" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#000e24" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="accentGreenGradConsole" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#67C84A" />
                <stop offset="100%" stopColor="#3E8F2A" />
              </linearGradient>
              <linearGradient id="accentCyanGradConsole" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00d2d4" />
                <stop offset="100%" stopColor="#004593" />
              </linearGradient>
              <filter id="glowGreenConsole" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Outer Circuit Frame Grid */}
            <rect x="10" y="10" width="540" height="350" rx="12" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" strokeDasharray="6 6" />

            {/* Central Data Bus Lines */}
            <path d="M 280 95 L 280 145" stroke="#00d2d4" strokeWidth="2" strokeDasharray="4 4" className="dash-flow-line" />
            <path d="M 280 215 L 280 265" stroke="#67C84A" strokeWidth="2" strokeDasharray="4 4" className="dash-flow-line" />
            <path d="M 165 180 L 395 180" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.5" />

            {/* Branch Buses */}
            <path d="M 95 95 L 95 145" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1.5" />
            <path d="M 465 95 L 465 145" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="1.5" />
            <path d="M 95 215 L 95 265" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1.5" />
            <path d="M 465 215 L 465 265" stroke="rgba(103, 200, 74, 0.6)" strokeWidth="1.5" />

            {/* =================================================== */}
            {/* TIER 1: CLIENT & EDGE PRESENTATION (TOP)            */}
            {/* =================================================== */}
            {/* Node 1.1: Web App / Next.js SSR (Center) */}
            <g transform="translate(195, 30)">
              <rect width="170" height="65" rx="10" fill="url(#cardGradConsole)" stroke="#00d2d4" strokeWidth="1.5" />
              <circle cx="20" cy="22" r="8" fill="rgba(0, 210, 212, 0.15)" />
              <path d="M 16 22 L 20 26 L 25 18" stroke="#00d2d4" strokeWidth="1.5" fill="none" />
              <text x="35" y="24" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">React 19/Next.js</text>
              <text x="35" y="40" fill="#94a3b8" fontSize="10" fontFamily="var(--font-sans, system-ui, sans-serif)">SSR &amp; fluid responsive</text>
              <rect x="15" y="49" width="140" height="4" rx="2" fill="rgba(0, 210, 212, 0.2)" />
              <rect x="15" y="49" width="105" height="4" rx="2" fill="#00d2d4" />
            </g>

            {/* Node 1.2: Global CloudFront Edge (Left) */}
            <g transform="translate(25, 35)">
              <rect width="140" height="60" rx="8" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              <text x="14" y="26" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">CloudFront CDN</text>
              <text x="14" y="44" fill="#38bdf8" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">Edge cache &amp; WAF</text>
            </g>

            {/* Node 1.3: PWA / Mobile Node (Right) */}
            <g transform="translate(395, 35)">
              <rect width="140" height="60" rx="8" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              <text x="14" y="26" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">PWA mobile client</text>
              <text x="14" y="44" fill="#67C84A" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">Offline sync &amp; service</text>
            </g>

            {/* =================================================== */}
            {/* TIER 2: CONTAINERIZED MICROSERVICES (MIDDLE)        */}
            {/* =================================================== */}
            {/* Node 2.1: API Gateway & GraphQL Router (Center) */}
            <g transform="translate(180, 145)">
              <rect width="200" height="70" rx="10" fill="url(#cardGradConsole)" stroke="#67C84A" strokeWidth="2" filter="url(#glowGreenConsole)" />
              <circle cx="22" cy="24" r="8" fill="rgba(103, 200, 74, 0.2)" />
              <circle cx="22" cy="24" r="4" fill="#67C84A" />
              <text x="38" y="26" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">API gateway cluster</text>
              <text x="38" y="42" fill="#67C84A" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">REST · GraphQL · JWT</text>
              <text x="38" y="56" fill="#cbd5e1" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">Zero-trust token auth</text>
            </g>

            {/* Node 2.2: Auth & SSO Gateway (Left) */}
            <g transform="translate(25, 145)">
              <rect width="140" height="70" rx="8" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              <text x="14" y="24" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">Auth &amp; SSO</text>
              <text x="14" y="40" fill="#00d2d4" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">SAML 2.0/OAuth2</text>
              <text x="14" y="54" fill="#94a3b8" fontSize="9" fontFamily="var(--font-sans, system-ui, sans-serif)">Multi-tenant RBAC</text>
            </g>

            {/* Node 2.3: Real-Time WebSocket Broker (Right) */}
            <g transform="translate(395, 145)">
              <rect width="140" height="70" rx="8" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              <text x="14" y="24" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">Event stream</text>
              <text x="14" y="40" fill="#67C84A" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">WebSockets &amp; events</text>
              <text x="14" y="54" fill="#94a3b8" fontSize="9" fontFamily="var(--font-sans, system-ui, sans-serif)">&lt;10ms sync latency</text>
            </g>

            {/* =================================================== */}
            {/* TIER 3: ENTERPRISE CLOUD DATA & STORAGE (BOTTOM)    */}
            {/* =================================================== */}
            {/* Node 3.1: High-Performance PostgreSQL Cluster (Center) */}
            <g transform="translate(195, 265)">
              <rect width="170" height="68" rx="10" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.2" />
              <text x="16" y="25" fill="#ffffff" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">PostgreSQL cluster</text>
              <text x="16" y="41" fill="#cbd5e1" fontSize="10" fontFamily="var(--font-sans, system-ui, sans-serif)">AES-256 encrypted</text>
              <text x="16" y="56" fill="#67C84A" fontSize="9.5" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">{iso27001Fact.display || 'ISO/IEC 27001:2022'}</text>
            </g>

            {/* Node 3.2: Redis In-Memory Cache (Left) */}
            <g transform="translate(25, 265)">
              <rect width="140" height="68" rx="8" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              <text x="14" y="25" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">Redis cache</text>
              <text x="14" y="41" fill="#67C84A" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">Sub-ms queries</text>
              <text x="14" y="56" fill="#94a3b8" fontSize="9" fontFamily="var(--font-sans, system-ui, sans-serif)">Session &amp; rate limit</text>
            </g>

            {/* Node 3.3: AWS ECS / DevOps CI/CD (Right) */}
            <g transform="translate(395, 265)">
              <rect width="140" height="68" rx="8" fill="url(#cardGradConsole)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
              <text x="14" y="25" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, system-ui, sans-serif)">AWS ECS/DevOps</text>
              <text x="14" y="41" fill="#00d2d4" fontSize="9.5" fontFamily="var(--font-sans, system-ui, sans-serif)">Auto-scaling pods</text>
              <text x="14" y="56" fill="#94a3b8" fontSize="9" fontFamily="var(--font-sans, system-ui, sans-serif)">Zero-downtime deploy</text>
            </g>

            {/* Traveling Signal Pulse Indicators */}
            <circle cx="280" cy="120" r="3" fill="#00d2d4">
              <animate attributeName="cy" values="95;145" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="280" cy="240" r="3" fill="#67C84A">
              <animate attributeName="cy" values="215;265" dur="1.5s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>

        {/* Console Footer Status Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.65rem 1.15rem',
            backgroundColor: 'rgba(0, 10, 32, 0.95)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '0.72rem',
            color: 'rgba(255, 255, 255, 0.75)',
            fontFamily: 'var(--font-sans, system-ui, sans-serif)'
          }}
        >
          <span>Throughput: 120k req/sec</span>
          <span style={{ color: '#67C84A', fontWeight: 700 }}>Latency: 18ms</span>
          <span>SLA: 99.9% uptime</span>
        </div>
      </div>
    </div>
  );
};
