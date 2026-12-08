import React, { useState } from 'react';
import {
  Server,
  Database,
  Smartphone,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Lock,
  GitBranch,
  ArrowRight,
  Activity,
  Layers,
  Cpu
} from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface EngineeringStage {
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

export const MobileEngineering: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('stage-01');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const stages: EngineeringStage[] = [
    {
      id: 'stage-01',
      step: '01',
      title: 'API and backend integration',
      subtitle: 'Resilient network orchestration',
      metric: '<85ms',
      metricLabel: 'Gateway payload latency',
      summary: 'Connect mobile clients to cloud microservices using strongly typed REST and GraphQL interfaces with automatic request retries, token refresh loops, and exponential backoff.',
      specs: [
        'GraphQL & REST typed interfaces with automated TypeScript codegen',
        'Automated JWT refresh loops & cryptographic session rotation',
        'Payload optimization with Brotli & gzip response compression',
        'Intelligent network retry queues with exponential backoff'
      ],
      gateName: 'Security & token rotation',
      gateSubtitle: 'Sanitizes requests & auto-rotates JWTs',
      gateType: 'top',
      accentColor: '#0284c7',
      accentBg: '#eff6ff',
      accentBorder: '#bfdbfe',
      icon: Server
    },
    {
      id: 'stage-02',
      step: '02',
      title: 'Performance and offline sync',
      subtitle: 'Zero-interruption local storage',
      metric: '100%',
      metricLabel: 'Offline data availability',
      summary: 'Enable field personnel and travelers to work uninterrupted without internet connectivity using reactive SQLite or WatermelonDB databases with conflict-resolved cloud sync.',
      specs: [
        'Reactive local storage via SQLite & WatermelonDB architecture',
        'Background sync cron workers and push-triggered sync queues',
        'Delta payload synchronization to conserve mobile bandwidth',
        'Three-way timestamp conflict resolution with zero data loss'
      ],
      gateName: 'Delta conflict engine',
      gateSubtitle: 'Resolves timestamps with zero data loss',
      gateType: 'bottom',
      accentColor: '#3E8F2A',
      accentBg: '#f0fdf4',
      accentBorder: '#bbf7d0',
      icon: Database
    },
    {
      id: 'stage-03',
      step: '03',
      title: 'Device testing and quality assurance',
      subtitle: 'Rigorous physical validation',
      metric: '100+',
      metricLabel: 'Physical devices tested',
      summary: 'Validate production readiness across hundreds of real iOS and Android physical screen dimensions, operating system versions, and hardware processors before release.',
      specs: [
        'Automated end-to-end testing with Maestro and Appium test suites',
        'AWS Device Farm & BrowserStack automated real-device coverage',
        'WCAG, ADA, and 508 compliance screen reader & contrast validation',
        'Real-time memory leak profiling and 60 FPS frame-rate benchmarks'
      ],
      gateName: 'Accessibility & 60 FPS audit',
      gateSubtitle: 'WCAG, ADA, and 508 compliance validation',
      gateType: 'top',
      accentColor: '#0284c7',
      accentBg: '#eff6ff',
      accentBorder: '#bfdbfe',
      icon: Smartphone
    },
    {
      id: 'stage-04',
      step: '04',
      title: 'App Store and Google Play release',
      subtitle: 'Fast-track store publication',
      metric: '100%',
      metricLabel: 'First-pass store approvals',
      summary: 'Navigate strict Apple App Store Review Guidelines and Google Play developer policies with automated Fastlane CI/CD delivery, staged rollouts, and instant hotfix channels.',
      specs: [
        'Fastlane automated release build pipelines with cryptographic signing',
        'App Store Review & Google Play developer policy compliance audits',
        'Phased percentage rollouts (1% to 10% to 100%) with kill-switch gates',
        'Crashlytics real-time telemetry and instant OTA code hotfixes'
      ],
      gateName: 'Store review compliance',
      gateSubtitle: 'Automated Fastlane production builds',
      gateType: 'bottom',
      accentColor: '#d97706',
      accentBg: '#fef3c7',
      accentBorder: '#fde68a',
      icon: Rocket
    }
  ];

  const activeStage = stages.find(s => s.id === activeStageId) || stages[0];

  return (
    <section
      id="section-engineering"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <style>{`
        @keyframes pipelineStream {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes nodeBeaconPulse {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.3); opacity: 1; }
        }
        .pipeline-conduit-flow {
          stroke-dasharray: 6 5;
          animation: pipelineStream 2s linear infinite;
        }
        .pipeline-beacon-dot {
          animation: nodeBeaconPulse 2s ease-in-out infinite;
          transform-origin: center;
        }
        .pipeline-stage-btn {
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .pipeline-stage-btn:hover {
          filter: drop-shadow(0 8px 18px rgba(62, 143, 42, 0.18));
        }

        /* Responsive Viewports for Diagram */
        .pipeline-desktop-view {
          display: block;
          width: 100%;
          height: auto;
        }
        .pipeline-mobile-view {
          display: none;
        }
        .mobile-inspector-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
          gap: 2.5rem;
          alignItems: center;
        }
        @media (max-width: 960px) {
          .pipeline-desktop-view {
            display: none !important;
          }
          .pipeline-mobile-view {
            display: flex !important;
            flex-direction: column;
            gap: 1rem;
          }
          .mobile-inspector-grid {
            grid-template-columns: minmax(0, 1fr) !important;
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
            <Cpu size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>ENGINEERING &amp; RELEASE</span>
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
            From development to deployment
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
            HexaLearn guides your mobile product through architecture, offline synchronization, automated device farm QA, and guaranteed App Store and Google Play publication.
          </p>
        </div>

        {/* =========================================================================
            STATE-OF-THE-ART SVG ARCHITECTURE & RELEASE PIPELINE (DESKTOP)
            - Pure white background with animated streaming data conduits
            - Interconnected 4 development and release phases
            - Alternating top and bottom inspection & compliance gates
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
          {/* Instructions Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem 1rem',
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
                INTERACTIVE ENGINEERING LIFECYCLE
              </span>
            </div>
            <span
              style={{
                fontSize: '0.75rem',
                color: '#64748b',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Click any stage node to inspect specifications
            </span>
          </div>

          <svg
            className="pipeline-desktop-view"
            viewBox="0 0 1160 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ overflow: 'visible' }}
          >
            <defs>
              <linearGradient id="pipeFlowGreen" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="50%" stopColor="#3E8F2A" />
                <stop offset="100%" stopColor="#67C84A" />
              </linearGradient>
              <linearGradient id="pipeFlowAmber" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3E8F2A" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <filter id="gateShadow" x="-10%" y="-10%" width="120%" height="120%">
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

            {/* 1. MAIN HORIZONTAL PIPELINE CONDUITS WITH DATA PACKET STREAMING */}
            {/* Conduit 1 -> 2 */}
            <line x1="245" y1="190" x2="340" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="245" y1="190" x2="340" y2="190" stroke="#0284c7" strokeWidth="3" className="pipeline-conduit-flow" />
            <polygon points="334,186 342,190 334,194" fill="#0284c7" />

            {/* Conduit 2 -> 3 */}
            <line x1="530" y1="190" x2="625" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="530" y1="190" x2="625" y2="190" stroke="#3E8F2A" strokeWidth="3" className="pipeline-conduit-flow" />
            <polygon points="619,186 627,190 619,194" fill="#3E8F2A" />

            {/* Conduit 3 -> 4 */}
            <line x1="815" y1="190" x2="910" y2="190" stroke="#e2e8f0" strokeWidth="4" />
            <line x1="815" y1="190" x2="910" y2="190" stroke="#67C84A" strokeWidth="3" className="pipeline-conduit-flow" />
            <polygon points="904,186 912,190 904,194" fill="#67C84A" />

            {/* 2. ALTERNATING TOP & BOTTOM INSPECTION / GOVERNANCE GATES */}

            {/* Gate 1 (Top Above Stage 01): Security & Token Rotation */}
            <g transform="translate(55, 25)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="1.2"
                filter="url(#gateShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <path d="M 28 20 C 25.5 20 24 21.5 24 24 L 24 26 L 22 26 L 22 34 L 34 34 L 34 26 L 32 26 L 32 24 C 32 21.5 30.5 20 28 20 Z M 26 26 L 26 24 C 26 22.5 27 22 28 22 C 29 22 30 22.5 30 24 L 30 26 Z" fill="#0284c7" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Security & token rotation</text>
              <text x="50" y="38" fill="#64748b" fontSize="8.5" fontWeight="500">Sanitizes & rotates JWTs</text>
            </g>
            {/* Gate 1 Vertical Link */}
            <line x1="150" y1="81" x2="150" y2="125" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="147,120 150,126 153,120" fill="#0284c7" />

            {/* Gate 2 (Bottom Below Stage 02): Delta Conflict Engine */}
            <g transform="translate(340, 298)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#f0fdf4"
                stroke="#bbf7d0"
                strokeWidth="1.2"
                filter="url(#gateShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#86efac" strokeWidth="1" />
              <ellipse cx="28" cy="24" rx="8" ry="3" fill="#3E8F2A" />
              <path d="M 20 24 L 20 30 C 20 32 36 32 36 30 L 36 24 Z" fill="none" stroke="#3E8F2A" strokeWidth="1.2" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Delta conflict engine</text>
              <text x="50" y="38" fill="#15803d" fontSize="8.5" fontWeight="500">Zero data loss sync</text>
            </g>
            {/* Gate 2 Vertical Link */}
            <line x1="435" y1="255" x2="435" y2="298" stroke="#3E8F2A" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="432,292 435,298 438,292" fill="#3E8F2A" />

            {/* Gate 3 (Top Above Stage 03): WCAG, ADA, and 508 Compliance Validation */}
            <g transform="translate(612, 20)">
              <rect
                width="216"
                height="64"
                rx="14"
                fill="#eff6ff"
                stroke="#bfdbfe"
                strokeWidth="1.2"
                filter="url(#gateShadow)"
              />
              <circle cx="28" cy="32" r="14" fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
              <path d="M 28 23 L 34 26 L 34 31 C 34 35 28 38 28 38 C 28 38 22 35 22 31 L 22 26 Z" fill="#0284c7" />
              <path d="M 25 30.5 L 27.5 33 L 31.5 28" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <text x="50" y="25" fill="#001738" fontSize="10.5" fontWeight="800">Accessibility validation</text>
              <text x="50" y="39" fill="#0369a1" fontSize="8.3" fontWeight="700">WCAG, ADA, and 508</text>
              <text x="50" y="51" fill="#0369a1" fontSize="8.3" fontWeight="700">compliance validation</text>
            </g>
            {/* Gate 3 Vertical Link */}
            <line x1="720" y1="84" x2="720" y2="125" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="717,120 720,126 723,120" fill="#0284c7" />

            {/* Gate 4 (Bottom Below Stage 04): Fastlane CI/CD Automated Publication */}
            <g transform="translate(910, 298)">
              <rect
                width="190"
                height="56"
                rx="14"
                fill="#fef3c7"
                stroke="#fde68a"
                strokeWidth="1.2"
                filter="url(#gateShadow)"
              />
              <circle cx="28" cy="28" r="14" fill="#ffffff" stroke="#fcd34d" strokeWidth="1" />
              <polygon points="28,19 30,23 35,23 31,26 33,31 28,28 23,31 25,26 21,23 26,23" fill="#d97706" />
              <text x="50" y="24" fill="#001738" fontSize="10.5" fontWeight="800">Store review compliance</text>
              <text x="50" y="38" fill="#b45309" fontSize="8.5" fontWeight="500">Fastlane automated builds</text>
            </g>
            {/* Gate 4 Vertical Link */}
            <line x1="1005" y1="255" x2="1005" y2="298" stroke="#d97706" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="1002,292 1005,298 1008,292" fill="#d97706" />

            {/* 3. FOUR CORE PIPELINE NODES (STAGE 01 -> STAGE 04) */}

            {/* NODE 01: API & Microservices */}
            <g
              className="pipeline-stage-btn"
              onClick={() => setActiveStageId('stage-01')}
              transform="translate(55, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activeStageId === 'stage-01' ? '#ffffff' : '#f8fafc'}
                stroke={activeStageId === 'stage-01' ? '#0284c7' : '#e2e8f0'}
                strokeWidth={activeStageId === 'stage-01' ? '2.5' : '1.5'}
                filter="url(#gateShadow)"
              />
              {/* Header */}
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <text x="44" y="28" fill="#0284c7" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 01</text>
              <circle cx="168" cy="24" r="4" fill="#0284c7" className="pipeline-beacon-dot" />

              {/* Graphic Icon Emblem */}
              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#eff6ff" />
                <path d="M 8 13 C 8 10 11 8 14 8 C 16 8 18 9 19 11 C 20 10 22 10 23 11 C 25 11 27 13 27 15 C 28 16 29 18 29 20 C 29 23 27 25 24 25 L 11 25 C 8 25 6 23 6 20 C 6 17 8 14 11 13 Z" fill="#0284c7" opacity="0.85" />
              </g>

              {/* Title & Metric */}
              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">API & backend</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">REST & GraphQL mesh</text>

              {/* Metric Tag */}
              <rect x="14" y="92" width="162" height="24" rx="6" fill="#f0f9ff" stroke="#e0f2fe" strokeWidth="1" />
              <text x="95" y="108" fill="#0369a1" fontSize="9.5" fontWeight="800" textAnchor="middle">&lt;85ms gateway latency</text>
            </g>

            {/* NODE 02: Offline SQLite Sync */}
            <g
              className="pipeline-stage-btn"
              onClick={() => setActiveStageId('stage-02')}
              transform="translate(340, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activeStageId === 'stage-02' ? '#ffffff' : '#f8fafc'}
                stroke={activeStageId === 'stage-02' ? '#3E8F2A' : '#e2e8f0'}
                strokeWidth={activeStageId === 'stage-02' ? '2.5' : '1.5'}
                filter="url(#gateShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="1" />
              <text x="44" y="28" fill="#3E8F2A" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 02</text>
              <circle cx="168" cy="24" r="4" fill="#3E8F2A" className="pipeline-beacon-dot" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#f0fdf4" />
                <ellipse cx="18" cy="12" rx="10" ry="3.5" fill="#3E8F2A" />
                <path d="M 8 12 L 8 18 C 8 20.5 28 20.5 28 18 L 28 12 Z" fill="none" stroke="#3E8F2A" strokeWidth="1.3" />
                <path d="M 8 18 L 8 24 C 8 26.5 28 26.5 28 24 L 28 18 Z" fill="none" stroke="#3E8F2A" strokeWidth="1.3" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Offline sync engine</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">SQLite & WatermelonDB</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#f0fdf4" stroke="#dcfce7" strokeWidth="1" />
              <text x="95" y="108" fill="#15803d" fontSize="9.5" fontWeight="800" textAnchor="middle">100% offline data sync</text>
            </g>

            {/* NODE 03: Automated Device Farm QA */}
            <g
              className="pipeline-stage-btn"
              onClick={() => setActiveStageId('stage-03')}
              transform="translate(625, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activeStageId === 'stage-03' ? '#ffffff' : '#f8fafc'}
                stroke={activeStageId === 'stage-03' ? '#0284c7' : '#e2e8f0'}
                strokeWidth={activeStageId === 'stage-03' ? '2.5' : '1.5'}
                filter="url(#gateShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
              <text x="44" y="28" fill="#0284c7" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 03</text>
              <circle cx="168" cy="24" r="4" fill="#0284c7" className="pipeline-beacon-dot" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#eff6ff" />
                <rect x="11" y="7" width="14" height="22" rx="3" fill="none" stroke="#0284c7" strokeWidth="1.5" />
                <line x1="16" y1="26" x2="20" y2="26" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Device farm QA</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">iOS & Android farm</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#eff6ff" stroke="#dbeafe" strokeWidth="1" />
              <text x="95" y="108" fill="#0369a1" fontSize="9.5" fontWeight="800" textAnchor="middle">100+ physical devices</text>
            </g>

            {/* NODE 04: App Store & Google Play Release */}
            <g
              className="pipeline-stage-btn"
              onClick={() => setActiveStageId('stage-04')}
              transform="translate(910, 125)"
            >
              <rect
                width="190"
                height="130"
                rx="18"
                fill={activeStageId === 'stage-04' ? '#ffffff' : '#f8fafc'}
                stroke={activeStageId === 'stage-04' ? '#d97706' : '#e2e8f0'}
                strokeWidth={activeStageId === 'stage-04' ? '2.5' : '1.5'}
                filter="url(#gateShadow)"
              />
              <rect x="14" y="14" width="60" height="20" rx="5" fill="#fef3c7" stroke="#fde68a" strokeWidth="1" />
              <text x="44" y="28" fill="#d97706" fontSize="9.5" fontWeight="800" textAnchor="middle">PHASE 04</text>
              <circle cx="168" cy="24" r="4" fill="#d97706" className="pipeline-beacon-dot" />

              <g transform="translate(18, 44)">
                <rect width="36" height="36" rx="8" fill="#fef3c7" />
                <polygon points="18,10 24,19 12,19" fill="#d97706" />
                <rect x="15" y="19" width="6" height="6" fill="#d97706" />
                <polygon points="12,23 18,28 24,23" fill="#F59E0B" />
              </g>

              <text x="64" y="58" fill="#001738" fontSize="12" fontWeight="800">Store release</text>
              <text x="64" y="72" fill="#64748b" fontSize="9" fontWeight="600">App Store & Play Store</text>

              <rect x="14" y="92" width="162" height="24" rx="6" fill="#fef3c7" stroke="#fef08a" strokeWidth="1" />
              <text x="95" y="108" fill="#b45309" fontSize="9.5" fontWeight="800" textAnchor="middle">Fastlane CI/CD publication</text>
            </g>
          </svg>

          {/* =========================================================================
              RESPONSIVE MOBILE PIPELINE VIEW (Vertical Stack for Screens < 960px)
          ========================================================================= */}
          <div className="pipeline-mobile-view">
            {stages.map((stg) => {
              const StgIcon = stg.icon;
              const isSelected = activeStageId === stg.id;
              return (
                <div
                  key={stg.id}
                  onClick={() => setActiveStageId(stg.id)}
                  style={{
                    borderRadius: '16px',
                    border: isSelected ? `2px solid ${stg.accentColor}` : '1px solid #e2e8f0',
                    backgroundColor: isSelected ? '#ffffff' : '#f8fafc',
                    padding: '1.1rem 1rem',
                    cursor: 'pointer',
                    boxShadow: isSelected ? '0 8px 24px rgba(0, 23, 56, 0.08)' : 'none',
                    boxSizing: 'border-box'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        backgroundColor: stg.accentBg,
                        color: stg.accentColor,
                        padding: '0.22rem 0.55rem',
                        borderRadius: '6px',
                        whiteSpace: 'nowrap',
                        flexShrink: 0
                      }}
                    >
                      PHASE {stg.step}
                    </span>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: '#3E8F2A',
                        lineHeight: 1.3,
                        textAlign: 'right'
                      }}
                    >
                      {stg.metric} {stg.metricLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        backgroundColor: stg.accentBg,
                        color: stg.accentColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '2px'
                      }}
                    >
                      <StgIcon size={18} strokeWidth={2.2} />
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#001738', margin: 0, lineHeight: 1.3, textWrap: 'wrap' }}>
                        {stg.title}
                      </h4>
                      <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0.25rem 0 0 0', lineHeight: 1.4 }}>
                        {stg.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            DYNAMIC ENGINEERING DEEP-DIVE INSPECTOR PANEL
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
          <div className="mobile-inspector-grid">
            {/* Left: Stage Overview & Metric Guarantee */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '6px',
                  backgroundColor: activeStage.accentBg,
                  color: activeStage.accentColor,
                  border: `1px solid ${activeStage.accentBorder}`,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {activeStage.subtitle}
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
                {activeStage.title}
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
                {activeStage.summary}
              </p>

              {/* SLA Metric Card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem 1.25rem',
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
                      color: activeStage.accentColor,
                      lineHeight: 1,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {activeStage.metric}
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
                    {activeStage.metricLabel}
                  </div>
                </div>
                <div style={{ width: '1px', height: '40px', backgroundColor: '#cbd5e1' }} />
                <div style={{ fontSize: '0.85rem', color: '#334155', lineHeight: 1.45, fontWeight: 600 }}>
                  Active verification gate: <span style={{ color: '#001738', fontWeight: 800 }}>{activeStage.gateName}</span>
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
                CORE TECHNICAL DELIVERABLES:
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {activeStage.specs.map((spec, sIdx) => (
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
            Apple APNs &amp; Google FCM integration
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            Offline SQLite &amp; WatermelonDB sync
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            WCAG, ADA, and 508 compliance validation
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: '#334155', fontWeight: 600 }}>
            <span style={{ color: '#3E8F2A', fontWeight: 800 }}>✓</span>
            {iso27001Fact.display || 'ISO/IEC 27001:2022'} certified DevSecOps
          </div>
        </div>
      </div>
    </section>
  );
};
