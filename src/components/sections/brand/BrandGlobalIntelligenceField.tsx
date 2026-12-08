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
import { useBusinessFact } from '../../../services/businessFacts';

interface BrandGlobalIntelligenceFieldProps {
  onOpenConsultation: (topic: string) => void;
}

export const BrandGlobalIntelligenceField: React.FC<BrandGlobalIntelligenceFieldProps> = ({ onOpenConsultation }) => {
  const [activeOfficeIndex, setActiveOfficeIndex] = useState<number | null>(null);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);
  const clientsFact = useBusinessFact('company.enterprise_clients');

  const priorityIndustries = [
    { 
      id: 'bfsi',
      name: 'Banking & Financial Services (BFSI)', 
      icon: Landmark, 
      focus: 'Regulatory compliance modules, secure digital platforms, and audit workflows.',
      coverage: 'SOX/Basel III Regulatory Standards'
    },
    { 
      id: 'healthcare',
      name: 'Healthcare & Pharma', 
      icon: Activity, 
      focus: 'Clinical protocol simulations, GCP compliance, and WCAG patient portal software.',
      coverage: 'Clinical Protocols · FDA/GCP Validated'
    },
    { 
      id: 'education',
      name: 'Education & EdTech', 
      icon: GraduationCap, 
      focus: 'Curriculum-aligned digital learning, interactive science widgets, and LMS portals.',
      coverage: 'Institutional Platforms · LTI/SCORM'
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
            <Globe2 size={14} color="#174092" />
            <span>Cross-sector depth & global delivery</span>
          </div>
          <h2 className="section-title">
            Industry experience backed by global delivery
          </h2>
          <p className="section-description">
            HexaLearn brings specialized domain expertise to complex regulated sectors, delivered through synchronized engineering and support centers across India, the US, and the UAE.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* BRAND REFINED GLOBAL CONSTELLATION (#174092 BLUE & #49A429 GREEN PALETTE) */}
        {/* ========================================================================= */}
        <div 
          style={{
            maxWidth: '1240px',
            margin: '0 auto 2.5rem',
            position: 'relative'
          }}
          className="global-editorial-constellation"
        >
          {/* 1. HORIZONTAL FOLLOW-THE-SUN OPERATIONAL CONTINUUM */}
          <div 
            style={{
              backgroundColor: '#00122e', // HexaLearn Deep Navy
              borderRadius: 'var(--radius-xl)',
              padding: '1.5rem 2rem',
              marginBottom: '2rem',
              color: '#ffffff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
              borderBottom: '2px solid #49A429',
              boxShadow: '0 15px 35px rgba(23, 64, 146, 0.1)',
              position: 'relative'
            }}
            className="operational-continuum-bar"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'rgba(23, 64, 146, 0.5)',
                border: '1px solid rgba(73, 164, 41, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <SunMedium size={18} color="#49A429" />
              </div>
              <div>
                <div style={{ 
                  fontSize: '0.8rem', 
                  fontWeight: 800, 
                  color: '#ffffff', 
                  letterSpacing: '0.08em', 
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-heading)'
                }}>Follow-the-sun GLOBAL DELIVERY NETWORK</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)' }}>
                  Synchronized development, instructional design & 24/7 SLA governance across 3 continents
                </div>
              </div>
            </div>

            {/* Geographic Office Sequence with Time-Zone Conduits */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              {GLOBAL_OFFICES.map((loc, i) => {
                const isHovered = activeOfficeIndex === i;
                return (
                  <React.Fragment key={i}>
                    <div
                      onMouseEnter={() => setActiveOfficeIndex(i)}
                      onMouseLeave={() => setActiveOfficeIndex(null)}
                      style={{
                        padding: '0.4rem 0.85rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: isHovered ? 'rgba(73, 164, 41, 0.2)' : 'rgba(255, 255, 255, 0.07)',
                        border: `1px solid ${isHovered ? '#49A429' : 'rgba(255, 255, 255, 0.12)'}`,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: isHovered ? '#49A429' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        transition: 'all 0.2s ease',
                        cursor: 'default'
                      }}
                    >
                      <MapPin size={12} color={loc.isHQ ? '#49A429' : '#ffffff'} />
                      <span>{loc.city}</span>
                      <span style={{ fontSize: '0.675rem', color: 'var(--text-inverse-muted)' }}>({loc.region})</span>
                      {loc.isHQ && (
                        <span style={{
                          fontSize: '0.6rem',
                          fontWeight: 800,
                          backgroundColor: '#49A429',
                          color: '#ffffff',
                          padding: '0.05rem 0.35rem',
                          borderRadius: '3px',
                          marginLeft: '0.2rem'
                        }}>
                          HQ
                        </span>
                      )}
                    </div>
                    {i < GLOBAL_OFFICES.length - 1 && (
                      <span style={{ color: 'rgba(73, 164, 41, 0.5)', fontSize: '0.75rem', fontWeight: 800 }} className="geo-connector">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* 2. OPEN EDITORIAL CROSS-SECTOR FIELD */}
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
                    border: isHovered ? '1px solid #174092' : '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    boxShadow: isHovered 
                      ? 'inset 4px 0 0 #174092, 0 10px 25px rgba(23, 64, 146, 0.06)' 
                      : 'inset 0 0 0 transparent, none'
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
                        backgroundColor: isHovered ? 'rgba(23, 64, 146, 0.12)' : 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'background-color 0.2s ease'
                      }}>
                        <Icon size={18} color="#174092" />
                      </div>
                      <h3 style={{
                        fontSize: '1.1rem',
                        color: isHovered ? '#174092' : 'var(--brand-navy-950)',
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

                  {/* Standard/Regulatory Tag Footer */}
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
                      color: '#174092',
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

          {/* 3. EDITORIAL PROOF & REACH STRIP */}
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
              <ShieldCheck size={20} color="#49A429" />
              <span style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950)', fontWeight: 600 }}>
                Serving {clientsFact.display || '120+'} enterprise organizations across 14+ specialized sectors with seamless follow-the-sun SLA governance.
              </span>
            </div>

            <button
              onClick={() => onOpenConsultation('Global Cross-Sector Consultation')}
              className="btn btn-primary"
              style={{
                backgroundColor: '#174092',
                borderColor: '#174092',
                padding: '0.55rem 1.25rem', 
                fontSize: '0.825rem' 
              }}
            >
              <span>Connect with global team</span>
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
