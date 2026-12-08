import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Building2, 
  Sparkles, 
  TrendingUp, 
  Layers,
  ShieldCheck,
  Globe2,
  Cpu
} from 'lucide-react';
import { CASE_STUDIES } from '../../../data/content';

interface CaseStudiesProps {
  onOpenConsultation: (studyTitle: string) => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onOpenConsultation }) => {
  return (
    <section id="case-studies" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <CheckCircle2 size={14} color="var(--brand-blue-600)" />
            <span>Proven Enterprise Impact</span>
          </div>
          <h2 className="section-title">
            Proven through real work
          </h2>
          <p className="section-description">
            We partner with global organizations across challenging lifecycles. Here is how our engineering, creative design, and quality assurance produce tangible enterprise results.
          </p>
        </div>

        {/* Restructured Case Study Hierarchy: Featured Enterprise Outcome + Supporting Evidence */}
        <div style={{ marginBottom: '3.5rem' }}>
          {/* 1. Featured Enterprise Outcome (First Case Study Prominently Highlighted) */}
          {CASE_STUDIES.slice(0, 1).map((study) => (
            <div
              key={study.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(2rem, 4vw, 3.25rem)',
                border: '1.5px solid var(--border-light)',
                borderLeft: '5px solid var(--brand-blue-600)',
                boxShadow: '0 15px 35px rgba(0, 45, 120, 0.08)',
                marginBottom: '2rem',
                display: 'grid',
                gridTemplateColumns: '1.1fr 0.9fr',
                gap: '3rem',
                alignItems: 'center'
              }}
              className="featured-case-grid"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--brand-blue-600)',
                    padding: '0.3rem 0.85rem',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    borderRadius: 'var(--radius-full)'
                  }}>
                    Featured Enterprise Case
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <MapPin size={14} />
                    <span>{study.location} • {study.sector}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)', color: 'var(--brand-navy-950)', marginBottom: '1.25rem', lineHeight: 1.25 }}>
                  {study.title}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', borderLeft: '3px solid #ef4444' }}>
                    <div style={{ fontSize: '0.725rem', fontWeight: 700, color: '#b91c1c', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      The Challenge
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      {study.challenge}
                    </p>
                  </div>

                  <div style={{ padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', borderLeft: '3px solid var(--brand-blue-600)' }}>
                    <div style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      The Delivered Solution
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                      {study.solution}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => onOpenConsultation(study.title)}
                    className="btn btn-primary"
                    style={{ padding: '0.75rem 1.65rem', fontSize: '0.925rem' }}
                  >
                    <span>Request Full Case Study</span>
                    <ArrowRight size={16} />
                  </button>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Verified HexaLearn Case Study</span>
                </div>
              </div>

              {/* Right Side Metrics & Capabilities Showcase */}
              <div style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                border: '1px solid var(--border-light)'
              }}>
                <div style={{ fontSize: '0.775rem', fontWeight: 700, color: 'var(--brand-blue-600)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>
                  Measurable Delivery Metrics
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                  {study.metrics.map((metric, i) => (
                    <div 
                      key={i} 
                      style={{ 
                        padding: '1rem 1.25rem', 
                        backgroundColor: '#ffffff', 
                        borderRadius: 'var(--radius-md)', 
                        border: '1px solid rgba(0, 69, 147, 0.1)',
                        boxShadow: '0 4px 12px rgba(0, 40, 100, 0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                    >
                      <CheckCircle2 size={20} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                      <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950)' }}>
                        {metric}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
                  Synchronized Capabilities
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {study.capabilities.map((cap, i) => (
                    <span key={i} style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', backgroundColor: '#ffffff', border: '1px solid var(--border-light)', color: 'var(--brand-navy-900)' }}>
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* 2. Supporting Enterprise Outcomes (Remaining Case Studies in Clean Editorial Row) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.75rem'
          }} className="supporting-cases-grid">
            {CASE_STUDIES.slice(1).map((study) => (
              <div
                key={study.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 15px rgba(0, 20, 60, 0.04)',
                  transition: 'all 0.25s ease'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: 'var(--brand-blue-600)',
                      backgroundColor: 'rgba(0, 69, 147, 0.06)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {study.sector}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{study.location}</span>
                  </div>

                  <h4 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950)', marginBottom: '0.75rem', lineHeight: 1.35 }}>
                    {study.title}
                  </h4>

                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                    {study.solution}
                  </p>

                  <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-blue-600)' }}>
                      {study.metrics[0]}
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-light)' }}>
                  <button
                    onClick={() => onOpenConsultation(study.title)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      color: 'var(--brand-blue-600)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      cursor: 'pointer'
                    }}
                  >
                    <span>View Case Details</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ELEVATED ENTERPRISE TRUST & PROOF LAYER: Open Editorial Composition       */}
        {/* ========================================================================= */}
        <div 
          style={{
            position: 'relative',
            paddingTop: '3rem',
            borderTop: '1px solid var(--border-light)',
            textAlign: 'center'
          }}
          className="trusted-organizations-layer"
        >
          {/* Layer 1: Trust Headline */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--brand-blue-600)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '0.5rem'
            }}>
              <Building2 size={13} />
              <span>Enterprise Delivery Heritage</span>
            </div>
            <h3 style={{
              fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950)',
              letterSpacing: '-0.02em',
              margin: 0
            }}>
              Trusted by organizations worldwide
            </h3>
          </div>

          {/* Layer 2: Organizations with Thin-Line Connective Motif */}
          <div 
            style={{
              position: 'relative',
              maxWidth: '960px',
              margin: '0 auto 2.5rem',
              padding: '1.25rem 0'
            }}
          >
            {/* Subtle SVG Connecting Line Motif (Desktop/Tablet) */}
            <div 
              style={{
                position: 'absolute',
                top: '50%',
                left: '4%',
                right: '4%',
                height: '1px',
                transform: 'translateY(-50%)',
                background: 'linear-gradient(90deg, transparent, rgba(0, 69, 147, 0.15) 15%, var(--border-accent) 50%, rgba(0, 69, 147, 0.15) 85%, transparent)',
                zIndex: 0,
                pointerEvents: 'none'
              }} 
              className="trust-connector-line"
              aria-hidden="true"
            />

            {/* 4 Client Names as Clean Editorial Proof Points */}
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1.5rem',
                alignItems: 'stretch',
                position: 'relative',
                zIndex: 1
              }}
              className="trust-clients-grid"
            >
              {[
                { 
                  name: 'Amazon', 
                  sub: 'Global Cloud & Retail', 
                  icon: Globe2,
                  accentColor: 'var(--brand-cyan-300)' 
                },
                { 
                  name: 'IKEA', 
                  sub: 'Multinational Retail', 
                  icon: Building2,
                  accentColor: 'var(--brand-gold-400)' 
                },
                { 
                  name: 'HCLTech', 
                  sub: 'Enterprise Technology', 
                  icon: Cpu,
                  accentColor: 'var(--brand-blue-600)' 
                },
                { 
                  name: 'Bank of America', 
                  sub: 'Global Financial Services', 
                  icon: ShieldCheck,
                  accentColor: 'var(--brand-cyan-400)' 
                }
              ].map((client, idx) => {
                const IconComponent = client.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '1.25rem 1.25rem 1.35rem',
                      backgroundColor: '#ffffff',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-light)',
                      borderBottom: `3.5px solid ${client.accentColor}`,
                      boxShadow: '0 8px 24px rgba(0, 45, 120, 0.07)',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    className="trust-client-item"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 14px 30px rgba(0, 69, 147, 0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 45, 120, 0.07)';
                    }}
                  >
                    {/* Top Industry Icon Pill */}
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      backgroundColor: `${client.accentColor}18`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '0.75rem'
                    }}>
                      <IconComponent size={18} color={client.accentColor === 'var(--brand-gold-400)' ? '#b45309' : client.accentColor} />
                    </div>

                    <div
                      style={{
                        fontSize: 'clamp(1.15rem, 1.6vw, 1.35rem)',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950)',
                        letterSpacing: '-0.02em',
                        fontFamily: 'var(--font-heading)',
                        marginBottom: '0.2rem'
                      }}
                    >
                      {client.name}
                    </div>

                    <span style={{
                      fontSize: '0.725rem',
                      color: 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {client.sub}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 3: Verified Enterprise Delivery & NDA Proof Statement */}
          <div 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.65rem',
              padding: '0.65rem 1.5rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(0, 69, 147, 0.04)',
              border: '1px solid rgba(0, 69, 147, 0.12)',
              fontSize: '0.825rem',
              color: 'var(--text-secondary)',
              maxWidth: '90%'
            }}
            className="trust-nda-statement"
          >
            <ShieldCheck size={16} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
            <span>
              Enterprise references, testimonials, and verified partner delivery records available upon NDA.
            </span>
          </div>
        </div>

        <style>{`
          @media (max-width: 1024px) {
            .featured-case-grid {
              grid-template-columns: 1fr !important;
              gap: 2rem !important;
            }
            .supporting-cases-grid {
              grid-template-columns: 1fr 1fr !important;
            }
          }
          @media (max-width: 768px) {
            .supporting-cases-grid {
              grid-template-columns: 1fr !important;
            }
            .trust-clients-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              gap: 1rem !important;
            }
            .trust-connector-line {
              display: none !important;
            }
            .trust-nda-statement {
              flex-direction: column;
              text-align: center;
              padding: 0.85rem 1.25rem !important;
            }
          }
          @media (max-width: 480px) {
            .trust-clients-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};
