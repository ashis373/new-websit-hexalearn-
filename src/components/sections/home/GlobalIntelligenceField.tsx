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
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';
import { useBusinessFact } from '../../../services/businessFacts';

interface GlobalIntelligenceFieldProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (route: string) => void;
  contentMode?: ContentMode;
}

export const GlobalIntelligenceField: React.FC<GlobalIntelligenceFieldProps> = ({
  onOpenConsultation,
  onNavigate,
  contentMode = 'balanced'
}) => {
  const [activeOfficeIndex, setActiveOfficeIndex] = useState<number | null>(null);
  const [hoveredSector, setHoveredSector] = useState<string | null>(null);
  const globalContent = HOMEPAGE_CONTENT_MODES[contentMode].global;
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const globalRegionsFact = useBusinessFact('company.global_regions');

  // Parse dynamic regions array or fallback
  const regionsList = globalRegionsFact.value 
    ? String(globalRegionsFact.value).split(',').map(r => r.trim()).filter(Boolean)
    : ['India', 'North America', 'EMEA', 'APAC'];

  const priorityIndustries = [
    {
      id: 'bfsi',
      name: 'Banking & Financial Services (BFSI)',
      icon: Landmark,
      focus: 'Mandatory compliance training, secure digital applications, and audit workflows.',
      coverage: 'SOX/Basel III Regulatory Standards'
    },
    {
      id: 'healthcare',
      name: 'Healthcare & Pharma',
      icon: Activity,
      focus: 'Clinical protocol simulations, standard operating procedure training, and patient portals.',
      coverage: 'Clinical Protocols · FDA/GCP Validated'
    },
    {
      id: 'education',
      name: 'Education & EdTech',
      icon: GraduationCap,
      focus: 'Interactive digital learning, student assessment tools, and LMS portals.',
      coverage: 'Institutional Platforms · LTI/SCORM'
    },
    {
      id: 'logistics',
      name: 'Logistics & Supply Chain',
      icon: Truck,
      focus: 'Safety training simulations, supply chain mobile learning, and onboarding modules.',
      coverage: 'Safety Critical · Multi-Modal Fleet'
    },
    {
      id: 'automotive',
      name: 'Automotive & Manufacturing',
      icon: Car,
      focus: '3D assembly and equipment simulations, technician training, and dealership portals.',
      coverage: 'Dealer Systems · 3D Interactive Sim'
    },
    {
      id: 'energy',
      name: 'Energy & Utilities',
      icon: Zap,
      focus: 'Plant safety training, interactive hazard assessment modules, and compliance tracking.',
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
            <span>{globalContent.badge}</span>
          </div>
          <h2 className="section-title">
            {globalContent.title}
          </h2>
          <p className="section-description">
            {globalContent.description}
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
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)' }}>Synchronized global delivery network engineered to serve enterprise clients worldwide</div>
              </div>
            </div>

            {/* Interconnected International Delivery Footprint */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '0.75rem',
                color: 'rgba(255, 255, 255, 0.6)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}>
                <span style={{ width: '6px', height: '6px', flexShrink: 0, borderRadius: '50%', backgroundColor: 'var(--brand-cyan-300)' }} />
                Global reach:
              </span>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: 'var(--radius-lg, 10px)',
                padding: '0.35rem 0.75rem',
                gap: '0.6rem',
                flexWrap: 'wrap'
              }}>
                {regionsList.map((region, idx) => (
                  <React.Fragment key={region}>
                    {idx > 0 && (
                      <span style={{ color: 'rgba(255, 255, 255, 0.45)', fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, userSelect: 'none' }}>
                        →
                      </span>
                    )}
                    <span style={{ 
                      fontSize: '0.78rem', 
                      fontWeight: idx === 0 ? 700 : 600, 
                      color: idx === 0 ? 'var(--brand-cyan-300)' : '#ffffff', 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      lineHeight: 1 
                    }}>
                      {region}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Subtle Supporting Statement */}
          <div style={{
            textAlign: 'center',
            maxWidth: '900px',
            margin: '0 auto 1.5rem',
            fontSize: '0.92rem',
            color: 'var(--text-secondary, #334155)',
            lineHeight: 1.6
          }}>
            A representative view of the sectors where HexaLearn applies learning, technology, multimedia, and quality engineering to complex enterprise requirements.
          </div>

          {/* 2. OPEN EDITORIAL CROSS-SECTOR FIELD (NO HEAVY OUTER BORDER, CLEAN AIRY CELLS) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              marginBottom: '1.5rem'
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
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    boxShadow: isHovered 
                      ? 'inset 4px 0 0 var(--brand-blue-600), 0 10px 25px rgba(0, 45, 120, 0.06)' 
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

          {/* Secondary CTA: Explore All Industries */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <button
              onClick={() => onNavigate ? onNavigate('/industries') : onOpenConsultation('Explore All Industries')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: 'var(--brand-blue-600, #004593)',
                fontSize: '0.92rem',
                fontWeight: 700,
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--brand-cyan-500, #00b4b8)';
                e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--brand-blue-600, #004593)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span>Explore all industries</span>
              <ArrowRight size={15} />
            </button>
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
                Serving {clientsFact.display || '120+'} enterprise organizations across {globalRegionsFact.display || 'India, North America, EMEA, and APAC'} with disciplined SLA governance.
              </span>
            </div>

            <button
              onClick={() => onOpenConsultation('Global Cross-Sector Consultation')}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.825rem' }}
            >
              <span>Connect to our experts</span>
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
            align-items: center !important;
            text-align: center !important;
            padding: 1.25rem 1rem !important;
            gap: 1rem !important;
          }
          .operational-continuum-bar > div:first-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .global-editorial-constellation > div:last-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            padding: 1.25rem 1rem !important;
            gap: 1rem !important;
          }
          .global-editorial-constellation > div:last-child > div:first-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .global-editorial-constellation > div:last-child .btn {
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
