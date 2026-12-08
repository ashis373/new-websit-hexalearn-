import React, { useState } from 'react';
import { 
  GraduationCap, 
  Bot, 
  Cpu, 
  Check, 
  ArrowRight, 
  ShieldCheck,
  Code2,
  Lock,
  Sparkles,
  Layers,
  ChevronRight,
  Database,
  Workflow
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface ProprietaryPlatformEngineProps {
  onOpenConsultation: (topic: string) => void;
}

export const ProprietaryPlatformEngine: React.FC<ProprietaryPlatformEngineProps> = ({ onOpenConsultation }) => {
  const [activePlatformIndex, setActivePlatformIndex] = useState(0);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const platforms = [
    {
      id: 'moodle-lms',
      number: '01',
      tag: 'ENTERPRISE LMS PLATFORM',
      name: 'Moodle LMS Solutions',
      subtitle: 'What it solves: High-concurrency enterprise compliance & multi-tenant delivery.',
      description: 'Enterprise-grade Moodle LMS deployments and custom architectures built for organizations requiring custom branding, role-based workflows, and automated compliance tracking without vendor lock-in.',
      icon: GraduationCap,
      accentColor: '#00d2d4',
      specs: [
        'SCORM 1.2/2004 & xAPI (Tin Can) Engine',
        'Enterprise SSO (SAML/OAuth) & HR System Sync',
        'Multi-Tenant Architecture on AWS Cloud'
      ],
      blueprint: {
        coreNode: 'MOODLE LMS ARCHITECTURE',
        layers: [
          { name: 'DELIVERY & TELEMETRY', spec: 'xAPI/SCORM 2004 Streams', tag: 'REAL-TIME' },
          { name: 'ENTERPRISE IDENTITY', spec: 'SAML 2.0/OAuth2/HR System Sync', tag: 'SSO LAYER' },
          { name: 'MULTI-TENANT SCALE', spec: 'AWS Cloud Microservices Cluster', tag: '99.9% SLA' }
        ],
        specIndicators: [
          { label: 'COMPLIANCE', val: 'SCORM 1.2/2004/xAPI' },
          { label: 'ARCHITECTURE', val: 'AWS Cloud Native' },
          { label: 'TENANCY', val: 'Isolated Multi-Tenant' }
        ]
      },
      cta: 'Explore Moodle LMS Architecture'
    },
    {
      id: 'hexa-studio',
      number: '02',
      tag: 'AUTHORING & MODERNIZATION',
      name: 'Hexa Studio',
      subtitle: 'What it solves: Legacy conversion bottlenecks & interactive simulation authoring.',
      description: 'An interactive authoring and conversion suite enabling instructional designers to generate HTML5 widgets, branching scenarios, and 360° simulations rapidly.',
      icon: Code2,
      accentColor: '#004593',
      specs: [
        'Responsive HTML5 Widget Builder',
        'Automated Flash to Responsive Conversion',
        'Built-in WCAG 2.1 AA Accessibility Validation'
      ],
      blueprint: {
        coreNode: 'HEXA STUDIO SUITE',
        layers: [
          { name: 'CONVERSION PIPELINE', spec: 'Flash/Legacy SCORM to HTML5', tag: 'AUTOMATED' },
          { name: 'INTERACTIVE BUILDER', spec: 'Branching & 3D Simulation Nodes', tag: 'HTML5 CANVAS' },
          { name: 'ACCESSIBILITY GOVERNANCE', spec: 'WCAG 2.1 AA Screen Reader Compliance', tag: 'VALIDATED' }
        ],
        specIndicators: [
          { label: 'OUTPUT', val: 'HTML5 · SCORM & xAPI' },
          { label: 'VALIDATION', val: 'WCAG 2.1 AA Automated' },
          { label: 'AUTHORING', val: 'Component Modular LXD' }
        ]
      },
      cta: 'Explore Hexa Studio Tools'
    },
    {
      id: 'enterprise-ai',
      number: '03',
      tag: 'GOVERNED APPLIED AI',
      name: 'Enterprise AI Systems',
      subtitle: 'What it solves: Content velocity without hallucination or compliance risk.',
      description: 'Pragmatic, governed AI integrations focusing on corporate RAG knowledge assistants, curriculum drafting, multi-language localization, and automated regression testing.',
      icon: Bot,
      accentColor: '#ffcd26',
      specs: [
        'RAG Knowledge Assistants & Enterprise Chatbots',
        'AI Curriculum Drafting & Scenario Variations',
        'Human-in-the-Loop Editorial & ISO Governance'
      ],
      blueprint: {
        coreNode: 'GOVERNED ENTERPRISE AI',
        layers: [
          { name: 'KNOWLEDGE RETRIEVAL', spec: 'Internal Vector DB/RAG Pipeline', tag: 'ZERO LEAK' },
          { name: 'AUTHORING ACCELERATION', spec: 'Automated Curriculum & Scenarios', tag: 'CONTROLLED' },
          { name: 'EDITORIAL GOVERNANCE', spec: 'Human-in-the-Loop ISO QA Gates', tag: 'ISO 9001/27001' }
        ],
        specIndicators: [
          { label: 'INTELLIGENCE', val: 'Internal RAG Vector Engine' },
          { label: 'OVERSIGHT', val: 'Human-in-the-Loop QA' },
          { label: 'SECURITY', val: 'Zero Data Retention/ISO' }
        ]
      },
      cta: 'Consult AI Strategy'
    }
  ];

  const activePlatform = platforms[activePlatformIndex];
  const ActiveIcon = activePlatform.icon;

  return (
    <section 
      id="technology-and-innovation" 
      className="section section-dark" 
      style={{ 
        position: 'relative', 
        overflow: 'hidden',
        backgroundColor: '#000c22',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Precision Technical Blueprint Grid Backdrop */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.75,
          pointerEvents: 'none'
        }} 
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark">
            <Cpu size={14} color="var(--brand-cyan-300)" />
            <span>Proprietary IP & engineering depth</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            We engineer the platforms behind modern learning
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            HexaLearn doesn't simply author courseware. We develop scalable LMS architectures, authoring suites, and governed enterprise AI systems with flexible client ownership models.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PROPRIETARY PLATFORM ENGINE STAGE: Restrained Selector + Technical Blueprint */}
        {/* ========================================================================= */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.15fr',
            gap: '2.5rem',
            alignItems: 'stretch',
            marginBottom: '3rem'
          }}
          className="platform-engine-stage-layout"
        >
          {/* LEFT: Restrained Platform Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-inverse-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Engineered technology layers</div>

            {platforms.map((plat, idx) => {
              const isSelected = activePlatformIndex === idx;
              const Icon = plat.icon;

              return (
                <div
                  key={plat.id}
                  onClick={() => setActivePlatformIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePlatformIndex(idx);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  style={{
                    padding: '1.35rem 1.5rem',
                    backgroundColor: isSelected ? 'rgba(0, 23, 56, 0.95)' : 'rgba(255, 255, 255, 0.02)',
                    border: isSelected ? `1.5px solid ${plat.accentColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                    borderLeft: isSelected ? `4px solid ${plat.accentColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    backdropFilter: 'blur(8px)',
                    boxShadow: isSelected ? '0 12px 30px rgba(0, 45, 120, 0.25)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: isSelected ? plat.accentColor : 'rgba(255, 255, 255, 0.4)',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}>
                      {plat.number} · {plat.tag}
                    </span>
                    <Icon size={18} color={isSelected ? plat.accentColor : 'rgba(255, 255, 255, 0.4)'} />
                  </div>

                  <h3 style={{ 
                    fontSize: '1.35rem', 
                    color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.75)', 
                    margin: 0,
                    fontWeight: isSelected ? 700 : 600
                  }}>
                    {plat.name}
                  </h3>

                  <p style={{
                    fontSize: '0.825rem',
                    color: 'var(--text-inverse-muted)',
                    margin: 0,
                    lineHeight: 1.45
                  }}>
                    {plat.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          {/* RIGHT: High-Precision Platform Architecture Blueprint */}
          <div 
            style={{
              backgroundColor: '#001738',
              borderRadius: 'var(--radius-xl)',
              border: '1.5px solid rgba(0, 210, 212, 0.25)',
              padding: 'clamp(2rem, 3.5vw, 2.75rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Top Blueprint Header Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(0, 210, 212, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <ActiveIcon size={20} color={activePlatform.accentColor} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: activePlatform.accentColor, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      ENGINEERED ARCHITECTURE SPECIFICATION
                    </div>
                    <h4 style={{ fontSize: '1.35rem', color: '#ffffff', margin: 0 }}>
                      {activePlatform.name} Architecture
                    </h4>
                  </div>
                </div>

                <div style={{
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  fontSize: '0.725rem',
                  fontWeight: 700,
                  color: 'var(--brand-cyan-300)'
                }}>
                  STATE: ACTIVE
                </div>
              </div>

              <p style={{ fontSize: '0.925rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.55, marginBottom: '1.5rem' }}>
                {activePlatform.description}
              </p>

              {/* Technical Vector Architecture Layers */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
                {activePlatform.blueprint.layers.map((layer, i) => (
                  <div 
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.85rem 1.15rem',
                      backgroundColor: 'rgba(0, 12, 34, 0.65)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid rgba(0, 210, 212, 0.15)',
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: activePlatform.accentColor }}></div>
                      <div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.04em' }}>
                          {layer.name}
                        </span>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)' }}>
                          {layer.spec}
                        </div>
                      </div>
                    </div>
                    <span style={{
                      fontSize: '0.675rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(0, 210, 212, 0.08)',
                      color: activePlatform.accentColor,
                      border: '1px solid rgba(0, 210, 212, 0.2)'
                    }}>
                      {layer.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Spec Indicators Strip */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                padding: '0.85rem 1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '1.5rem'
              }}>
                {activePlatform.blueprint.specIndicators.map((spec, i) => (
                  <div key={i}>
                    <div style={{ fontSize: '0.675rem', fontWeight: 700, color: 'var(--text-inverse-muted)', letterSpacing: '0.05em' }}>
                      {spec.label}
                    </div>
                    <div style={{ fontSize: '0.825rem', fontWeight: 700, color: '#ffffff' }}>
                      {spec.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action Trigger */}
            <div style={{
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', color: 'var(--brand-cyan-300)' }}>
                <ShieldCheck size={16} />
                <span>Enterprise custom ownership models available</span>
              </div>

              <button
                onClick={() => onOpenConsultation(activePlatform.cta)}
                className="btn btn-cyan"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
              >
                <span>{activePlatform.cta}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Quality & Standards Strip */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldCheck size={22} color="var(--brand-cyan-300)" />
            <div>
              <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.95rem' }}>Engineering discipline & certified quality governance</div>
              <div style={{ color: 'var(--text-inverse-muted)', fontSize: '0.8rem' }}>
                {iso9001Fact.display || 'ISO 9001:2015'} Process Control • {iso27001Fact.display || 'ISO/IEC 27001:2022'} Data Security • Automated Regression Testing Suites
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>
            <span>SCORM & xAPI / cmi5</span>
            <span>•</span>
            <span>AWS cloud native</span>
            <span>•</span>
            <span>WCAG 2.1 AA</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .platform-engine-stage-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
};
