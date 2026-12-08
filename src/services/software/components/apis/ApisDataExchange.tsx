import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  RefreshCw,
  Activity,
  Lock,
  Database,
  CheckCircle2,
  Layers,
  FileText,
  ArrowRight
} from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface DataExchangePillar {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  metric: string;
  metricLabel: string;
  summary: string;
  specs: string[];
  gateName: string;
  gateSubtitle: string;
  gateType: 'top' | 'bottom';
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties; strokeWidth?: number }>;
}

export const ApisDataExchange: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>('pillar-01');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const pillars: DataExchangePillar[] = [
    {
      id: 'pillar-01',
      step: '01',
      title: 'Authentication and authorization',
      subtitle: 'Zero-trust API security',
      metric: '100%',
      metricLabel: 'Zero-trust verified',
      summary: 'Protect integration endpoints using OAuth 2.0 Mutual TLS (mTLS), scoped API tokens, HMAC signature verification, and automated cryptographic key rotation.',
      specs: [
        'OAuth 2.0/JWT with cryptographic scope isolation',
        'HMAC webhook payload signature validation',
        'Mutual TLS (mTLS) client certificate verification',
        'Automated key rotation & dead-man security switch'
      ],
      gateName: 'HMAC & token cryptography gate',
      gateSubtitle: 'Validates payload hash & rotating keys',
      gateType: 'top',
      accentColor: '#0284c7',
      accentBg: '#eff6ff',
      accentBorder: '#bfdbfe',
      icon: Lock
    },
    {
      id: 'pillar-02',
      step: '02',
      title: 'Webhooks and scheduled synchronization',
      subtitle: 'Hybrid event architectures',
      metric: '<50ms',
      metricLabel: 'Event dispatch latency',
      summary: 'Combine event-driven real-time webhooks for instantaneous updates with scheduled batch delta-syncs to ensure no transactional changes are missed during network partitions.',
      specs: [
        'Real-time webhook dispatcher with exponential retries',
        'Automated delta-sync cron workers & timestamp diffs',
        'Transactional outbox pattern guaranteeing delivery',
        'Dynamic rate limiting & adaptive throttling queues'
      ],
      gateName: 'Outbox transaction integrity',
      gateSubtitle: 'Prevents phantom writes & duplicate payloads',
      gateType: 'bottom',
      accentColor: '#3E8F2A',
      accentBg: '#f0fdf4',
      accentBorder: '#bbf7d0',
      icon: Zap
    },
    {
      id: 'pillar-03',
      step: '03',
      title: 'Error handling, retries, and reconciliation',
      subtitle: 'Guaranteed message durability',
      metric: '99.999%',
      metricLabel: 'Message delivery durability',
      summary: 'Prevent data divergence using distributed Dead-Letter Queues (DLQ), automated exponential backoff retries, and nightly automated ledger reconciliation checks.',
      specs: [
        'Apache Kafka/AWS SQS distributed Dead-Letter Queues (DLQ)',
        'Exponential backoff with randomized jitter retry loops',
        'Automated ledger reconciliation bots & anomaly alerts',
        'Idempotency keys ensuring exactly-once execution'
      ],
      gateName: 'Distributed Dead-Letter Queue (DLQ)',
      gateSubtitle: 'Catches failures & triggers automated retries',
      gateType: 'top',
      accentColor: '#d97706',
      accentBg: '#fef3c7',
      accentBorder: '#fde68a',
      icon: RefreshCw
    },
    {
      id: 'pillar-04',
      step: '04',
      title: 'Logging, monitoring, and API documentation',
      subtitle: 'Complete operational visibility',
      metric: '<80ms',
      metricLabel: 'P99 SLA latency target',
      summary: 'Maintain complete traceability with OpenTelemetry distributed request tracing, automated OpenAPI 3.1 interactive portals, and real-time P99 SLA alerts.',
      specs: [
        'OpenTelemetry & Datadog end-to-end request tracing',
        'Interactive OpenAPI 3.1 & Swagger developer portal',
        'Automated SLA breach notifications via Slack & PagerDuty',
        'Immutable audit ledgers verifying every data payload'
      ],
      gateName: 'Immutable audit ledger & P99 alerts',
      gateSubtitle: 'Records every payload with timestamp verification',
      gateType: 'bottom',
      accentColor: '#0284c7',
      accentBg: '#eff6ff',
      accentBorder: '#bfdbfe',
      icon: Activity
    }
  ];

  const activePillar = pillars.find(p => p.id === activePillarId) || pillars[0];

  return (
    <section
      id="section-data-exchange"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <style>{`
        @keyframes dataFlowPulse {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes beaconGlowPulse {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        .data-stream-conduit {
          stroke-dasharray: 6 5;
          animation: dataFlowPulse 2s linear infinite;
        }
        .pillar-beacon-node {
          animation: beaconGlowPulse 2.2s ease-in-out infinite;
          transform-origin: center;
        }
        .pillar-card-interactive {
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .pillar-card-interactive:hover {
          filter: drop-shadow(0 8px 18px rgba(62, 143, 42, 0.18));
        }

        /* Viewport switching */
        .exchange-desktop-svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .exchange-mobile-view {
          display: none;
        }
        .exchange-inspector-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
          gap: 2.5rem;
          align-items: center;
        }
        @media (max-width: 960px) {
          .exchange-desktop-svg {
            display: none !important;
          }
          .exchange-mobile-view {
            display: flex !important;
            flex-direction: column;
            gap: 1rem;
          }
          .exchange-inspector-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <RefreshCw size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>RELIABLE DATA EXCHANGE</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            From integration to operational control
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Ensure every API transaction between your core applications is encrypted, verified, idempotently executed, and monitored for 99.999% reliability.
          </p>
        </div>

        {/* =========================================================================
            STATE-OF-THE-ART INTERACTIVE DATA HIGHWAY PIPELINE (DESKTOP)
            - Pure white background with streaming data conduits
            - Interconnected 4 reliability pillars
            - Alternating top & bottom verification gates
        ========================================================================= */}
        <div
          style={{
            position: 'relative',
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #e2e8f0',
            padding: '2.5rem 1.5rem',
            boxShadow: '0 8px 30px rgba(0, 23, 56, 0.05)',
            marginBottom: '2rem'
          }}
        >
          {/* Instructions Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.5rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#3E8F2A' }} />
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#001738',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                LIVE DATA HIGHWAY ARCHITECTURE
              </span>
            </div>
            <span
              style={{
                fontSize: '0.75rem',
                color: '#64748b',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Click any architecture node to inspect technical safeguards
            </span>
          </div>

          <svg
            className="exchange-desktop-svg"
            viewBox="0 0 1160 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ overflow: 'visible' }}
          >
            <defs>
              <filter id="nodeShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#001738" floodOpacity="0.06" />
              </filter>
            </defs>

            {/* Background Subtle Blueprint Grid Lines */}
            <g opacity="0.4" stroke="#f1f5f9" strokeWidth="1">
              <line x1="50" y1="190" x2="1110" y2="190" />
              <line x1="150" y1="20" x2="150" y2="360" />
              <line x1="435" y1="20" x2="435" y2="360" />
              <line x1="720" y1="20" x2="720" y2="360" />
              <line x1="1005" y1="20" x2="1005" y2="360" />
            </g>

            {/* 1. MAIN HORIZONTAL DATA CONDUITS WITH TRAVELING STREAM PACKETS */}
            {/* Conduit 1 -> 2 */}
            <line x1="245" y1="190" x2="340" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="245" y1="190" x2="340" y2="190" stroke="#0284c7" strokeWidth="3" className="data-stream-conduit" />
            <polygon points="334,186 342,190 334,194" fill="#0284c7" />

            {/* Conduit 2 -> 3 */}
            <line x1="530" y1="190" x2="625" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="530" y1="190" x2="625" y2="190" stroke="#3E8F2A" strokeWidth="3" className="data-stream-conduit" />
            <polygon points="619,186 627,190 619,194" fill="#3E8F2A" />

            {/* Conduit 3 -> 4 */}
            <line x1="815" y1="190" x2="910" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="815" y1="190" x2="910" y2="190" stroke="#d97706" strokeWidth="3" className="data-stream-conduit" />
            <polygon points="904,186 912,190 904,194" fill="#d97706" />

            {/* 2. ALTERNATING TOP & BOTTOM VERIFICATION GATES */}

            {/* Gate 1 (Top Above Pillar 01): HMAC & Token Cryptography Gate */}
            <g transform="translate(55, 25)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="1.2"
                filter="url(#nodeShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <path d="M 28 20 C 25.5 20 24 21.5 24 24 L 24 26 L 22 26 L 22 34 L 34 34 L 34 26 L 32 26 L 32 24 C 32 21.5 30.5 20 28 20 Z M 26 26 L 26 24 C 26 22.5 27 22 28 22 C 29 22 30 22.5 30 24 L 30 26 Z" fill="#0284c7" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Cryptography gate</text>
              <text x="50" y="38" fill="#64748b" fontSize="8.5" fontWeight="500">OAuth 2.0 & mTLS check</text>
            </g>
            <line x1="150" y1="81" x2="150" y2="125" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="147,120 150,126 153,120" fill="#0284c7" />

            {/* Gate 2 (Bottom Below Pillar 02): Outbox Transaction Integrity */}
            <g transform="translate(340, 298)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#f0fdf4"
                stroke="#bbf7d0"
                strokeWidth="1.2"
                filter="url(#nodeShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#86efac" strokeWidth="1" />
              <path d="M 28 19 L 24 27 L 27 27 L 26 33 L 32 25 L 29 25 Z" fill="#3E8F2A" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Outbox integrity</text>
              <text x="50" y="38" fill="#15803d" fontSize="8.5" fontWeight="500">Guaranteed webhook delivery</text>
            </g>
            <line x1="435" y1="255" x2="435" y2="298" stroke="#3E8F2A" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="432,292 435,298 438,292" fill="#3E8F2A" />

            {/* Gate 3 (Top Above Pillar 03): Distributed DLQ Gate */}
            <g transform="translate(625, 25)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#fef3c7"
                stroke="#fde68a"
                strokeWidth="1.2"
                filter="url(#nodeShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#fcd34d" strokeWidth="1" />
              <path d="M 28 20 A 8 8 0 1 1 20 28" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
              <polygon points="28,17 32,21 28,24" fill="#d97706" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Distributed DLQ</text>
              <text x="50" y="38" fill="#b45309" fontSize="8.5" fontWeight="500">Automated retry buffer</text>
            </g>
            <line x1="720" y1="81" x2="720" y2="125" stroke="#d97706" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="717,120 720,126 723,120" fill="#d97706" />

            {/* Gate 4 (Bottom Below Pillar 04): Immutable Audit & P99 Alerts */}
            <g transform="translate(910, 298)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#eff6ff"
                stroke="#bfdbfe"
                strokeWidth="1.2"
                filter="url(#nodeShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
              <path d="M 21 28 L 25 24 L 28 27 L 34 20" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Immutable audit</text>
              <text x="50" y="38" fill="#0369a1" fontSize="8.5" fontWeight="500">P99 SLA real-time trace</text>
            </g>
            <line x1="1005" y1="255" x2="1005" y2="298" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="1002,292 1005,298 1008,292" fill="#0284c7" />

            {/* 3. FOUR CORE INTERACTIVE ARCHITECTURE NODES */}

            {/* NODE 01: Zero-Trust Security */}
            <g
              className="pillar-card-interactive"
              onClick={() => setActivePillarId('pillar-01')}
              transform="translate(55, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activePillarId === 'pillar-01' ? '#ffffff' : '#f8fafc'}
                stroke={activePillarId === 'pillar-01' ? '#0284c7' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-01' ? '2.5' : '1.5'}
                filter="url(#nodeShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <text x="44" y="28" fill="#0284c7" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 01</text>
              <circle cx="168" cy="24" r="4" fill="#0284c7" className="pillar-beacon-node" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#eff6ff" />
                <path d="M 18 11 C 15 11 13 13 13 16 L 13 18 L 11 18 L 11 27 L 25 27 L 25 18 L 23 18 L 23 16 C 23 13 21 11 18 11 Z M 15 18 L 15 16 C 15 14.5 16.2 13.5 18 13.5 C 19.8 13.5 21 14.5 21 16 L 21 18 Z" fill="#0284c7" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Zero-trust security</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">mTLS & OAuth 2.0</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#f0f9ff" stroke="#e0f2fe" strokeWidth="1" />
              <text x="95" y="108" fill="#0369a1" fontSize="9.5" fontWeight="800" textAnchor="middle">100% cryptographic trust</text>
            </g>

            {/* NODE 02: Hybrid Sync & Event Engine */}
            <g
              className="pillar-card-interactive"
              onClick={() => setActivePillarId('pillar-02')}
              transform="translate(340, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activePillarId === 'pillar-02' ? '#ffffff' : '#f8fafc'}
                stroke={activePillarId === 'pillar-02' ? '#3E8F2A' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-02' ? '2.5' : '1.5'}
                filter="url(#nodeShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
              <text x="44" y="28" fill="#3E8F2A" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 02</text>
              <circle cx="168" cy="24" r="4" fill="#3E8F2A" className="pillar-beacon-node" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#f0fdf4" />
                <path d="M 19 8 L 11 18 L 17 18 L 15 28 L 25 16 L 19 16 Z" fill="#3E8F2A" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Event dispatcher</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">Webhooks & delta sync</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#f0fdf4" stroke="#dcfce7" strokeWidth="1" />
              <text x="95" y="108" fill="#15803d" fontSize="9.5" fontWeight="800" textAnchor="middle">&lt;50ms dispatch latency</text>
            </g>

            {/* NODE 03: Message Durability & DLQ */}
            <g
              className="pillar-card-interactive"
              onClick={() => setActivePillarId('pillar-03')}
              transform="translate(625, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activePillarId === 'pillar-03' ? '#ffffff' : '#f8fafc'}
                stroke={activePillarId === 'pillar-03' ? '#d97706' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-03' ? '2.5' : '1.5'}
                filter="url(#nodeShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#fef3c7" stroke="#fde68a" strokeWidth="1" />
              <text x="44" y="28" fill="#d97706" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 03</text>
              <circle cx="168" cy="24" r="4" fill="#d97706" className="pillar-beacon-node" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#fef3c7" />
                <path d="M 18 10 A 8 8 0 1 1 11 18" fill="none" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="18,7 23,11 18,15" fill="#d97706" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Message durability</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">DLQ & retry loops</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#fef3c7" stroke="#fef08a" strokeWidth="1" />
              <text x="95" y="108" fill="#b45309" fontSize="9.5" fontWeight="800" textAnchor="middle">99.999% durability SLA</text>
            </g>

            {/* NODE 04: Observability & Reconciled Audit */}
            <g
              className="pillar-card-interactive"
              onClick={() => setActivePillarId('pillar-04')}
              transform="translate(910, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activePillarId === 'pillar-04' ? '#ffffff' : '#f8fafc'}
                stroke={activePillarId === 'pillar-04' ? '#0284c7' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-04' ? '2.5' : '1.5'}
                filter="url(#nodeShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <text x="44" y="28" fill="#0284c7" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 04</text>
              <circle cx="168" cy="24" r="4" fill="#0284c7" className="pillar-beacon-node" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#eff6ff" />
                <path d="M 10 20 L 14 15 L 18 22 L 23 13 L 27 18" fill="none" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Operational visibility</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">OpenTelemetry & audit</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#eff6ff" stroke="#dbeafe" strokeWidth="1" />
              <text x="95" y="108" fill="#0369a1" fontSize="9.5" fontWeight="800" textAnchor="middle">P99 &lt;80ms SLA alerts</text>
            </g>
          </svg>

          {/* =========================================================================
              RESPONSIVE MOBILE PIPELINE VIEW (Vertical Stack for Screens < 960px)
          ========================================================================= */}
          <div className="exchange-mobile-view">
            {pillars.map((pil, pIdx) => {
              const PilIcon = pil.icon;
              const isSelected = activePillarId === pil.id;
              return (
                <React.Fragment key={pil.id}>
                  <div
                    onClick={() => setActivePillarId(pil.id)}
                    style={{
                      borderRadius: '16px',
                      border: isSelected ? `2px solid ${pil.accentColor}` : '1px solid #e2e8f0',
                      backgroundColor: isSelected ? '#ffffff' : '#f8fafc',
                      padding: '1.25rem',
                      cursor: 'pointer',
                      boxShadow: isSelected ? '0 8px 24px rgba(0, 23, 56, 0.08)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '0.75rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          backgroundColor: pil.accentBg,
                          color: pil.accentColor,
                          padding: '0.2rem 0.5rem',
                          borderRadius: '6px',
                          flexShrink: 0
                        }}
                      >
                        PHASE {pil.step}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#3E8F2A',
                          textAlign: 'right',
                          lineHeight: 1.35
                        }}
                      >
                        {pil.metric} {pil.metricLabel}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '10px',
                          backgroundColor: pil.accentBg,
                          color: pil.accentColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <PilIcon size={18} strokeWidth={2.2} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#001738', margin: 0 }}>
                          {pil.title}
                        </h4>
                        <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0.2rem 0 0 0' }}>
                          {pil.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Connecting Conduit between stages */}
                  {pIdx < pillars.length - 1 && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', margin: '0.25rem 0' }}>
                      <div style={{ width: '2px', height: '14px', backgroundColor: '#0284c7' }} />
                      <ArrowRight size={13} color="#0284c7" style={{ transform: 'rotate(90deg)' }} />
                      <div style={{ width: '2px', height: '14px', backgroundColor: '#0284c7' }} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            DYNAMIC TECHNICAL INSPECTOR PANEL
            - Directly reflects the active stage selected in the visual pipeline
        ========================================================================= */}
        <div
          style={{
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            backgroundColor: '#ffffff',
            padding: 'clamp(1.75rem, 3vw, 2.5rem)',
            boxShadow: '0 4px 20px rgba(0, 23, 56, 0.04)',
            marginBottom: '2.5rem'
          }}
        >
          <div className="exchange-inspector-grid">
            {/* Left: Pillar Overview & Metric Guarantee */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '6px',
                  backgroundColor: activePillar.accentBg,
                  color: activePillar.accentColor,
                  border: `1px solid ${activePillar.accentBorder}`,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {activePillar.subtitle}
              </div>

              <h3
                style={{
                  fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                  fontWeight: 800,
                  color: '#001738',
                  marginBottom: '1rem',
                  lineHeight: 1.25,
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {activePillar.title}
              </h3>

              <p
                style={{
                  fontSize: '0.98rem',
                  color: '#475569',
                  lineHeight: 1.65,
                  marginBottom: '1.75rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {activePillar.summary}
              </p>

              {/* SLA Guarantee Box */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '1.25rem',
                  borderRadius: '14px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0'
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '1.75rem',
                      fontWeight: 900,
                      color: activePillar.accentColor,
                      lineHeight: 1,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {activePillar.metric}
                  </div>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#64748b',
                      marginTop: '0.35rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {activePillar.metricLabel}
                  </div>
                </div>
                <div style={{ width: '1px', height: '40px', backgroundColor: '#cbd5e1' }} />
                <div style={{ fontSize: '0.85rem', color: '#334155', lineHeight: 1.45, fontWeight: 600 }}>
                  Active verification gate: <span style={{ color: '#001738', fontWeight: 800 }}>{activePillar.gateName}</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Specifications Checklist */}
            <div
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                padding: '2rem'
              }}
            >
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '1.25rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                OPERATIONAL SAFEGUARDS & SPECS:
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {activePillar.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      fontSize: '0.92rem',
                      color: '#1e293b',
                      lineHeight: 1.5,
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    <CheckCircle2 size={18} color="#3E8F2A" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            BOTTOM GOVERNANCE & VERIFICATION STANDARDS STRIP
        ========================================================================= */}
        <div
          style={{
            borderRadius: '16px',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0',
            padding: '1.25rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            OAuth 2.0/mTLS zero-trust security
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            Real-time webhook outbox guarantees
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            WCAG, ADA, and 508 compliance validation
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            {iso27001Fact.display || 'ISO/IEC 27001:2022'} certified architecture
          </div>
        </div>
      </div>
    </section>
  );
};
