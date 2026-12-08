import React, { useState } from 'react';
import {
  Terminal,
  GitBranch,
  RefreshCw,
  Activity,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface ModernizationPhase {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  metric: string;
  metricLabel: string;
  summary: string;
  tooling: string[];
  specs: string[];
  gateName: string;
  gateSubtitle: string;
  gateType: 'top' | 'bottom';
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  icon: React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties; strokeWidth?: number }>;
}

export const ModernizationRoadmap: React.FC = () => {
  const [activePhaseId, setActivePhaseId] = useState<string>('phase-01');

  const phases: ModernizationPhase[] = [
    {
      id: 'phase-01',
      step: '01',
      title: 'Dependency and risk assessment',
      subtitle: 'Codebase & risk audit',
      metric: '0.0',
      metricLabel: 'Critical blind spots',
      summary: 'Map out all upstream/downstream integrations, database schemas, third-party libraries, and compliance requirements to identify operational risks before modifying legacy code.',
      tooling: ['SonarQube AST', 'TypeScript Compiler', 'Jira Discovery', 'AWS SCT'],
      specs: [
        'Automated static code analysis & architectural debt mapping',
        'High-risk business workflow and stored procedure cataloging',
        'SLA, security, and compliance baseline benchmarking'
      ],
      gateName: 'AST dependency gate',
      gateSubtitle: 'Static code & risk discovery',
      gateType: 'top',
      accentColor: '#0284c7',
      accentBg: '#eff6ff',
      accentBorder: '#bfdbfe',
      icon: Terminal
    },
    {
      id: 'phase-02',
      step: '02',
      title: 'Phased migration and strangler decoupling',
      subtitle: 'Strangler-fig proxy rollout',
      metric: '0.0%',
      metricLabel: 'User disruption cutover',
      summary: 'Decouple monolithic services incrementally using anti-corruption API gateways and strangler-fig proxies. Traffic routes gradually with canary testing and instant automated rollbacks.',
      tooling: ['Envoy Proxy', 'Istio Service Mesh', 'LaunchDarkly Flags', 'Docker/K8s'],
      specs: [
        'Strangler-fig anti-corruption proxy routing layer',
        'Feature flag-driven user cohorts and progressive traffic shifts',
        'Automated zero-downtime rollback triggers on error surge'
      ],
      gateName: 'Canary routing gate',
      gateSubtitle: 'Feature flags & zero-downtime cutover',
      gateType: 'bottom',
      accentColor: '#3E8F2A',
      accentBg: '#f0fdf4',
      accentBorder: '#bbf7d0',
      icon: GitBranch
    },
    {
      id: 'phase-03',
      step: '03',
      title: 'Data validation and dual-write testing',
      subtitle: 'Zero data loss verification',
      metric: '100%',
      metricLabel: 'Data fidelity verified',
      summary: 'Deploy dual-write event streams that mirror production transactions into the new schema concurrently, executing real-time delta diff checks to verify 100% data fidelity.',
      tooling: ['AWS DMS', 'Apache Kafka/Debezium', 'PostgreSQL', 'Redis Delta Cache'],
      specs: [
        'Automated dual-write event streaming and Change Data Capture (CDC)',
        'Continuous database reconciliation & asynchronous diff audits',
        'Automated regression test suite coverage exceeding 85%'
      ],
      gateName: 'Dual-write audit gate',
      gateSubtitle: 'Real-time delta reconciliation',
      gateType: 'top',
      accentColor: '#d97706',
      accentBg: '#fffbeb',
      accentBorder: '#fde68a',
      icon: RefreshCw
    },
    {
      id: 'phase-04',
      step: '04',
      title: 'Performance monitoring and continuous optimization',
      subtitle: 'Continuous optimization',
      metric: '99.99%',
      metricLabel: 'Target operational SLA',
      summary: 'Track P99 database response times, distributed traces, and infrastructure costs with automated FinOps governance and proactive Multi-AZ disaster recovery.',
      tooling: ['Prometheus', 'Datadog/OpenTelemetry', 'AWS CloudWatch', 'ArgoCD GitOps'],
      specs: [
        'Distributed tracing and P99 latency tracking via OpenTelemetry',
        'Automated cloud cost governance and continuous FinOps optimization',
        'Multi-AZ automated failover drills with RTO < 15 min and RPO < 1 min'
      ],
      gateName: 'Telemetry SLA gate',
      gateSubtitle: 'P99 SLA & FinOps governance',
      gateType: 'bottom',
      accentColor: '#059669',
      accentBg: '#ecfdf5',
      accentBorder: '#a7f3d0',
      icon: Activity
    }
  ];

  const activePhase = phases.find((p) => p.id === activePhaseId) || phases[0];

  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}
    >
      <style>{`
        @keyframes conduitLaserPulse {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .modern-conduit-pulse {
          stroke-dasharray: 6 6;
          animation: conduitLaserPulse 1.2s linear infinite;
        }
        .modern-station-node {
          cursor: pointer;
          transition: filter 0.2s ease;
        }
        .modern-station-node:hover {
          filter: drop-shadow(0 8px 18px rgba(2, 132, 199, 0.16));
        }
        .phase-tab-btn {
          cursor: pointer;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 0.65rem 1rem;
          border-radius: 9999px;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.82rem;
          font-weight: 700;
          color: #475569;
          transition: all 0.2s ease;
        }
        .phase-tab-btn:hover {
          border-color: #cbd5e1;
          background-color: #f8fafc;
          color: #001738;
        }
        .phase-tab-btn.active {
          border-color: #0284c7;
          background-color: #eff6ff;
          color: #0284c7;
          box-shadow: 0 2px 8px rgba(2, 132, 199, 0.12);
        }

        /* Desktop Runway vs Mobile Pipeline View */
        .modern-desktop-runway {
          display: block;
          position: relative;
          width: 100%;
          background-color: #ffffff;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 8px 30px rgba(0, 23, 56, 0.04);
          padding: 1.5rem 1.75rem 2rem;
          margin-bottom: 2rem;
        }
        .modern-mobile-pipeline {
          display: none;
        }
        @media (max-width: 960px) {
          .modern-desktop-runway {
            display: none !important;
          }
          .modern-mobile-pipeline {
            display: flex !important;
            flex-direction: column;
            gap: 1rem;
            margin-bottom: 2rem;
          }
        }
        @media (max-width: 640px) {
          .modern-inspector-panel {
            padding: 1.25rem !important;
            border-radius: 16px !important;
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
            <GitBranch size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>MODERNIZATION ROADMAP</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#001738',
              letterSpacing: '-0.025em',
              marginBottom: '1rem'
            }}
          >
            Progress with less disruption
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            Evolve legacy systems step by step. Our structured four-phase modernization roadmap minimizes business disruption while delivering immediate operational value.
          </p>
        </div>

        {/* =========================================================================
            STATE-OF-THE-ART ANIMATED SVG ARCHITECTURE RUNWAY (1200x420)
        ========================================================================= */}
        <div className="modern-desktop-runway">
          {/* Top Operational Status Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              paddingBottom: '1rem',
              marginBottom: '1rem',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  flexShrink: 0,
                  backgroundColor: '#10B981'
                }}
              />
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#001738',
                  letterSpacing: '0.05em'
                }}
              >
                INTERACTIVE MODERNIZATION ARCHITECTURE ROADMAP
              </span>
            </div>
            <span
              style={{
                fontSize: '0.78rem',
                color: '#64748b',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Click any phase node to inspect strategy, tooling, and verification gates
            </span>
          </div>

          <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <svg
            viewBox="0 0 1200 420"
            style={{
              width: '100%',
              minWidth: '920px',
              height: 'auto',
              display: 'block'
            }}
            fill="none"
          >
            <defs>
              <filter id="roadCardShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#001738" floodOpacity="0.06" />
              </filter>
              <filter id="activeRoadCardShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="#0284c7" floodOpacity="0.22" />
              </filter>
              <filter id="gateShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000000" floodOpacity="0.05" />
              </filter>
            </defs>

            {/* Background High-Speed Highway Guide Track */}
            <line x1="60" y1="230" x2="1140" y2="230" stroke="#f1f5f9" strokeWidth="8" strokeLinecap="round" />
            <line x1="60" y1="230" x2="1140" y2="230" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="6 6" />

            {/* Pulsing Inter-Station Laser Conduits */}
            {/* Conduit 1 -> 2 */}
            <path
              d="M 260 230 L 350 230"
              stroke="#0284c7"
              strokeWidth="3.2"
              className="modern-conduit-pulse"
              strokeLinecap="round"
            />
            {/* Conduit 2 -> 3 */}
            <path
              d="M 550 230 L 650 230"
              stroke="#3E8F2A"
              strokeWidth="3.2"
              className="modern-conduit-pulse"
              strokeLinecap="round"
            />
            {/* Conduit 3 -> 4 */}
            <path
              d="M 850 230 L 940 230"
              stroke="#d97706"
              strokeWidth="3.2"
              className="modern-conduit-pulse"
              strokeLinecap="round"
            />

            {/* =========================================================================
                VERIFICATION GATES & DASHED FEEDERS
            ========================================================================= */}

            {/* Gate 1: AST Dependency Gate (Top, above Station 1) */}
            <g>
              <line x1="160" y1="117" x2="160" y2="175" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="156,170 160,175 164,170" fill="#0284c7" />
              <g transform="translate(60, 55)">
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="62"
                  rx="12"
                  fill="#ffffff"
                  stroke="#bfdbfe"
                  strokeWidth="1.2"
                  filter="url(#gateShadow)"
                />
                <circle cx="28" cy="31" r="15" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
                {/* Terminal Icon Path */}
                <path d="M 23 27 L 27 31 L 23 35" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="29" y1="35" x2="33" y2="35" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
                <text x="50" y="27" fill="#001738" fontSize="11.5" fontWeight="700">AST dependency gate</text>
                <text x="50" y="43" fill="#64748b" fontSize="9.5" fontWeight="500">Static code &amp; risk discovery</text>
              </g>
            </g>

            {/* Gate 2: Canary Routing Gate (Bottom, below Station 2) */}
            <g>
              <line x1="450" y1="285" x2="450" y2="325" stroke="#3E8F2A" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="446,320 450,325 454,320" fill="#3E8F2A" />
              <g transform="translate(350, 325)">
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="62"
                  rx="12"
                  fill="#ffffff"
                  stroke="#bbf7d0"
                  strokeWidth="1.2"
                  filter="url(#gateShadow)"
                />
                <circle cx="28" cy="31" r="15" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
                {/* Branch Icon Path */}
                <line x1="24" y1="25" x2="24" y2="37" stroke="#3E8F2A" strokeWidth="2" strokeLinecap="round" />
                <path d="M 24 31 C 28 31 31 29 31 25" stroke="#3E8F2A" strokeWidth="2" strokeLinecap="round" />
                <circle cx="24" cy="25" r="2" fill="#3E8F2A" />
                <circle cx="31" cy="25" r="2" fill="#3E8F2A" />
                <circle cx="24" cy="37" r="2" fill="#3E8F2A" />
                <text x="50" y="27" fill="#001738" fontSize="11.5" fontWeight="700">Canary routing gate</text>
                <text x="50" y="43" fill="#64748b" fontSize="9.5" fontWeight="500">Feature flags &amp; cutover</text>
              </g>
            </g>

            {/* Gate 3: Dual-Write Audit Gate (Top, above Station 3) */}
            <g>
              <line x1="750" y1="117" x2="750" y2="175" stroke="#d97706" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="746,170 750,175 754,170" fill="#d97706" />
              <g transform="translate(650, 55)">
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="62"
                  rx="12"
                  fill="#ffffff"
                  stroke="#fde68a"
                  strokeWidth="1.2"
                  filter="url(#gateShadow)"
                />
                <circle cx="28" cy="31" r="15" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
                {/* RefreshCw Icon Path */}
                <path d="M 22 31 A 6 6 0 0 1 32 28 L 34 26" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
                <path d="M 34 31 A 6 6 0 0 1 24 34 L 22 36" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
                <text x="50" y="27" fill="#001738" fontSize="11.5" fontWeight="700">Dual-write audit gate</text>
                <text x="50" y="43" fill="#64748b" fontSize="9.5" fontWeight="500">Delta reconciliation diffs</text>
              </g>
            </g>

            {/* Gate 4: Telemetry SLA Gate (Bottom, below Station 4) */}
            <g>
              <line x1="1040" y1="285" x2="1040" y2="325" stroke="#059669" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="1036,320 1040,325 1044,320" fill="#059669" />
              <g transform="translate(940, 325)">
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="62"
                  rx="12"
                  fill="#ffffff"
                  stroke="#a7f3d0"
                  strokeWidth="1.2"
                  filter="url(#gateShadow)"
                />
                <circle cx="28" cy="31" r="15" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
                {/* Heartbeat pulse icon */}
                <path d="M 21 31 L 24 31 L 26 26 L 30 36 L 32 31 L 35 31" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <text x="50" y="27" fill="#001738" fontSize="11.5" fontWeight="700">Telemetry SLA gate</text>
                <text x="50" y="43" fill="#64748b" fontSize="9.5" fontWeight="500">P99 SLA &amp; FinOps metrics</text>
              </g>
            </g>

            {/* =========================================================================
                STATION RUNWAY CARDS (4 STATIONS)
            ========================================================================= */}

            {/* STATION 1: Phase 01 (x: 60, y: 175) */}
            <g
              className="modern-station-node"
              onClick={() => setActivePhaseId('phase-01')}
            >
              <rect
                x="60"
                y="175"
                width="200"
                height="110"
                rx="16"
                fill={activePhaseId === 'phase-01' ? '#eff6ff' : '#ffffff'}
                stroke={activePhaseId === 'phase-01' ? '#0284c7' : '#e2e8f0'}
                strokeWidth={activePhaseId === 'phase-01' ? '2.5' : '1.2'}
                filter={activePhaseId === 'phase-01' ? 'url(#activeRoadCardShadow)' : 'url(#roadCardShadow)'}
              />
              {/* Badge & Icon */}
              <rect x="74" y="190" width="70" height="20" rx="10" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <text x="109" y="204" fill="#0284c7" fontSize="10" fontWeight="800" textAnchor="middle" letterSpacing="0.05em">
                PHASE 01
              </text>
              <circle cx="236" cy="200" r="14" fill="#eff6ff" />
              <path d="M 232 196 L 236 200 L 232 204" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="238" y1="204" x2="241" y2="204" stroke="#0284c7" strokeWidth="1.8" strokeLinecap="round" />

              {/* Title & Subtitle */}
              <text x="74" y="228" fill="#001738" fontSize="13.5" fontWeight="800">
                Codebase &amp; risk audit
              </text>
              <text x="74" y="244" fill="#64748b" fontSize="10" fontWeight="500">
                AST dependency mapping
              </text>

              {/* Status Pill */}
              <rect x="74" y="254" width="172" height="20" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
              <circle cx="84" cy="264" r="3.5" fill="#0284c7" />
              <text x="94" y="267" fill="#334155" fontSize="10" fontWeight="700">
                100% dependency mapped
              </text>
            </g>

            {/* STATION 2: Phase 02 (x: 350, y: 175) */}
            <g
              className="modern-station-node"
              onClick={() => setActivePhaseId('phase-02')}
            >
              <rect
                x="350"
                y="175"
                width="200"
                height="110"
                rx="16"
                fill={activePhaseId === 'phase-02' ? '#f0fdf4' : '#ffffff'}
                stroke={activePhaseId === 'phase-02' ? '#3E8F2A' : '#e2e8f0'}
                strokeWidth={activePhaseId === 'phase-02' ? '2.5' : '1.2'}
                filter={activePhaseId === 'phase-02' ? 'url(#activeRoadCardShadow)' : 'url(#roadCardShadow)'}
              />
              {/* Badge & Icon */}
              <rect x="364" y="190" width="70" height="20" rx="10" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
              <text x="399" y="204" fill="#3E8F2A" fontSize="10" fontWeight="800" textAnchor="middle" letterSpacing="0.05em">
                PHASE 02
              </text>
              <circle cx="526" cy="200" r="14" fill="#f0fdf4" />
              <circle cx="523" cy="196" r="1.8" fill="#3E8F2A" />
              <circle cx="529" cy="196" r="1.8" fill="#3E8F2A" />
              <circle cx="523" cy="204" r="1.8" fill="#3E8F2A" />
              <path d="M 523 196 L 523 204 M 523 200 C 526 200 529 198 529 196" stroke="#3E8F2A" strokeWidth="1.8" fill="none" />

              {/* Title & Subtitle */}
              <text x="364" y="228" fill="#001738" fontSize="13.5" fontWeight="800">
                Strangler-fig proxy
              </text>
              <text x="364" y="244" fill="#64748b" fontSize="10" fontWeight="500">
                Incremental canary routing
              </text>

              {/* Status Pill */}
              <rect x="364" y="254" width="172" height="20" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
              <circle cx="374" cy="264" r="3.5" fill="#3E8F2A" />
              <text x="384" y="267" fill="#334155" fontSize="10" fontWeight="700">
                Zero-downtime routing
              </text>
            </g>

            {/* STATION 3: Phase 03 (x: 650, y: 175) */}
            <g
              className="modern-station-node"
              onClick={() => setActivePhaseId('phase-03')}
            >
              <rect
                x="650"
                y="175"
                width="200"
                height="110"
                rx="16"
                fill={activePhaseId === 'phase-03' ? '#fffbeb' : '#ffffff'}
                stroke={activePhaseId === 'phase-03' ? '#d97706' : '#e2e8f0'}
                strokeWidth={activePhaseId === 'phase-03' ? '2.5' : '1.2'}
                filter={activePhaseId === 'phase-03' ? 'url(#activeRoadCardShadow)' : 'url(#roadCardShadow)'}
              />
              {/* Badge & Icon */}
              <rect x="664" y="190" width="70" height="20" rx="10" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
              <text x="699" y="204" fill="#d97706" fontSize="10" fontWeight="800" textAnchor="middle" letterSpacing="0.05em">
                PHASE 03
              </text>
              <circle cx="826" cy="200" r="14" fill="#fffbeb" />
              <path d="M 822 200 A 4.5 4.5 0 0 1 829 198 L 831 196" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 830 200 A 4.5 4.5 0 0 1 823 202 L 821 204" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />

              {/* Title & Subtitle */}
              <text x="664" y="228" fill="#001738" fontSize="13.5" fontWeight="800">
                Zero data loss sync
              </text>
              <text x="664" y="244" fill="#64748b" fontSize="10" fontWeight="500">
                Dual-write delta verification
              </text>

              {/* Status Pill */}
              <rect x="664" y="254" width="172" height="20" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
              <circle cx="674" cy="264" r="3.5" fill="#d97706" />
              <text x="684" y="267" fill="#334155" fontSize="10" fontWeight="700">
                100% data fidelity verified
              </text>
            </g>

            {/* STATION 4: Phase 04 (x: 940, y: 175) */}
            <g
              className="modern-station-node"
              onClick={() => setActivePhaseId('phase-04')}
            >
              <rect
                x="940"
                y="175"
                width="200"
                height="110"
                rx="16"
                fill={activePhaseId === 'phase-04' ? '#ecfdf5' : '#ffffff'}
                stroke={activePhaseId === 'phase-04' ? '#059669' : '#e2e8f0'}
                strokeWidth={activePhaseId === 'phase-04' ? '2.5' : '1.2'}
                filter={activePhaseId === 'phase-04' ? 'url(#activeRoadCardShadow)' : 'url(#roadCardShadow)'}
              />
              {/* Badge & Icon */}
              <rect x="954" y="190" width="70" height="20" rx="10" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
              <text x="989" y="204" fill="#059669" fontSize="10" fontWeight="800" textAnchor="middle" letterSpacing="0.05em">
                PHASE 04
              </text>
              <circle cx="1116" cy="200" r="14" fill="#ecfdf5" />
              <path d="M 1111 200 L 1113 200 L 1115 196 L 1118 204 L 1120 200 L 1122 200" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

              {/* Title & Subtitle */}
              <text x="954" y="228" fill="#001738" fontSize="13.5" fontWeight="800">
                Continuous optimization
              </text>
              <text x="954" y="244" fill="#64748b" fontSize="10" fontWeight="500">
                P99 SLA &amp; FinOps governance
              </text>

              {/* Status Pill */}
              <rect x="954" y="254" width="172" height="20" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
              <circle cx="964" cy="264" r="3.5" fill="#059669" />
              <text x="974" y="267" fill="#334155" fontSize="10" fontWeight="700">
                99.99% Multi-AZ SLA
              </text>
            </g>
          </svg>
          </div>
        </div>

        {/* =========================================================================
            RESPONSIVE MOBILE PIPELINE VIEW (< 960px Viewports)
            - Smooth touch navigation with connected conduits & verification gates
            - Zero horizontal scrolling difficulty or clipped content
        ========================================================================= */}
        <div className="modern-mobile-pipeline">
          {phases.map((ph, pIdx) => {
            const isSelected = activePhaseId === ph.id;
            const PhIcon = ph.icon;
            return (
              <React.Fragment key={ph.id}>
                <div
                  onClick={() => setActivePhaseId(ph.id)}
                  style={{
                    borderRadius: '16px',
                    border: isSelected ? `2px solid ${ph.accentColor}` : '1px solid #e2e8f0',
                    backgroundColor: isSelected ? '#ffffff' : '#f8fafc',
                    padding: '1.25rem',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 8px 24px rgba(0, 23, 56, 0.08)' : 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        backgroundColor: ph.accentBg,
                        color: ph.accentColor,
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px'
                      }}
                    >
                      PHASE {ph.step}
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#3E8F2A' }}>
                      {ph.metric} {ph.metricLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        backgroundColor: ph.accentBg,
                        color: ph.accentColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <PhIcon size={18} strokeWidth={2.2} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#001738', margin: 0 }}>
                        {ph.title}
                      </h4>
                      <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0.2rem 0 0 0' }}>
                        {ph.subtitle}
                      </p>
                    </div>
                  </div>
                  {/* Verification Gate pill */}
                  <div
                    style={{
                      marginTop: '0.85rem',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '8px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.78rem',
                      color: '#334155'
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: ph.accentColor, flexShrink: 0 }} />
                    <span style={{ fontWeight: 700 }}>Gate: {ph.gateName}</span>
                  </div>
                </div>

                {pIdx < phases.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', margin: '-0.35rem 0' }}>
                    <div style={{ width: '2px', height: '14px', backgroundColor: '#0284c7' }} />
                    <ArrowRight size={13} color="#0284c7" style={{ transform: 'rotate(90deg)' }} />
                    <div style={{ width: '2px', height: '14px', backgroundColor: '#0284c7' }} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* =========================================================================
            INTERACTIVE DEEP-DIVE PHASE INSPECTOR PANEL
        ========================================================================= */}
        <div
          className="modern-inspector-panel"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '18px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 10px 30px rgba(0, 23, 56, 0.05)',
            padding: '2rem',
            position: 'relative'
          }}
        >
          {/* Top Bar of Inspector */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
              paddingBottom: '1.5rem',
              borderBottom: '1px solid #f1f5f9',
              marginBottom: '1.75rem'
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 'clamp(1.3rem, 2vw, 1.6rem)',
                  fontWeight: 800,
                  color: '#001738',
                  lineHeight: 1.25,
                  margin: 0
                }}
              >
                {activePhase.title}
              </h3>
            </div>

            {/* Target Metric Badge */}
            <div
              style={{
                backgroundColor: activePhase.accentBg,
                border: `1px solid ${activePhase.accentBorder}`,
                borderRadius: '14px',
                padding: '0.75rem 1.25rem',
                textAlign: 'right'
              }}
            >
              <div
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 800,
                  color: activePhase.accentColor,
                  lineHeight: 1.1
                }}
              >
                {activePhase.metric}
              </div>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#64748b' }}>
                {activePhase.metricLabel}
              </div>
            </div>
          </div>

          {/* 3-Column Execution Detail Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.75rem'
            }}
          >
            {/* Column 1: Architecture Summary */}
            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '0.65rem'
                }}
              >
                STAGE ARCHITECTURE STRATEGY
              </div>
              <p
                style={{
                  fontSize: '0.94rem',
                  lineHeight: 1.65,
                  color: '#475569',
                  margin: 0
                }}
              >
                {activePhase.summary}
              </p>
            </div>

            {/* Column 2: Ecosystem & Automated Tooling */}
            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '0.65rem'
                }}
              >
                AUTOMATED TOOLING &amp; ECOSYSTEM
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {activePhase.tooling.map((tool, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '8px',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: '#1e293b'
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Column 3: Quality Gates & Verification */}
            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '0.65rem'
                }}
              >
                DELIVERY ASSURANCE GATES
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem'
                }}
              >
                {activePhase.specs.map((spec, sIdx) => (
                  <li
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      fontSize: '0.825rem',
                      fontWeight: 600,
                      color: '#334155',
                      lineHeight: 1.4
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      color="#3E8F2A"
                      style={{ flexShrink: 0, marginTop: '2px' }}
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
