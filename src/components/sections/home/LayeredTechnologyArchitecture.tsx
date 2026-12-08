import React, { useState } from 'react';
import {
  GraduationCap,
  Bot,
  Cpu,
  Check,
  ArrowRight,
  ShieldCheck,
  Layers,
  Award,
  CheckCircle2
} from 'lucide-react';
import { EngineeringDepthGraphic } from '../../../services/software/components/EngineeringDepthGraphic';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';
import { useBusinessFact } from '../../../services/businessFacts';

interface LayeredTechnologyArchitectureProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (route: string) => void;
  contentMode?: ContentMode;
}

export const LayeredTechnologyArchitecture: React.FC<LayeredTechnologyArchitectureProps> = ({
  onOpenConsultation,
  onNavigate,
  contentMode = 'balanced'
}) => {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const techContent = HOMEPAGE_CONTENT_MODES[contentMode].techArchitecture;
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  // Visual cues and meta for each progressive capability layer
  const layerMeta = [
    {
      step: '01',
      progressionTag: 'Foundation',
      icon: GraduationCap,
      color: 'var(--brand-accent)',
      borderColor: 'rgba(73, 164, 41, 0.35)',
      activeGlow: 'rgba(73, 164, 41, 0.15)',
      elevationLevel: 'Ground Architecture'
    },
    {
      step: '02',
      progressionTag: 'Capability expansion',
      icon: Layers,
      color: 'var(--brand-accent-vibrant, #67C84A)',
      borderColor: 'rgba(103, 200, 74, 0.4)',
      activeGlow: 'rgba(103, 200, 74, 0.15)',
      elevationLevel: 'Midway Expansion'
    },
    {
      step: '03',
      progressionTag: 'Intelligence',
      icon: Cpu,
      color: 'var(--brand-gold-400, #ffcd26)',
      borderColor: 'rgba(255, 205, 38, 0.45)',
      activeGlow: 'rgba(255, 205, 38, 0.15)',
      elevationLevel: 'Advanced Intelligence'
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
      {/* Ambient Radial Energy Accents */}
      <div
        className="ambient-glow-1"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '10%',
          width: '650px',
          height: '650px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent) 0%, rgba(73, 164, 41, 0.18) 45%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />
      <div
        className="ambient-glow-2"
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '5%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Precision Structural Vector Grid */}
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

      {/* Proprietary Architecture Schematic/Trace */}
      <EngineeringDepthGraphic />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header" style={{ maxWidth: '840px', margin: '0 auto 3rem', textAlign: 'center' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem' }}>
            <Cpu size={14} color="var(--brand-accent-vibrant, #67C84A)" />
            <span>Learning technology architecture</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff', textWrap: 'balance' }}>
            {techContent.title}
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)', maxWidth: '780px', margin: '0 auto', textWrap: 'pretty' }}>
            {techContent.description}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PROGRESSIVE TECHNOLOGY CAPABILITY ARCHITECTURE                            */}
        {/* Foundation (01) -> Capability Expansion (02) -> Intelligence (03)        */}
        {/* ========================================================================= */}
        <div
          style={{
            maxWidth: '1160px',
            margin: '0 auto 3.5rem',
            position: 'relative'
          }}
          className="learning-tech-architecture-wrapper"
        >
          {/* Architectural Stage Header & Progression Indicator */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem 1rem',
            padding: '1rem clamp(1rem, 3vw, 1.75rem)',
            backgroundColor: 'rgba(0, 23, 56, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderTopLeftRadius: 'var(--radius-xl)',
            borderTopRightRadius: 'var(--radius-xl)',
            backdropFilter: 'blur(8px)',
            borderBottom: 'none'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{
                width: '8px',
                height: '8px',
                flexShrink: 0,
                borderRadius: '50%',
                backgroundColor: 'var(--brand-accent)',
                boxShadow: '0 0 10px var(--brand-accent)'
              }} />
              <span style={{
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '0.04em',
                fontFamily: 'var(--font-heading)'
              }}>
                Learning technology architecture
              </span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.75rem',
              color: 'var(--brand-accent-vibrant, #67C84A)',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase'
            }}>
              <span>Three layers of technology capability</span>
            </div>
          </div>

          {/* Progressive Stack Layers Container */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)'
          }}>
            {techContent.tiers.map((layer, idx) => {
              const meta = layerMeta[idx] || layerMeta[0];
              const isActive = activeLayer === idx;
              const IconComponent = meta.icon;

              return (
                <div
                  key={layer.id}
                  onMouseEnter={() => setActiveLayer(idx)}
                  onMouseLeave={() => setActiveLayer(null)}
                  style={{
                    backgroundColor: isActive ? '#001b44' : '#00122e',
                    padding: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    borderLeft: `5px solid ${meta.color}`,
                    display: 'grid',
                    gridTemplateColumns: '1.25fr 0.95fr',
                    gap: '2.5rem',
                    alignItems: 'center'
                  }}
                  className="layer-item-grid"
                >
                  {/* Left Column: Identity, Narrative & Progression */}
                  <div>
                    {/* Layer Sequence + Progression Breadcrumb */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.65rem',
                      marginBottom: '0.85rem'
                    }}>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        padding: '0.25rem 0.65rem',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        color: meta.color,
                        letterSpacing: '0.08em',
                        border: `1px solid ${meta.borderColor}`
                      }}>
                        <IconComponent size={13} />
                        <span>{layer.tierNumber} · {layer.name}</span>
                      </div>

                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'rgba(255, 255, 255, 0.55)',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        padding: '0.2rem 0.5rem',
                        background: 'rgba(0, 0, 0, 0.3)',
                        borderRadius: '4px'
                      }}>
                        {meta.progressionTag}
                      </span>
                    </div>

                    {/* Role Heading */}
                    <h3 style={{
                      fontSize: 'clamp(1.3rem, 2vw, 1.65rem)',
                      color: '#ffffff',
                      marginBottom: '0.45rem',
                      lineHeight: 1.25,
                      fontWeight: 800,
                      textWrap: 'balance'
                    }}>
                      {layer.role}
                    </h3>

                    {/* Concise Narrative */}
                    <p style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-inverse-muted)',
                      lineHeight: 1.6,
                      margin: 0,
                      maxWidth: '620px',
                      textWrap: 'pretty'
                    }}>
                      {layer.description}
                    </p>
                  </div>

                  {/* Right Column: Verified Technical Capabilities */}
                  <div style={{
                    backgroundColor: 'rgba(0, 10, 28, 0.75)',
                    padding: '1.4rem 1.6rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.1rem',
                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                  }}>
                    <div>
                      <div style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: 'rgba(255, 255, 255, 0.5)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.09em',
                        marginBottom: '0.75rem'
                      }}>
                        Engineered capabilities
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                        {layer.capabilities.map((cap, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.85rem', color: '#f0f4f8' }}>
                            <Check size={14} color={meta.color} style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span style={{ lineHeight: 1.45 }}>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Standard Badges */}
                    <div style={{
                      paddingTop: '0.85rem',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.45rem'
                    }}>
                      {layer.standards.map((std, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: '0.685rem',
                            fontWeight: 700,
                            padding: '0.22rem 0.6rem',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            color: 'var(--brand-accent-vibrant, #67C84A)'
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

          {/* ========================================================================= */}
          {/* BOTTOM GOVERNANCE STATEMENT (Visually Subordinate Governance Credential)  */}
          {/* ========================================================================= */}
          <div style={{
            backgroundColor: 'rgba(0, 16, 42, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderTop: 'none',
            borderBottomLeftRadius: 'var(--radius-xl)',
            borderBottomRightRadius: 'var(--radius-xl)',
            padding: '1.5rem clamp(1.5rem, 3vw, 2.25rem)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.75rem'
          }}>
            {/* Governance Details Block */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxWidth: '720px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.725rem',
                fontWeight: 800,
                color: 'var(--brand-accent-vibrant, #67C84A)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase'
              }}>
                <ShieldCheck size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>UNDERLYING SECURITY & QUALITY CERTIFICATIONS</span>
              </div>

              {/* 3 ISO & QA Governance Credentials */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1.25rem',
                paddingTop: '0.25rem'
              }}>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff' }}>
                    {iso9001Fact.display || 'ISO 9001:2015'}
                  </div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-inverse-muted)' }}>
                    Quality management
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff' }}>
                    {iso27001Fact.display || 'ISO/IEC 27001:2022'}
                  </div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-inverse-muted)' }}>
                    Information security
                  </div>
                </div>

                {/* <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff' }}>
                    Automated regression testing
                  </div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-inverse-muted)' }}>
                    Engineering quality assurance
                  </div>
                </div> */}
              </div>
            </div>

            {/* CTA to Explore Technology Expertise */}
            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/our-expertise');
                } else {
                  window.location.href = '/our-expertise';
                }
              }}
              className="btn btn-primary"
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '0.875rem',
                whiteSpace: 'nowrap'
              }}
            >
              <span>Explore our technology expertise</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .layer-item-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 640px) {
          .layer-item-grid {
            padding: 1.25rem 1rem !important;
            border-left-width: 4px !important;
          }
          .layer-item-grid > div:last-child {
            padding: 1rem 1.15rem !important;
          }
          .learning-tech-architecture-wrapper > div:last-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            padding: 1.25rem 1rem !important;
            gap: 1.25rem !important;
          }
          .learning-tech-architecture-wrapper > div:last-child > div:first-child {
            align-items: center !important;
            text-align: center !important;
          }
          .learning-tech-architecture-wrapper > div:last-child .btn {
            width: auto !important;
            max-width: fit-content !important;
            padding: 0.55rem 1.15rem !important;
            font-size: 0.82rem !important;
            border-radius: var(--radius-full) !important;
            min-height: 38px !important;
          }
        }
      `}</style>
    </section>
  );
};
