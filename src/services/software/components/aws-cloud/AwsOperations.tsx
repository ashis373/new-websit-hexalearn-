import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Network,
  Activity,
  Server,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Cpu,
  Layers,
  ArrowRight,
  Database
} from 'lucide-react';

interface OperationalPillar {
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

export const AwsOperations: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>('pillar-01');

  const pillars: OperationalPillar[] = [
    {
      id: 'pillar-01',
      step: '01',
      title: 'Identity and access management',
      subtitle: 'Least-privilege governance',
      metric: '100%',
      metricLabel: 'zero credential leaks',
      summary: 'Enforce AWS IAM Identity Center (SSO), granular permission boundaries, temporary STS role assumption, and automated access-key auditing to eliminate credential exposure.',
      specs: [
        'AWS IAM Identity Center and Okta federation with MFA',
        'Automated IAM credential rotation and session expiration',
        'Least-privilege SCP guardrails enforced across AWS accounts',
        'Continuous AWS CloudTrail audits with tamper-proof logging'
      ],
      gateName: 'Cryptographic STS gate',
      gateSubtitle: 'Validates temporary role tokens and SSO',
      gateType: 'top',
      accentColor: '#0284c7',
      accentBg: '#eff6ff',
      accentBorder: '#bfdbfe',
      icon: Lock
    },
    {
      id: 'pillar-02',
      step: '02',
      title: 'Zero-trust network topology',
      subtitle: 'Private VPC isolation',
      metric: '0.0',
      metricLabel: 'direct database exposure',
      summary: 'Isolate sensitive database tiers in private VPC subnets with NAT gateways, transit VPC peering, AWS WAF rate limiters, and VPC flow log intrusion detection.',
      specs: [
        'Multi-tier private VPC subnet isolation across Availability Zones',
        'AWS WAF and Shield Advanced continuous DDoS protection',
        'VPC endpoints for AWS services bypassing public internet',
        'Automated VPC Flow Logs and Amazon GuardDuty threat analysis'
      ],
      gateName: 'AWS WAF and transit gate',
      gateSubtitle: 'Deep packet inspection and DDoS defense',
      gateType: 'bottom',
      accentColor: '#3E8F2A',
      accentBg: '#f0fdf4',
      accentBorder: '#bbf7d0',
      icon: Network
    },
    {
      id: 'pillar-03',
      step: '03',
      title: 'Observability and incident response',
      subtitle: 'Proactive SLA protection',
      metric: '< 5 min',
      metricLabel: 'MTTD anomaly alerts',
      summary: 'Centralize distributed logs with AWS CloudWatch, OpenTelemetry, and Grafana, paired with automated PagerDuty escalation and automated remediation runbooks.',
      specs: [
        'Distributed tracing and P99 latency tracking via AWS X-Ray',
        'Automated PagerDuty and Opsgenie on-call escalation policies',
        'Self-healing automated runbooks for recurring operational triage',
        'High-cardinality Prometheus telemetry and Grafana dashboards'
      ],
      gateName: 'P99 anomaly gate',
      gateSubtitle: 'Synthetic health checks and P1 alerts',
      gateType: 'top',
      accentColor: '#d97706',
      accentBg: '#fffbeb',
      accentBorder: '#fde68a',
      icon: Activity
    },
    {
      id: 'pillar-04',
      step: '04',
      title: 'Scaling and disaster recovery',
      subtitle: 'Continuous high availability',
      metric: '99.99%',
      metricLabel: 'uptime reliability SLA',
      summary: 'Architect Multi-AZ failovers, cross-region S3 replication, Aurora global databases, and automated disaster recovery drills guaranteeing RTO < 15 min and RPO < 1 min.',
      specs: [
        'Amazon Aurora Multi-AZ automated failover under 30 seconds',
        'Cross-region automated S3 bucket replication and versioning',
        'Auto-scaling ECS Fargate clusters responding to request surge',
        'Regularly simulated disaster recovery runbooks (RTO < 15 min)'
      ],
      gateName: 'Multi-AZ heartbeat gate',
      gateSubtitle: 'Self-healing failover and replication',
      gateType: 'bottom',
      accentColor: '#059669',
      accentBg: '#ecfdf5',
      accentBorder: '#a7f3d0',
      icon: Database
    }
  ];

