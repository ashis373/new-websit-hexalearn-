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
  Database,
  Workflow,
  Server,
  Zap,
  CheckCircle2,
  FileCode,
  Sliders
} from 'lucide-react';
import { EngineeringDepthGraphic } from '../../ui/EngineeringDepthGraphic';

interface LayeredTechnologyArchitectureProps {
  onOpenConsultation: (topic: string) => void;
}

export const LayeredTechnologyArchitecture: React.FC<LayeredTechnologyArchitectureProps> = ({ onOpenConsultation }) => {
  const [highlightedTier, setHighlightedTier] = useState<number | null>(null);

  const architectureTiers = [
    {
      id: 'ai-tier',
      tierNumber: 'TIER 03',
      name: 'Governed Enterprise AI & Intelligence Layer',
      badge: 'APPLIED AI & RAG',
      accentColor: '#ffcd26',
      role: 'Contextual Knowledge Retrieval & Safe Authoring Velocity',
      description: 'Pragmatic, governed AI integrations focusing on corporate RAG knowledge assistants, curriculum drafting, multi-language localization, and automated regression testing without brand risk or hallucination.',
      capabilities: [
        'Internal Knowledge RAG & Secure Vector DB',
        'AI Curriculum Drafting & Multi-Format Variations',
        'Human-in-the-Loop ISO 9001/27001 QA Gates'
      ],
      standards: ['Zero Data Leakage', 'RAG Telemetry', 'Human-in-the-Loop QA']
    },
    {
      id: 'studio-tier',
      tierNumber: 'TIER 02',
      name: 'Hexa Studio · Interactive Authoring & Conversion Engine',
      badge: 'PROPRIETARY AUTHORING',
      accentColor: 'var(--brand-accent)',
      role: 'High-Velocity Interactive Simulation & Multi-Format Publishing',
      description: 'An interactive authoring and conversion suite enabling instructional designers to generate HTML5 widgets, branching scenarios, and 360° simulations rapidly with automated Flash-to-HTML5 pipelines.',
      capabilities: [
        'Responsive HTML5 Interactive Widget Builder',
        'Automated Flash/SCORM Catalog Modernization',
        'Built-in WCAG 2.1 AA Accessibility Validation'
      ],
      standards: ['HTML5 Canvas', 'Flash Automated Pipeline', 'WCAG 2.1 AA Certified']
    },
    {
      id: 'lms-tier',
      tierNumber: 'TIER 01',
      name: 'Moodle LMS & Enterprise Multi-Tenant Architecture',
      badge: 'ENTERPRISE PLATFORMS',
      accentColor: 'var(--brand-primary)',
      role: 'High-Concurrency Compliance Tracking & Multi-Tenant Cloud Scale',
      description: 'Enterprise-grade Moodle LMS and cloud platform architectures built for organizations requiring custom branding, role-based workflows, and automated compliance tracking with zero vendor lock-in and complete client IP ownership.',
      capabilities: [
        'SCORM 1.2 / 2004 & xAPI (Tin Can) Telemetry Engine',
        'Enterprise SSO (SAML 2.0 / OAuth2) & HRIS Sync',
        'Isolated Multi-Tenant Architecture on AWS Cloud'
      ],
      standards: ['SCORM 1.2/2004/xAPI', 'SAML 2.0 / OAuth2', 'AWS Microservices Cluster']
    }
  ];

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
      {/* Precision Structural Vector Grid (Isometric/Orthogonal Blueprint Aesthetic) */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, var(--border-accent) 1px, transparent 1px), linear-gradient(to bottom, var(--border-accent) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.25,
          pointerEvents: 'none'
        }} 
      />

      {/* Proprietary IP Engineering Schematic / Architecture Trace */}
      <EngineeringDepthGraphic />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark">
            <Cpu size={14} color="var(--brand-cyan-300)" />
            <span>Proprietary IP & Engineering Depth</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            We engineer the platforms behind modern learning
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            HexaLearn doesn't simply author courseware. We develop scalable LMS architectures, authoring suites, and governed enterprise AI systems with flexible client ownership models.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PHASE 2P: MONOLITHIC LAYERED ARCHITECTURE STACK (VERTICAL TECHNOLOGY TIER)*/}
        {/* ========================================================================= */}
        <div 
          style={{
            maxWidth: '1120px',
            margin: '0 auto 3rem',
            position: 'relative'
          }}
          className="layered-tech-stack-container"
        >
          {/* Top Architectural Ingress Banner */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.85rem 1.75rem',
            backgroundColor: 'rgba(0, 23, 56, 0.85)',
            border: '1px solid var(--border-accent)',
            borderTopLeftRadius: 'var(--radius-xl)',
            borderTopRightRadius: 'var(--radius-xl)',
            borderBottom: 'none'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)', boxShadow: '0 0 8px var(--brand-accent)' }}></div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-heading)' }}>
                HEXALEARN INTEGRATED TECHNOLOGY STACK · ARCHITECTURAL SPECIFICATION
              </span>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--brand-cyan-300)', fontWeight: 700, letterSpacing: '0.05em' }}>
              MONOLITHIC SYSTEM VIEW
            </span>
          </div>

          {/* 3 Interlocking Architectural Tiers */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1px',
            backgroundColor: 'var(--border-accent)', // Micro boundary lines between layers
            border: '1px solid var(--border-accent)'
          }}>
            {architectureTiers.map((tier, idx) => {
              const isHovered = highlightedTier === idx;
              return (
                <div
                  key={tier.id}
                  onMouseEnter={() => setHighlightedTier(idx)}
                  onMouseLeave={() => setHighlightedTier(null)}
                  style={{
                    backgroundColor: isHovered ? '#001b44' : '#00122e',
                    padding: 'clamp(1.75rem, 3vw, 2.35rem)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    borderLeft: `5px solid ${tier.accentColor}`,
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    gap: '2.5rem',
                    alignItems: 'center'
                  }}
                  className="tier-grid"
                >
                  {/* Left Tier Column: Identity, Purpose & Capabilities */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        color: tier.accentColor,
                        letterSpacing: '0.1em'
                      }}>
                        {tier.tierNumber}
                      </span>
                      <span style={{
                        fontSize: '0.725rem',
                        fontWeight: 700,
                        color: 'rgba(255, 255, 255, 0.6)',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase'
                      }}>
                        {tier.badge}
                      </span>
                    </div>

                    <h3 style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.55rem)',
                      color: '#ffffff',
                      marginBottom: '0.4rem',
                      lineHeight: 1.25
                    }}>
                      {tier.name}
                    </h3>

                    <div style={{
                      fontSize: '0.85rem',
                      color: tier.accentColor,
                      fontWeight: 600,
                      marginBottom: '0.85rem'
                    }}>
                      {tier.role}
                    </div>

                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-inverse-muted)',
                      lineHeight: 1.55,
                      margin: 0
                    }}>
                      {tier.description}
                    </p>
                  </div>

                  {/* Right Tier Column: Technical Specs & Enterprise Verification */}
                  <div style={{
                    backgroundColor: 'rgba(0, 12, 34, 0.65)',
                    padding: '1.35rem 1.5rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
                        Engineered Capabilities
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {tier.capabilities.map((cap, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', color: '#ffffff' }}>
                            <Check size={13} color={tier.accentColor} style={{ flexShrink: 0 }} />
                            <span>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Standard Badges */}
                    <div style={{
                      paddingTop: '0.75rem',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.4rem'
                    }}>
                      {tier.standards.map((std, i) => (
                        <span 
                          key={i} 
                          style={{
                            fontSize: '0.675rem',
                            fontWeight: 700,
                            padding: '0.2rem 0.55rem',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: 'var(--brand-cyan-300)'
                          }}
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Foundation Layer: Global Infrastructure & ISO Governance */}
          <div style={{
            backgroundColor: 'rgba(0, 18, 46, 0.95)',
            border: '1px solid var(--border-accent)',
            borderTop: 'none',
            borderBottomLeftRadius: 'var(--radius-xl)',
            borderBottomRightRadius: 'var(--radius-xl)',
            padding: '1.35rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <ShieldCheck size={24} color="var(--brand-cyan-300)" />
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff' }}>
                  UNDERLYING ENTERPRISE SECURITY & QUALITY GOVERNANCE
                </div>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-inverse-muted)' }}>
                  ISO 9001:2015 Quality Process Control • ISO 27001:2022 Data Security • Automated Regression Testing Suites
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenConsultation('Comprehensive Platform & AI Architecture Audit')}
              className="btn btn-cyan"
              style={{ padding: '0.65rem 1.45rem', fontSize: '0.85rem' }}
            >
              <span>Explore Platform Architectures</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .tier-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
