import React, { useState } from 'react';
import {
  Search,
  Compass,
  Code2,
  Sparkles,
  RefreshCw,
  BarChart3,
  ChevronRight,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface CapabilityStage {
  id: string;
  stageNumber: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  icon: any;
  accentColor: string;
  glowColor: string;
  connectedServices: { name: string; slug: string; tag?: string }[];
  deliverables: string[];
  metricHighlight: { value: string; label: string };
}

export const ElearningCapabilityModel: React.FC<{ onNavigate?: (route: string) => void }> = ({ onNavigate }) => {
  const [activeStageId, setActiveStageId] = useState<string>('design');

  const stages: CapabilityStage[] = [
    {
      id: 'discover',
      stageNumber: '01',
      name: 'Discover',
      tagline: 'Competency Decomposition & Performance Architecture',
      badge: 'Pedagogical Gap Analysis',
      description:
        'We deep-dive with enterprise SMEs and compliance directors to unpack proprietary SOPs, establish adult behavioral rubrics, and map clear workforce performance outcomes before writing a single slide.',
      icon: Search,
      accentColor: '#00d2d4',
      glowColor: 'rgba(0, 210, 212, 0.25)',
      connectedServices: [
        { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', tag: 'Architecture' },
        { name: 'Blended Learning Solutions', slug: '/services/elearning/blended-learning', tag: 'Hybrid' }
      ],
      deliverables: ['Performance Gap Analysis Blueprint', 'Audience Personas & Role Matrix', 'Bloom Taxonomy Evaluation Rubric'],
      metricHighlight: { value: '100%', label: 'SOP Competency Alignment' }
    },
    {
      id: 'design',
      stageNumber: '02',
      name: 'Design',
      tagline: 'Learning Experience Design & Cognitive Scaffolding',
      badge: 'Human-Centered LXD',
      description:
        'Architecting structured adult learning journeys based on Bloom’s Revised Taxonomy, cognitive load optimization, and modular micro-paths. Every interaction is engineered around what learners must execute on the job.',
      icon: Compass,
      accentColor: '#67C84A',
      glowColor: 'rgba(103, 200, 74, 0.25)',
      connectedServices: [
        { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', tag: 'Core Pedagogy' },
        { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', tag: 'Bespoke' },
        { name: 'Scenario-Based Learning', slug: '/services/elearning/scenario-based', tag: 'Branching' }
      ],
      deliverables: ['Detailed Multi-Branch Storyboards', 'Instructional Wireframes & UX Flow', 'Adaptive Decision Logic Trees'],
      metricHighlight: { value: '40%+', label: 'Higher Long-Term Retention' }
    },
    {
      id: 'develop',
      stageNumber: '03',
      name: 'Develop',
      tagline: 'Custom HTML5 & Simulation Engineering',
      badge: 'Multi-Screen Parity',
      description:
        'Multi-disciplinary authoring pods building responsive HTML5 courseware in Articulate Storyline, Rise, dominKnow One, and custom React modules with pixel-perfect brand fidelity and zero device friction.',
      icon: Code2,
      accentColor: '#38bdf8',
      glowColor: 'rgba(56, 189, 248, 0.25)',
      connectedServices: [
        { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', tag: 'HTML5' },
        { name: '360-Degree Interactive Learning', slug: '/services/elearning/360-degree', tag: 'Spatial' }
      ],
      deliverables: ['Responsive HTML5 Course Packages', 'Custom Interactive Simulation Engines', 'Multi-Language Audio Stems'],
      metricHighlight: { value: '99.9%', label: 'Cross-Device LMS Parity' }
    },
    {
      id: 'engage',
      stageNumber: '04',
      name: 'Engage',
      tagline: 'Scenario Branching, Simulations & Mastery Gating',
      badge: 'High-Stakes Practice',
      description:
        'Transforming passive reading into consequence-driven practice. Authentic simulated failure states, gamified Bronze/Silver/Gold mastery tracks, and immersive 360° virtual job site environments.',
      icon: Sparkles,
      accentColor: '#ffcd26',
      glowColor: 'rgba(255, 205, 38, 0.25)',
      connectedServices: [
        { name: 'Scenario-Based Learning', slug: '/services/elearning/scenario-based', tag: 'Simulations' },
        { name: 'Gamified Learning & Serious Games', slug: '/services/elearning/gamified-learning', tag: 'Mastery' },
        { name: 'Microlearning & Bite-Sized Content', slug: '/services/elearning/microlearning', tag: 'Performance' }
      ],
      deliverables: ['Risk-Free Software Sandbox Simulators', 'Tiered Achievement Credential Paths', 'Mobile Micro-Challenge Cards'],
      metricHighlight: { value: '0 Risk', label: 'Production Ramp-Up Safety' }
    },
    {
      id: 'modernize',
      stageNumber: '05',
      name: 'Modernize',
      tagline: 'High-Velocity Flash & Portfolio Transformation',
      badge: 'Hexa Studio Pipeline',
      description:
        'Industrialized transformation factory rescuing legacy Flash SWF files, static PDFs, and outdated slide decks into responsive, modern HTML5 without losing underlying pedagogical logic.',
      icon: RefreshCw,
      accentColor: '#00d2d4',
      glowColor: 'rgba(0, 210, 212, 0.25)',
      connectedServices: [
        { name: 'Content & Flash Modernization', slug: '/services/elearning/content-conversion', tag: '7,400+ Delivered' }
      ],
      deliverables: ['Automated Batch Conversion Pipelines', 'Course Rebranding & Layout Restyling', 'Mobile-Reflow Architecture'],
      metricHighlight: { value: '7,400+', label: 'Modules Converted' }
    },
    {
      id: 'measure',
      stageNumber: '06',
      name: 'Measure',
      tagline: 'SCORM, xAPI Telemetry & WCAG 2.1 AA Governance',
      badge: 'Enterprise Audited',
      description:
        'End-to-end telemetry instrumentation and accessibility compliance. Clean SCORM 1.2/2004 manifest packaging, deep xAPI behavioral statement tracking, and certified Section 508 / WCAG VPAT auditing.',
      icon: BarChart3,
      accentColor: '#10b981',
      glowColor: 'rgba(16, 185, 129, 0.25)',
      connectedServices: [
        { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', tag: 'xAPI / SCORM' }
      ],
      deliverables: ['Granular xAPI Learning Record Feeds', 'WCAG 2.1 AA Compliance Certification', 'LMS Manifest Validation Reports'],
      metricHighlight: { value: '100%', label: 'WCAG 2.1 AA Conformance' }
    }
  ];

  const activeStageIndex = stages.findIndex((s) => s.id === activeStageId);
  const activeStage = stages[activeStageIndex >= 0 ? activeStageIndex : 1];

  return (
    <div
      className="elearning-capability-model-fancy-wrapper"
      style={{
        backgroundColor: '#001238',
        borderRadius: 'var(--radius-2xl, 24px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: 'clamp(1.5rem, 3.5vw, 3rem)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 25px 70px rgba(0, 0, 0, 0.55)',
        backgroundImage:
          'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(0, 210, 212, 0.15), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 110%, rgba(103, 200, 74, 0.12), transparent 70%)'
      }}
    >
      {/* Background Cyber Tech Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.8,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Top Telemetry Header Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '1.25rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(0, 210, 212, 0.12)',
              border: '1px solid rgba(0, 210, 212, 0.3)',
              color: '#00d2d4',
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            <Zap size={12} color="#00d2d4" />
            <span>SIX-STAGE DELIVERY MATRIX</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.5)', fontWeight: 600 }}>
            Interactive Capability Pipeline
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)' }}>
          <span>Active Pipeline:</span>
          <span style={{ color: activeStage.accentColor, fontWeight: 800 }}>
            Stage {activeStage.stageNumber} — {activeStage.name}
          </span>
        </div>
      </div>

      {/* 01. Holographic Pipeline Track Tabs (6 Stages) */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '0.85rem',
          marginBottom: '2rem'
        }}
        className="capability-hologram-tabs-grid"
      >
        {stages.map((stg, i) => {
          const IconComp = stg.icon;
          const isActive = stg.id === activeStageId;
          return (
            <button
              key={stg.id}
              onClick={() => setActiveStageId(stg.id)}
              style={{
                backgroundColor: isActive ? 'rgba(0, 24, 69, 0.9)' : 'rgba(255, 255, 255, 0.03)',
                border: '1.5px solid',
                borderColor: isActive ? stg.accentColor : 'rgba(255, 255, 255, 0.08)',
                borderRadius: 'var(--radius-xl, 14px)',
                padding: '1.2rem 1rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                boxShadow: isActive ? `0 10px 30px ${stg.glowColor}` : 'none',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                }
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 900,
                      color: isActive ? stg.accentColor : 'rgba(255, 255, 255, 0.4)',
                      letterSpacing: '0.06em'
                    }}
                  >
                    STAGE {stg.stageNumber}
                  </span>
                  <IconComp size={16} color={isActive ? stg.accentColor : 'rgba(255, 255, 255, 0.5)'} />
                </div>
                <div
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.85)',
                    letterSpacing: '-0.01em'
                  }}
                >
                  {stg.name}
                </div>
              </div>

              {/* Animated Current Flow Line at bottom of stage card */}
              <div
                className="stage-flow-line-container"
                style={{
                  marginTop: '0.85rem',
                  height: '3px',
                  width: '100%',
                  borderRadius: '3px',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.05)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Flowing current beam */}
                <div
                  className={`stage-current-beam ${isActive ? 'active' : ''}`}
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    width: isActive ? '100%' : '45%',
                    borderRadius: '3px',
                    background: isActive
                      ? `linear-gradient(90deg, transparent 0%, ${stg.accentColor} 50%, #ffffff 85%, ${stg.accentColor} 100%)`
                      : `linear-gradient(90deg, transparent 0%, ${stg.accentColor}88 60%, transparent 100%)`,
                    boxShadow: `0 0 10px ${stg.accentColor}`,
                    animation: isActive
                      ? 'stageElectricFlowActive 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite'
                      : `stageElectricFlow 3s ease-in-out ${i * 0.4}s infinite`
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* 02. Active Stage Futuristic Bento Display Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'rgba(0, 20, 56, 0.75)',
          borderRadius: 'var(--radius-xl, 18px)',
          padding: 'clamp(1.75rem, 3vw, 2.5rem)',
          border: '1.5px solid rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(16px)',
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.75fr',
          gap: '2.5rem',
          alignItems: 'center',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.1)'
        }}
        className="capability-bento-breakdown-grid"
      >
        {/* Left Side: Editorial Breakdown & Direct Services Links */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 900,
                color: activeStage.accentColor,
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
            >
              STAGE {activeStage.stageNumber} CAPABILITY FOCUS
            </span>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                color: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                padding: '0.15rem 0.55rem',
                borderRadius: '4px',
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
            >
              {activeStage.badge}
            </span>
          </div>

          <h3
            style={{
              fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)',
              color: '#ffffff',
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}
          >
            {activeStage.tagline}
          </h3>

          <p
            style={{
              fontSize: '0.975rem',
              color: 'rgba(255, 255, 255, 0.82)',
              lineHeight: 1.65,
              marginBottom: '1.75rem'
            }}
          >
            {activeStage.description}
          </p>

          {/* Connected Services Link Pills */}
          <div>
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'rgba(255, 255, 255, 0.6)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.75rem'
              }}
            >
              Connected Practice Services:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {activeStage.connectedServices.map((srv, i) => (
                <a
                  key={i}
                  href={srv.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.(srv.slug);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.55rem 0.95rem',
                    borderRadius: 'var(--radius-lg, 10px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    color: '#ffffff',
                    fontSize: '0.825rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    backdropFilter: 'blur(8px)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = activeStage.accentColor;
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  <span>{srv.name}</span>
                  {srv.tag && (
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        color: activeStage.accentColor,
                        backgroundColor: 'rgba(0, 0, 0, 0.35)',
                        padding: '0.15rem 0.45rem',
                        borderRadius: '4px'
                      }}
                    >
                      {srv.tag}
                    </span>
                  )}
                  <ChevronRight size={13} color={activeStage.accentColor} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Deliverables Glass Panel + KPI Stat Chip */}
        <div
          style={{
            backgroundColor: 'rgba(0, 14, 40, 0.85)',
            borderRadius: 'var(--radius-lg, 14px)',
            padding: '1.75rem',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1.5rem'
          }}
        >
          {/* KPI Stat Block */}
          <div
            style={{
              padding: '1rem',
              borderRadius: 'var(--radius-md, 8px)',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 900, color: activeStage.accentColor, lineHeight: 1 }}>
                {activeStage.metricHighlight.value}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.7)', fontWeight: 600, marginTop: '0.3rem' }}>
                {activeStage.metricHighlight.label}
              </div>
            </div>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ShieldCheck size={20} color={activeStage.accentColor} />
            </div>
          </div>

          {/* Verified Deliverables List */}
          <div>
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '0.85rem'
              }}
            >
              Verified Stage Deliverables:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {activeStage.deliverables.map((del, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    fontSize: '0.85rem',
                    color: 'rgba(255, 255, 255, 0.85)',
                    lineHeight: 1.4
                  }}
                >
                  <CheckCircle2 size={15} color={activeStage.accentColor} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scoped Responsive CSS & Flow Animations */}
      <style>{`
        @keyframes stageElectricFlow {
          0% {
            left: -50%;
            opacity: 0.2;
          }
          40% {
            opacity: 0.9;
          }
          70% {
            opacity: 0.8;
          }
          100% {
            left: 110%;
            opacity: 0.1;
          }
        }

        @keyframes stageElectricFlowActive {
          0% {
            transform: translateX(-100%);
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0.6;
          }
        }

        @media (max-width: 992px) {
          .capability-hologram-tabs-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .capability-bento-breakdown-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 600px) {
          .capability-hologram-tabs-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
};