  const activePillar = pillars.find((p) => p.id === activePillarId) || pillars[0];
  const ActiveIcon = activePillar.icon;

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
        @keyframes cloudConduitFlow {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .cloud-ops-stream {
          stroke-dasharray: 6 6;
          animation: cloudConduitFlow 1.1s linear infinite;
        }
        .cloud-ops-laser {
          stroke-dasharray: 4 4;
          animation: cloudConduitFlow 0.8s linear infinite;
        }
        .cloud-ops-station {
          cursor: pointer;
        }
        .cloud-ops-station .station-rect {
          transition: filter 0.2s ease, stroke-width 0.2s ease;
        }
        .cloud-ops-station:hover .station-rect {
          filter: drop-shadow(0 6px 16px rgba(0, 23, 56, 0.12));
          stroke-width: 2.5px;
        }
        .ops-inspector-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
          gap: 2rem;
          align-items: center;
        }
        .ops-desktop-view {
          display: block;
        }
        .ops-mobile-view {
          display: none;
        }
        @media (max-width: 1024px) {
          .ops-desktop-view {
            display: none !important;
          }
          .ops-mobile-view {
            display: block !important;
          }
          .ops-inspector-grid {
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
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Activity size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CLOUD OPERATIONS ARCHITECTURE</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
            }}
          >
            Secure and reliable by design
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
            Protect enterprise workloads with verified least-privilege IAM policies, proactive incident response, zero-trust network isolation, and multi-region disaster recovery runbooks.
          </p>
        </div>

        {/* ============================================================== */}
        {/* WHITE BACKGROUND SVG CLOUD OPERATIONS HIGHWAY (DESKTOP)        */}
        {/* ============================================================== */}
        <div
          className="ops-desktop-view"
          style={{
            position: 'relative',
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 8px 30px rgba(0, 23, 56, 0.04)',
            padding: '1.5rem 1.75rem 2rem',
            marginBottom: '2rem'
          }}
        >
          {/* Top Operational Status Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '1rem',
              marginBottom: '1rem',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#10B981' }} />
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#001738',
                  letterSpacing: '0.05em'
                }}
              >
                AWS CLOUD RELIABILITY & OPERATIONS HIGHWAY
              </span>
            </div>
            <span
              style={{
                fontSize: '0.78rem',
                color: '#64748b',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Click any operational pillar to inspect production runbooks and verification gates
            </span>
          </div>

          <svg
            viewBox="0 0 1160 380"
            fill="none"
            style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          >
            <defs>
              <filter id="stationShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#001738" floodOpacity="0.06" />
              </filter>
            </defs>

            {/* Subtle Blueprint Grid Lines */}
            <g opacity="0.4" stroke="#f1f5f9" strokeWidth="1">
              <line x1="50" y1="190" x2="1110" y2="190" />
              <line x1="150" y1="20" x2="150" y2="360" />
              <line x1="435" y1="20" x2="435" y2="360" />
              <line x1="720" y1="20" x2="720" y2="360" />
              <line x1="1005" y1="20" x2="1005" y2="360" />
            </g>

            {/* 1. HORIZONTAL CONDUITS WITH ANIMATED PACKET STREAMS */}
            {/* Conduit 1 -> 2 */}
            <line x1="245" y1="190" x2="340" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="245" y1="190" x2="340" y2="190" stroke="#0284c7" strokeWidth="3" className="cloud-ops-stream" />
            <polygon points="334,186 342,190 334,194" fill="#0284c7" />

            {/* Conduit 2 -> 3 */}
            <line x1="530" y1="190" x2="625" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="530" y1="190" x2="625" y2="190" stroke="#3E8F2A" strokeWidth="3" className="cloud-ops-stream" />
            <polygon points="619,186 627,190 619,194" fill="#3E8F2A" />

            {/* Conduit 3 -> 4 */}
            <line x1="815" y1="190" x2="910" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="815" y1="190" x2="910" y2="190" stroke="#d97706" strokeWidth="3" className="cloud-ops-stream" />
            <polygon points="904,186 912,190 904,194" fill="#d97706" />

            {/* 2. ALTERNATING TOP & BOTTOM VERIFICATION GATES */}

