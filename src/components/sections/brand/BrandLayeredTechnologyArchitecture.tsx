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
import { useBusinessFact } from '../../../services/businessFacts';

interface BrandLayeredTechnologyArchitectureProps {
  onOpenConsultation: (topic: string) => void;
}

export const BrandLayeredTechnologyArchitecture: React.FC<BrandLayeredTechnologyArchitectureProps> = ({ onOpenConsultation }) => {
  const [highlightedTier, setHighlightedTier] = useState<number | null>(null);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const architectureTiers = [
    {
      id: 'ai-tier',
      tierNumber: 'TIER 03',
      name: 'Governed Enterprise AI & Intelligence Layer',
      badge: 'APPLIED AI & RAG',
      accentColor: '#49A429', // HexaLearn Green for Governed/Verified AI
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
      accentColor: '#255bc2', // HexaLearn Mid Blue
      role: 'High-Velocity Interactive Simulation & Multi-Format Publishing',
      description: 'An interactive authoring and conversion suite enabling instructional designers to generate HTML5 widgets, branching scenarios, and 360° simulations rapidly with automated Flash-to-HTML5 pipelines.',
      capabilities: [
        'Responsive HTML5 Interactive Widget Builder',
        'Automated Flash/SCORM Catalog Modernization',
        'Built-in WCAG, ADA, and 508 compliance Validation'
      ],
      standards: ['HTML5 Canvas', 'Flash Automated Pipeline', 'WCAG, ADA, and 508 compliance']
    },
    {
      id: 'lms-tier',
      tierNumber: 'TIER 01',
      name: 'Moodle LMS & Enterprise Multi-Tenant Architecture',
      badge: 'ENTERPRISE LMS PLATFORMS',
      accentColor: '#174092', // HexaLearn Primary Blue
      role: 'High-Concurrency Compliance Tracking & Multi-Tenant Cloud Scale',
      description: 'Enterprise-grade Moodle LMS and cloud platform architectures built for organizations requiring custom branding, role-based workflows, and automated compliance tracking with zero vendor lock-in and complete client IP ownership.',
      capabilities: [
        'SCORM 1.2/2004 & xAPI (Tin Can) Telemetry Engine',
        'Enterprise SSO (SAML 2.0/OAuth2) & HR System Sync',
        'Isolated Multi-Tenant Architecture on AWS Cloud'
      ],
      standards: ['SCORM 1.2/2004/xAPI', 'SAML 2.0/OAuth2', 'AWS Microservices Cluster']
    }
  ];

  return (
    <section 
      id="technology-and-innovation" 
      className="section section-dark" 
      style={{ 
        position: 'relative', 
        overflow: 'hidden',
        backgroundColor: '#000c22', // Deep HexaLearn Navy
        borderTop: '1px solid rgba(23, 64, 146, 0.3)',
        borderBottom: '1px solid rgba(23, 64, 146, 0.3)'
      }}
    >
      {/* Precision Structural Vector Grid (Restrained HexaLearn Blue Grid) */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(23, 64, 146, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 64, 146, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.7,
          pointerEvents: 'none'
        }} 
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark" style={{ borderColor: 'rgba(73, 164, 41, 0.4)' }}>
            <Cpu size={14} color="#49A429" />
            <span style={{ color: '#ffffff' }}>Proprietary IP & engineering depth</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            We engineer the platforms behind modern learning
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            HexaLearn doesn't simply author courseware. We develop scalable LMS architectures, authoring suites, and governed enterprise AI systems with flexible client ownership models.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PHASE 2W BRAND LAYERED TECHNOLOGY STACK (#174092 & #49A429 BRAND PALETTE) */}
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
            backgroundColor: '#001738',
            border: '1px solid rgba(23, 64, 146, 0.4)',
            borderTopLeftRadius: 'var(--radius-xl)',
            borderTopRightRadius: 'var(--radius-xl)',
            borderBottom: 'none'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#49A429', boxShadow: '0 0 8px #49A429' }}></div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-heading)' }}>HexaLearn INTEGRATED TECHNOLOGY STACK · ARCHITECTURAL SPECIFICATION</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: '#49A429', fontWeight: 700, letterSpacing: '0.05em' }}>
              PROPRIETARY PLATFORM IP
            </span>
          </div>

          {/* 3 Interlocking Architectural Tiers */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1px',
            backgroundColor: 'rgba(23, 64, 146, 0.3)',
            border: '1px solid rgba(23, 64, 146, 0.4)'
          }}>
            {architectureTiers.map((tier, idx) => {
              const isHovered = highlightedTier === idx;
              return (
                <div
                  key={tier.id}
                  onMouseEnter={() => setHighlightedTier(idx)}
                  onMouseLeave={() => setHighlightedTier(null)}
                  style={{
                    backgroundColor: isHovered ? '#001c48' : '#00122e',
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
                    backgroundColor: 'rgba(0, 12, 34, 0.75)',
                    padding: '1.35rem 1.5rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid rgba(23, 64, 146, 0.3)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>Engineered capabilities</div>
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
                            border: '1px solid rgba(23, 64, 146, 0.4)',
                            color: '#ffffff'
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
            backgroundColor: '#001738',
            border: '1px solid rgba(23, 64, 146, 0.4)',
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
              <ShieldCheck size={24} color="#49A429" />
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff' }}>
                  UNDERLYING ENTERPRISE SECURITY & QUALITY GOVERNANCE
                </div>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-inverse-muted)' }}>
                  {iso9001Fact.display || 'ISO 9001:2015'} Quality Process Control • {iso27001Fact.display || 'ISO/IEC 27001:2022'} Data Security • Automated Regression Testing Suites
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenConsultation('Comprehensive Platform & AI Architecture Audit')}
              className="btn btn-primary"
              style={{ 
                backgroundColor: '#174092',
                borderColor: '#174092',
                padding: '0.65rem 1.45rem', 
                fontSize: '0.85rem' 
              }}
            >
              <span>Explore platform architectures</span>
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
