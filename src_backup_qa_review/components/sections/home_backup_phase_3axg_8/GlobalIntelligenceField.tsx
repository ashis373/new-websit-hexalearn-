import React, { useState } from 'react';
import { 
  Globe2, 
  MapPin, 
  ArrowRight, 
  Landmark, 
  Activity, 
  GraduationCap, 
  Truck, 
  Car, 
  Zap, 
  Clock, 
  ShieldCheck,
  ChevronRight,
  SunMedium
} from 'lucide-react';
import { GLOBAL_OFFICES } from '../../../data/content';

interface GlobalIntelligenceFieldProps {
  onOpenConsultation: (topic: string) => void;
}

export const GlobalIntelligenceField: React.FC<GlobalIntelligenceFieldProps> = ({ onOpenConsultation }) => {
  const [activeOfficeIndex, setActiveOfficeIndex] = useState<number | null>(null);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);

  const priorityIndustries = [
    { 
      id: 'bfsi',
      name: 'BFSI & Banking', 
      icon: Landmark, 
      focus: 'Regulatory compliance modules, secure digital platforms, and audit workflows.',
      coverage: 'SOX / Basel III Regulatory Standards'
    },
    { 
      id: 'healthcare',
      name: 'Healthcare & Pharma', 
      icon: Activity, 
      focus: 'Clinical protocol simulations, GCP compliance, and WCAG patient portal software.',
      coverage: 'Clinical Protocols · FDA / GCP Validated'
    },
    { 
      id: 'education',
      name: 'Education & EdTech', 
      icon: GraduationCap, 
      focus: 'Curriculum-aligned digital learning, interactive science widgets, and LMS portals.',
      coverage: 'Institutional Platforms · LTI / SCORM'
    },
    { 
      id: 'logistics',
      name: 'Logistics & Supply Chain', 
      icon: Truck, 
      focus: 'High-consequence safety simulations, logistics tracking, and mobile microlearning.',
      coverage: 'Safety Critical · Multi-Modal Fleet'
    },
    { 
      id: 'automotive',
      name: 'Automotive & DMS', 
      icon: Car, 
      focus: 'Dealer management software UI/UX, 3D industrial assembly, and technician training.',
      coverage: 'Dealer Systems · 3D Interactive Sim'
    },
    { 
      id: 'energy',
      name: 'Energy & Utilities', 
      icon: Zap, 
      focus: 'Plant operations 3D animations, OSHA safety training, and compliance tracking.',
      coverage: 'High-Hazard Sites · OSHA Compliance'
    }
  ];

  return (
    <section 
      id="industries-global" 
      className="section" 
      style={{ 
        backgroundColor: '#ffffff', 
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Globe2 size={14} color="var(--brand-blue-600)" />
            <span>Cross-Sector Depth & Global Delivery</span>
          </div>
          <h2 className="section-title">
            Industry experience backed by global delivery
          </h2>
          <p className="section-description">
            HexaLearn brings specialized domain knowledge to complex regulated sectors, engineered at our Indian headquarters and delivered to enterprise clients across global markets.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* PHASE 2R-A REFINED: OPEN EDITORIAL GLOBAL CONSTELLATION (NO BOX REPETITION)*/}
        {/* ========================================================================= */}
        <div 
          style={{
            maxWidth: '1240px',
            margin: '0 auto 2.5rem',
            position: 'relative'
          }}
          className="global-editorial-constellation"
        >
          {/* 1. HORIZONTAL INTERNATIONAL CLIENT DELIVERY CONTINUUM (OPEN ARCHITECTURAL BAR) */}
          <div 
            style={{
              backgroundColor: 'var(--brand-navy-950)',
              borderRadius: 'var(--radius-xl)',
              padding: '1.5rem 2rem',
              marginBottom: '2rem',
              color: '#ffffff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
              boxShadow: '0 15px 35px rgba(0, 12, 34, 0.12)',
              position: 'relative'
            }}
            className="operational-continuum-bar"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'var(--border-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <SunMedium size={18} color="var(--brand-cyan-300)" />
              </div>
              <div>
                <div style={{ 
                  fontSize: '0.8rem', 
                  fontWeight: 800, 
                  color: '#ffffff', 
                  letterSpacing: '0.08em', 
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-heading)'
                }}>
                  INTERNATIONAL CLIENT REACH & DELIVERY EXPERIENCE
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)' }}>
                  Centralized Indian engineering headquarters delivering to enterprise clients across global markets
                </div>
              </div>
            </div>

            {/* Regional Client Experience Indicators */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              {['India (HQ & Delivery)', 'North America', 'Europe', 'Middle East', 'APAC'].map((region, i) => (
                <div
                  key={i}
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: i === 0 ? 'var(--border-accent)' : 'rgba(255, 255, 255, 0.07)',
                    border: `1px solid ${i === 0 ? 'var(--brand-cyan-300)' : 'rgba(255, 255, 255, 0.12)'}`,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: i === 0 ? 'var(--brand-cyan-300)' : '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <MapPin size={12} color={i === 0 ? 'var(--brand-cyan-300)' : 'var(--brand-gold-400)'} />
                  <span>{region}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. OPEN EDITORIAL CROSS-SECTOR FIELD (NO HEAVY OUTER BORDER, CLEAN AIRY CELLS) */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}
            className="open-sector-field"
          >
            {priorityIndustries.map((ind, idx) => {
              const Icon = ind.icon;
              const isHovered = hoveredSector === ind.id;

              return (
                <div
                  key={ind.id}
                  onMouseEnter={() => setHoveredSector(ind.id)}
                  onMouseLeave={() => setHoveredSector(null)}
                  onClick={() => onOpenConsultation(`${ind.name} Industry Solutions`)}
                  style={{
                    padding: '1.65rem',
                    backgroundColor: isHovered ? 'var(--bg-secondary)' : '#ffffff',
                    border: isHovered ? '1px solid var(--brand-blue-600)' : '1px solid var(--border-light)',
                    borderLeft: isHovered ? '4px solid var(--brand-blue-600)' : '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    boxShadow: isHovered ? '0 10px 25px rgba(0, 45, 120, 0.06)' : 'none'
                  }}
                  className="open-sector-card"
                >
                  <div>
                    {/* Header: Icon & Sector Title */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        backgroundColor: isHovered ? 'rgba(0, 69, 147, 0.12)' : 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'background-color 0.2s ease'
                      }}>
                        <Icon size={18} color="var(--brand-blue-600)" />
                      </div>
                      <h3 style={{
                        fontSize: '1.1rem',
                        color: isHovered ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)',
                        margin: 0,
                        fontWeight: 700,
                        lineHeight: 1.3
                      }}>
                        {ind.name}
                      </h3>
                    </div>

                    {/* Domain Focus */}
                    <p style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                      margin: 0
                    }}>
                      {ind.focus}
                    </p>
                  </div>

                  {/* Standard / Regulatory Tag Footer */}
                  <div style={{
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {ind.coverage}
                    </span>
                    <div style={{
                      color: 'var(--brand-blue-600)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.2rem',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}>
                      <span>Consult</span>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3. EDITORIAL PROOF & REACH STRIP (CLEAN OPEN BASELINE) */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem 2rem',
            border: '1px solid var(--border-light)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <ShieldCheck size={20} color="var(--brand-blue-600)" />
              <span style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950)', fontWeight: 600 }}>
                Serving 120+ enterprise organizations across North America, Europe, Middle East, and APAC with disciplined SLA governance.
              </span>
            </div>

            <button
              onClick={() => onOpenConsultation('Global Cross-Sector Consultation')}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.825rem' }}
            >
              <span>Connect with Global Team</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .open-sector-field {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .open-sector-field {
            grid-template-columns: 1fr !important;
          }
          .geo-connector {
            display: none !important;
          }
          .operational-continuum-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
};