            {/* Gate 1 (Top Above Pillar 01): STS Role Assumption Gate */}
            <g transform="translate(55, 25)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#eff6ff"
                stroke="#bfdbfe"
                strokeWidth="1.2"
                filter="url(#stationShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
              <path d="M 28 20 C 25.5 20 24 21.5 24 24 L 24 26 L 22 26 L 22 34 L 34 34 L 34 26 L 32 26 L 32 24 C 32 21.5 30.5 20 28 20 Z M 26 26 L 26 24 C 26 22.5 27 22 28 22 C 29 22 30 22.5 30 24 L 30 26 Z" fill="#0284c7" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">STS token gate</text>
              <text x="50" y="38" fill="#0369a1" fontSize="8.5" fontWeight="500">IAM role & SSO check</text>
            </g>
            <line x1="150" y1="81" x2="150" y2="125" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="147,120 150,126 153,120" fill="#0284c7" />

            {/* Gate 2 (Bottom Below Pillar 02): AWS WAF & Transit VPC Gate */}
            <g transform="translate(340, 298)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#f0fdf4"
                stroke="#bbf7d0"
                strokeWidth="1.2"
                filter="url(#stationShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#86efac" strokeWidth="1" />
              <path d="M 28 18 L 34 21 L 34 28 C 34 32.5 28 35.5 28 35.5 C 28 35.5 22 32.5 22 28 L 22 21 Z" fill="#3E8F2A" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">AWS WAF gate</text>
              <text x="50" y="38" fill="#15803d" fontSize="8.5" fontWeight="500">DDoS & transit inspection</text>
            </g>
            <line x1="435" y1="255" x2="435" y2="298" stroke="#3E8F2A" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="432,292 435,298 438,292" fill="#3E8F2A" />

            {/* Gate 3 (Top Above Pillar 03): Synthetic P99 Canary Gate */}
            <g transform="translate(625, 25)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#fffbeb"
                stroke="#fde68a"
                strokeWidth="1.2"
                filter="url(#stationShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#fcd34d" strokeWidth="1" />
              <path d="M 21 31 A 8 8 0 0 1 35 31" fill="none" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="28" y1="29" x2="33" y2="23" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="28" cy="29" r="2" fill="#d97706" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">P99 canary gate</text>
              <text x="50" y="38" fill="#b45309" fontSize="8.5" fontWeight="500">Latency threshold alert</text>
            </g>
            <line x1="720" y1="81" x2="720" y2="125" stroke="#d97706" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="717,120 720,126 723,120" fill="#d97706" />

            {/* Gate 4 (Bottom Below Pillar 04): Multi-AZ Heartbeat Gate */}
            <g transform="translate(910, 298)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#ecfdf5"
                stroke="#a7f3d0"
                strokeWidth="1.2"
                filter="url(#stationShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1" />
              <path d="M 18 28 L 22 28 L 25 21 L 28 34 L 31 24 L 34 28 L 38 28" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Multi-AZ heartbeat</text>
              <text x="50" y="38" fill="#047857" fontSize="8.5" fontWeight="500">Auto-failover RTO &lt; 15m</text>
            </g>
            <line x1="1005" y1="255" x2="1005" y2="298" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="1002,292 1005,298 1008,292" fill="#059669" />

            {/* 3. FOUR CORE INTERACTIVE ARCHITECTURE NODES */}

