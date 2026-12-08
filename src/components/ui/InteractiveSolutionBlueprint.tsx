import React, { useState } from 'react';
import {
  Users,
  Database,
  Layers,
  Network,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Workflow,
  Sparkles,
  ArrowRight,
  Cpu
} from 'lucide-react';

interface ArchitectureTier {
  id: string;
  number: string;
  name: string;
  shortTitle: string;
  badge: string;
  icon: any;
  accentColor: string;
  headline: string;
  summary: string;
  coreCapabilities: {
    title: string;
    description: string;
  }[];
  keyOutcome: string;
}

export const InteractiveSolutionBlueprint: React.FC = () => {
  const [activeTierId, setActiveTierId] = useState<string>('experience');

  const tiers: ArchitectureTier[] = [
    {
      id: 'experience',
      number: '01',
      name: 'User experience & portals',
      shortTitle: 'User portals',
      badge: 'Front-end layer',
      icon: Users,
      accentColor: '#004593',
      headline: 'Fast, easy-to-use screens for every user role.',
      summary: 'Responsive single-page applications built for quick interaction, clean navigation, and smooth performance on desktop, tablet, and mobile devices.',
      coreCapabilities: [
        { title: 'Learner & staff portals', description: 'Accessible self-service workspaces with zero lag.' },
        { title: 'Manager dashboards', description: 'Real-time overview dashboards with instant filters.' },
        { title: 'Admin consoles', description: 'Centralized settings, permissions, and user roster controls.' }
      ],
      keyOutcome: 'Zero interface confusion with verified WCAG, ADA, and 508 compliance'
    },
    {
      id: 'applications',
      number: '02',
      name: 'Business logic & workflows',
      shortTitle: 'Logic & workflows',
      badge: 'Logic core',
      icon: Workflow,
      accentColor: '#3E8F2A',
      headline: 'Automated processes that run without error.',
      summary: 'Clean, dependable business logic engines executing approval routes, automated notifications, assessment grading, and business calculations.',
      coreCapabilities: [
        { title: 'Process automation', description: 'Multi-step approval flows and task assignments.' },
        { title: 'Learning engines', description: 'Automated scoring, tracking, and certificate issuance.' },
        { title: 'Event triggers', description: 'Instant transactional notifications without system delays.' }
      ],
      keyOutcome: 'Dependable automation built to support 150,000+ active users'
    },
    {
      id: 'integration',
      number: '03',
      name: 'Connected APIs & integrations',
      shortTitle: 'APIs & integrations',
      badge: 'Connected systems',
      icon: Network,
      accentColor: '#00b4b8',
      headline: 'Seamless communication across all your software.',
      summary: 'Secure data connectors linking your ERP, CRM, HR systems, and third-party services so information flows automatically without manual copy-paste.',
      coreCapabilities: [
        { title: 'Single sign-on (SSO)', description: 'One-click login using Okta, Azure AD, or Google Workspace.' },
        { title: 'Live data connectors', description: 'Bi-directional sync with SAP, Salesforce, and custom tools.' },
        { title: 'Secure API gateways', description: 'Encrypted communication with built-in speed optimization.' }
      ],
      keyOutcome: 'Eliminates duplicate data entry across departments and systems'
    },
    {
      id: 'data',
      number: '04',
      name: 'Secure data & storage',
      shortTitle: 'Data & storage',
      badge: 'Data layer',
      icon: Database,
      accentColor: '#004593',
      headline: 'Organized, private, and high-speed data storage.',
      summary: 'Tenant-isolated databases and high-speed memory caching ensuring your company records stay completely private, fast to query, and backed up automatically.',
      coreCapabilities: [
        { title: 'Isolated schemas', description: 'Complete data privacy and security between business units.' },
        { title: 'Fast-memory caching', description: 'Sub-second lookup speeds for catalogs and records.' },
        { title: 'Audit trail & backups', description: 'Automatic daily backups and permanent activity logs.' }
      ],
      keyOutcome: '100% full client ownership of all databases and data records'
    },
    {
      id: 'security',
      number: '05',
      name: 'Cloud & infrastructure security',
      shortTitle: 'Cloud & security',
      badge: 'Infrastructure',
      icon: ShieldCheck,
      accentColor: '#3E8F2A',
      headline: 'Enterprise-grade hosting with continuous uptime.',
      summary: 'Hardened cloud environments with automated deployment pipelines, continuous health monitoring, and guaranteed 99.9% uptime.',
      coreCapabilities: [
        { title: 'Enterprise security', description: 'Audited compliance and bank-grade AES-256 encryption.' },
        { title: 'Automated cloud scaling', description: 'AWS cloud setups that scale dynamically during traffic peaks.' },
        { title: 'Zero-downtime releases', description: 'Seamless product updates without taking systems offline.' }
      ],
      keyOutcome: 'Zero deployment interruptions and guaranteed 99.9% production uptime'
    }
  ];

  const activeTier = tiers.find((t) => t.id === activeTierId) || tiers[0];
  const activeIdx = tiers.findIndex((t) => t.id === activeTierId);

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        padding: 'clamp(1.25rem, 2vw, 1.75rem)',
        position: 'relative',
        boxShadow: '0 8px 30px rgba(0, 18, 56, 0.04)',
        overflow: 'hidden'
      }}
    >
      {/* Ultra-Thin Architectural Vector Topology Background (Visible Explaining Whole-System Data Flow) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 0
        }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1000 450"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%' }}
        >
          <defs>
            <linearGradient id="blueprintTrackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#004593" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#00b4b8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#3E8F2A" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="packetLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00b4b8" stopOpacity="0" />
              <stop offset="50%" stopColor="#00b4b8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#3E8F2A" stopOpacity="0" />
            </linearGradient>
            <pattern id="microGridPattern" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(0, 69, 147, 0.065)" strokeWidth="0.8" />
            </pattern>
          </defs>

          {/* Substrate Micro-Grid Matrix */}
          <rect width="1000" height="450" fill="url(#microGridPattern)" />

          {/* Architectural Bus Lines Linking Stepper Layer Stations */}
          <path d="M 60 54 H 940" stroke="url(#blueprintTrackGrad)" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M 60 128 H 940" stroke="url(#blueprintTrackGrad)" strokeWidth="1" />
          
          {/* Vertical Interconnect Traces with Clean Architectural Offsets */}
          <path d="M 100 54 V 128 L 120 148 V 430" stroke="rgba(0, 69, 147, 0.18)" strokeWidth="1" />
          <path d="M 300 54 V 128 L 320 148 V 430" stroke="rgba(0, 180, 184, 0.18)" strokeWidth="1" />
          <path d="M 500 54 V 128 L 520 148 V 430" stroke="rgba(0, 180, 184, 0.18)" strokeWidth="1" />
          <path d="M 700 54 V 128 L 720 148 V 430" stroke="rgba(62, 143, 42, 0.18)" strokeWidth="1" />
          <path d="M 900 54 V 128 L 880 148 V 430" stroke="rgba(62, 143, 42, 0.18)" strokeWidth="1" />

          {/* Primary Flowing System Bus: User UI (L1) -> Logic (L2) -> APIs (L3) -> Data (L4) -> Cloud (L5) */}
          <path
            d="M 40 76 C 200 76, 250 115, 500 115 C 750 115, 800 76, 960 76"
            stroke="url(#blueprintTrackGrad)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <path
            d="M 40 76 C 200 76, 250 115, 500 115 C 750 115, 800 76, 960 76"
            stroke="url(#packetLaserGrad)"
            strokeWidth="2.2"
            strokeDasharray="60 180"
            className="smooth-flow-line"
          />

          {/* Secondary Lower Return Bus Circuit */}
          <path
            d="M 60 425 H 460 L 500 395 H 940"
            stroke="url(#blueprintTrackGrad)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
          />
          <path
            d="M 60 425 H 460 L 500 395 H 940"
            stroke="url(#packetLaserGrad)"
            strokeWidth="2"
            strokeDasharray="40 160"
            className="smooth-flow-line-reverse"
          />

          {/* Optical Junction Nodes */}
          <circle cx="500" cy="395" r="3.5" fill="#00b4b8" />
          <circle cx="500" cy="395" r="7" stroke="#00b4b8" strokeWidth="1" strokeOpacity="0.4" />
          <circle cx="100" cy="54" r="3" fill="#004593" />
          <circle cx="300" cy="54" r="3" fill="#00b4b8" />
          <circle cx="500" cy="54" r="3" fill="#00b4b8" />
          <circle cx="700" cy="54" r="3" fill="#3E8F2A" />
          <circle cx="900" cy="54" r="3" fill="#3E8F2A" />
        </svg>
      </div>

      {/* Top Header Strip (Clean, High-Density) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '0.85rem',
          marginBottom: '1rem',
          borderBottom: '1px solid rgba(0, 69, 147, 0.1)',
          flexWrap: 'wrap',
          gap: '0.5rem',
          position: 'relative',
          zIndex: 1
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '6px',
              backgroundColor: `${activeTier.accentColor}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: activeTier.accentColor
            }}
          >
            <Layers size={14} />
          </div>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            5-LAYER CONNECTED SYSTEM TOPOLOGY
          </span>
        </div>

        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
          Click any layer to inspect components
        </div>
      </div>

      {/* 5-Layer Compact Stepper Tab Navigation */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0.5rem',
          marginBottom: '1.25rem',
          position: 'relative',
          zIndex: 1
        }}
        className="blueprint-compact-stepper"
      >
        {tiers.map((tier, idx) => {
          const TierIcon = tier.icon;
          const isActive = tier.id === activeTierId;

          return (
            <button
              key={tier.id}
              onClick={() => setActiveTierId(tier.id)}
              style={{
                padding: '0.65rem 0.75rem',
                borderRadius: '10px',
                backgroundColor: isActive ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.5)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1.5px solid',
                borderColor: isActive ? tier.accentColor : 'rgba(0, 69, 147, 0.1)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                transition: 'all 0.2s ease',
                boxShadow: isActive ? '0 4px 12px rgba(0, 23, 56, 0.06)' : 'none',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Clean Active Accent Line */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2.5px',
                    backgroundColor: tier.accentColor
                  }}
                />
              )}

              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  backgroundColor: isActive ? `${tier.accentColor}15` : '#ffffff',
                  border: `1px solid ${isActive ? tier.accentColor : 'rgba(0, 69, 147, 0.1)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: tier.accentColor,
                  flexShrink: 0
                }}
              >
                <TierIcon size={13} />
              </div>

              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: '0.62rem', fontWeight: 800, color: tier.accentColor, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {tier.number}
                </div>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--brand-navy-950, #000c22)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {tier.shortTitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Streamlined Active Layer Inspector (Clean Bento Layout) */}
      <div
        style={{
          backgroundColor: 'rgba(248, 250, 252, 0.75)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: '14px',
          border: '1.5px solid var(--border-light, #e2e8f0)',
          padding: '1.25rem 1.5rem',
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '1.5rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
          boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
          transition: 'all 0.25s ease'
        }}
        className="blueprint-compact-detail"
      >
        {/* Left: Summary & 3 Concrete Core Capabilities */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 800,
                color: activeTier.accentColor,
                backgroundColor: `${activeTier.accentColor}12`,
                padding: '0.15rem 0.5rem',
                borderRadius: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}
            >
              LAYER {activeTier.number} · {activeTier.badge}
            </span>
          </div>

          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.3, marginBottom: '0.45rem' }}>
            {activeTier.headline}
          </h3>

          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: '0 0 1rem' }}>
            {activeTier.summary}
          </p>

          {/* 3 Core Capability Deliverables */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }} className="blueprint-tri-grid">
            {activeTier.coreCapabilities.map((cap, cIdx) => (
              <div
                key={cIdx}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  padding: '0.65rem 0.75rem',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  boxShadow: '0 2px 6px rgba(0, 18, 56, 0.02)'
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.2rem' }}>
                  {cap.title}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.35 }}>
                  {cap.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Dark Premium PROVEN BUSINESS OUTCOME Card (#001238) */}
        <div
          style={{
            backgroundColor: '#001238',
            backgroundImage: 'radial-gradient(ellipse 90% 70% at 85% 15%, rgba(0, 180, 184, 0.18), transparent 70%)',
            color: '#ffffff',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '165px',
            boxShadow: '0 8px 25px rgba(0, 18, 56, 0.25)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle Top Accent Bar Matching Active Layer */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              backgroundColor: activeTier.accentColor
            }}
          />

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <ShieldCheck size={16} color="var(--brand-accent-vibrant, #67C84A)" />
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                PROVEN BUSINESS OUTCOME
              </span>
            </div>

            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.4, marginBottom: '0.45rem' }}>
              {activeTier.keyOutcome}
            </div>

            <p style={{ fontSize: '0.76rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45, margin: 0 }}>
              Tested in high-volume production with full continuous monitoring and guaranteed zero architecture lock-in.
            </p>
          </div>

          <div
            style={{
              paddingTop: '0.65rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '0.85rem'
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--brand-accent-vibrant, #67C84A)' }}>
              <Lock size={12} />
              <span>100% client IP ownership</span>
            </div>
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#00d2d4' }}>Enterprise grade security</span>
          </div>
        </div>
      </div>

      {/* Smooth Non-Distracting Line Animation Styles */}
      <style>{`
        @keyframes smoothFlowDash {
          0% {
            stroke-dashoffset: 240;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        @keyframes smoothFlowDashReverse {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: 200;
          }
        }
        .smooth-flow-line {
          animation: smoothFlowDash 5s linear infinite;
        }
        .smooth-flow-line-reverse {
          animation: smoothFlowDashReverse 7s linear infinite;
        }
        @media (max-width: 960px) {
          .blueprint-compact-stepper {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .blueprint-compact-detail {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .blueprint-tri-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 580px) {
          .blueprint-compact-stepper {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