            {/* NODE 01: IAM & Least Privilege */}
            <g
              className="cloud-ops-station"
              onClick={() => setActivePillarId('pillar-01')}
              transform="translate(55, 125)"
            >
              <rect
                className="station-rect"
                width="190"
                height="130"
                rx="16"
                fill="#ffffff"
                stroke={activePillarId === 'pillar-01' ? '#0284c7' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-01' ? '2.5' : '1.5'}
                filter="url(#stationShadow)"
              />
              {/* Badge */}
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <text x="44" y="28" fill="#0284c7" fontSize="9" fontWeight="800" textAnchor="middle">PHASE 01</text>
              {/* Icon */}
              <circle cx="160" cy="24" r="14" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <path d="M 160 18 C 158 18 156.5 19.5 156.5 21.5 L 156.5 23 L 154.5 23 L 154.5 29.5 L 165.5 29.5 L 165.5 23 L 163.5 23 L 163.5 21.5 C 163.5 19.5 162 18 160 18 Z" fill="#0284c7" />
              {/* Title & Subtitle */}
              <text x="14" y="58" fill="#001738" fontSize="12" fontWeight="800">IAM & access</text>
              <text x="14" y="74" fill="#64748b" fontSize="9.5" fontWeight="500">Least-privilege SSO</text>
              {/* SLA Tag */}
              <rect x="14" y="92" width="162" height="24" rx="6" fill="#f0f9ff" stroke="#e0f2fe" strokeWidth="1" />
              <circle cx="26" cy="104" r="3.5" fill="#0284c7" />
              <text x="36" y="108" fill="#0284c7" fontSize="8.5" fontWeight="700">100% zero-trust verified</text>
            </g>

            {/* NODE 02: Network Topology */}
            <g
              className="cloud-ops-station"
              onClick={() => setActivePillarId('pillar-02')}
              transform="translate(340, 125)"
            >
              <rect
                className="station-rect"
                width="190"
                height="130"
                rx="16"
                fill="#ffffff"
                stroke={activePillarId === 'pillar-02' ? '#3E8F2A' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-02' ? '2.5' : '1.5'}
                filter="url(#stationShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
              <text x="44" y="28" fill="#3E8F2A" fontSize="9" fontWeight="800" textAnchor="middle">PHASE 02</text>
              <circle cx="160" cy="24" r="14" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
              <circle cx="156" cy="21" r="3" fill="#3E8F2A" />
              <circle cx="164" cy="21" r="3" fill="#3E8F2A" />
              <circle cx="160" cy="28" r="3" fill="#3E8F2A" />
              <line x1="156" y1="21" x2="160" y2="28" stroke="#3E8F2A" strokeWidth="1" />
              <line x1="164" y1="21" x2="160" y2="28" stroke="#3E8F2A" strokeWidth="1" />
              <text x="14" y="58" fill="#001738" fontSize="12" fontWeight="800">Zero-trust network</text>
              <text x="14" y="74" fill="#64748b" fontSize="9.5" fontWeight="500">Private VPC isolation</text>
              <rect x="14" y="92" width="162" height="24" rx="6" fill="#f0fdf4" stroke="#dcfce7" strokeWidth="1" />
              <circle cx="26" cy="104" r="3.5" fill="#3E8F2A" />
              <text x="36" y="108" fill="#15803d" fontSize="8.5" fontWeight="700">0.0 database exposure</text>
            </g>

            {/* NODE 03: Telemetry & Observability */}
            <g
              className="cloud-ops-station"
              onClick={() => setActivePillarId('pillar-03')}
              transform="translate(625, 125)"
            >
              <rect
                className="station-rect"
                width="190"
                height="130"
                rx="16"
                fill="#ffffff"
                stroke={activePillarId === 'pillar-03' ? '#d97706' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-03' ? '2.5' : '1.5'}
                filter="url(#stationShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
              <text x="44" y="28" fill="#d97706" fontSize="9" fontWeight="800" textAnchor="middle">PHASE 03</text>
              <circle cx="160" cy="24" r="14" fill="#fffbeb" stroke="#fde68a" strokeWidth="1" />
              <path d="M 153 25 L 157 20 L 160 27 L 164 22 L 167 25" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <text x="14" y="58" fill="#001738" fontSize="12" fontWeight="800">Observability</text>
              <text x="14" y="74" fill="#64748b" fontSize="9.5" fontWeight="500">P99 SLA & triage</text>
              <rect x="14" y="92" width="162" height="24" rx="6" fill="#fffbeb" stroke="#fef3c7" strokeWidth="1" />
              <circle cx="26" cy="104" r="3.5" fill="#d97706" />
              <text x="36" y="108" fill="#b45309" fontSize="8.5" fontWeight="700">&lt; 5 min MTTD detection</text>
            </g>

            {/* NODE 04: Multi-AZ Disaster Recovery */}
            <g
              className="cloud-ops-station"
              onClick={() => setActivePillarId('pillar-04')}
              transform="translate(910, 125)"
            >
              <rect
                className="station-rect"
                width="190"
                height="130"
                rx="16"
                fill="#ffffff"
                stroke={activePillarId === 'pillar-04' ? '#059669' : '#e2e8f0'}
                strokeWidth={activePillarId === 'pillar-04' ? '2.5' : '1.5'}
                filter="url(#stationShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
              <text x="44" y="28" fill="#059669" fontSize="9" fontWeight="800" textAnchor="middle">PHASE 04</text>
              <circle cx="160" cy="24" r="14" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
              <rect x="153" y="17" width="14" height="4" rx="1.5" fill="#059669" />
              <rect x="153" y="22" width="14" height="4" rx="1.5" fill="#059669" />
              <rect x="153" y="27" width="14" height="4" rx="1.5" fill="#059669" />
              <text x="14" y="58" fill="#001738" fontSize="12" fontWeight="800">Multi-AZ recovery</text>
              <text x="14" y="74" fill="#64748b" fontSize="9.5" fontWeight="500">RTO &lt; 15m &amp; RPO &lt; 1m</text>
              <rect x="14" y="92" width="162" height="24" rx="6" fill="#ecfdf5" stroke="#d1fae5" strokeWidth="1" />
              <circle cx="26" cy="104" r="3.5" fill="#059669" />
              <text x="36" y="108" fill="#047857" fontSize="8.5" fontWeight="700">99.99% Multi-AZ SLA</text>
            </g>
          </svg>
        </div>

        {/* ============================================================== */}
        {/* MOBILE FALLBACK TABS (< 1024px)                                */}
        {/* ============================================================== */}
        <div className="ops-mobile-view" style={{ marginBottom: '1.5rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.75rem'
            }}
          >
            {pillars.map((pil) => {
              const isSelected = activePillarId === pil.id;
              const PilIcon = pil.icon;
              return (
                <div
                  key={pil.id}
                  onClick={() => setActivePillarId(pil.id)}
                  style={{
                    borderRadius: '12px',
                    border: `1.5px solid ${isSelected ? pil.accentColor : '#e2e8f0'}`,
                    backgroundColor: isSelected ? '#ffffff' : '#f8fafc',
                    padding: '1rem',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 6px 18px rgba(0, 23, 56, 0.06)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        backgroundColor: pil.accentBg,
                        color: pil.accentColor,
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px'
                      }}
                    >
                      PHASE {pil.step}
                    </span>
                    <PilIcon size={16} color={pil.accentColor} strokeWidth={2.2} />
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#001738' }}>{pil.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '0.2rem' }}>{pil.subtitle}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* INTERACTIVE DEEP DIVE INSPECTOR                                */}
        {/* ============================================================== */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            border: `1.5px solid ${activePillar.accentBorder}`,
            boxShadow: '0 12px 35px rgba(0, 23, 56, 0.05)',
            padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            position: 'relative'
          }}
        >
          <div className="ops-inspector-grid">
            {/* Left: Pillar Overview & Verification Gate */}
            <div>
              <div style={{ marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
                  {activePillar.subtitle}
                </span>
              </div>

              <h3
                style={{
                  fontSize: 'clamp(1.35rem, 2vw, 1.75rem)',
                  fontWeight: 800,
                  color: '#001738',
                  marginBottom: '1rem',
                  lineHeight: 1.25,
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
                }}
              >
                {activePillar.title}
              </h3>

              <p
                style={{
                  fontSize: '0.98rem',
                  color: '#475569',
                  lineHeight: 1.65,
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {activePillar.summary}
              </p>

              {/* Architecture Gate Callout */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.85rem 1.15rem',
                  borderRadius: '12px',
                  backgroundColor: activePillar.accentBg,
                  border: `1px solid ${activePillar.accentBorder}`
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: activePillar.accentColor,
                    flexShrink: 0
                  }}
                >
                  <ActiveIcon size={20} strokeWidth={2.2} />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738' }}>
                    {activePillar.gateName}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    {activePillar.gateSubtitle}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Technical Deliverables & Target SLA */}
            <div
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                padding: '1.5rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid #e2e8f0'
                }}
              >
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.06em' }}>
                  CORE OPERATIONAL SPECS
                </span>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: activePillar.accentColor,
                    backgroundColor: activePillar.accentBg,
                    padding: '0.2rem 0.55rem',
                    borderRadius: '6px'
                  }}
                >
                  {activePillar.metric} {activePillar.metricLabel}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {activePillar.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.65rem',
                      fontSize: '0.88rem',
                      color: '#334155',
                      lineHeight: 1.5,
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    <CheckCircle2 size={16} color="#3E8F2A" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
