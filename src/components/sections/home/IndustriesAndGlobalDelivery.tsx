import React from 'react';
import { 
  Building, 
  Globe2, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Landmark, 
  Activity, 
  GraduationCap, 
  Truck, 
  Car, 
  Zap, 
  ChevronRight 
} from 'lucide-react';
import { GLOBAL_OFFICES } from '../../../data/content';
import { useBusinessFact } from '../../../services/businessFacts';

interface IndustriesAndGlobalDeliveryProps {
  onOpenConsultation: (topic: string) => void;
}

export const IndustriesAndGlobalDelivery: React.FC<IndustriesAndGlobalDeliveryProps> = ({ onOpenConsultation }) => {
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const priorityIndustries = [
    { name: 'Banking & Financial Services (BFSI)', icon: Landmark, focus: 'Regulatory compliance modules, secure digital platforms, and audit workflows.' },
    { name: 'Healthcare & Pharma', icon: Activity, focus: 'Clinical protocol simulations, GCP compliance, and WCAG patient portal software.' },
    { name: 'Education & EdTech', icon: GraduationCap, focus: 'Curriculum-aligned digital learning, interactive science widgets, and LMS portals.' },
    { name: 'Logistics & Supply Chain', icon: Truck, focus: 'High-consequence safety simulations, logistics tracking, and mobile microlearning.' },
    { name: 'Automotive & DMS', icon: Car, focus: 'Dealer management software UI/UX, 3D industrial assembly, and technician training.' },
    { name: 'Energy & Utilities', icon: Zap, focus: 'Plant operations 3D animations, OSHA safety training, and compliance tracking.' }
  ];

  return (
    <section id="industries-global" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Globe2 size={14} color="var(--brand-blue-600)" />
            <span>Cross-sector depth & global delivery</span>
          </div>
          <h2 className="section-title">
            Industry experience backed by global delivery
          </h2>
          <p className="section-description">
            HexaLearn brings specialized domain knowledge to complex regulated sectors, delivered through synchronized engineering and support centers across India, the US, and the UAE.
          </p>
        </div>

        {/* 2-Column Consolidated Experience Matrix */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '2.5rem',
          alignItems: 'stretch',
          marginBottom: '2.5rem'
        }} className="ind-global-grid">
          {/* Left: 6 Priority Industry Verticals */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.25rem',
            border: '1px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950)' }}>Priority industry verticals</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Cross-sector heritage</span>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
                marginBottom: '1.5rem'
              }} className="ind-subgrid">
                {priorityIndustries.map((ind, idx) => {
                  const Icon = ind.icon;
                  return (
                    <div
                      key={idx}
                      onClick={() => onOpenConsultation(ind.name)}
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-md)',
                        padding: '1.15rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-light)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                        <Icon size={18} color="var(--brand-blue-600)" />
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--brand-navy-950)', margin: 0 }}>
                          {ind.name}
                        </h4>
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                        {ind.focus}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Serving {clientsFact.display || '120+'} organizations across 14+ specialized sectors
              </span>
              <button
                onClick={() => onOpenConsultation('Industry Exploration')}
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: 'var(--brand-blue-600)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <span>Explore all industries</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* Right: Global Delivery Network */}
          <div style={{
            backgroundColor: 'var(--brand-navy-950)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.25rem',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-cyan-300)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                <MapPin size={14} />Global hubs & delivery</div>

              <h3 style={{ color: '#ffffff', fontSize: '1.45rem', marginBottom: '0.75rem' }}>Follow-the-sun operations</h3>

              <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Strategic delivery and client centers provide 24/7 project velocity, regional domain alignment, and seamless SLA support.
              </p>

              {/* Verified Locations List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
                {GLOBAL_OFFICES.map((loc, i) => (
                  <div key={i} style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.9rem' }}>
                        {loc.city}, {loc.region}
                      </div>
                      <div style={{ color: 'var(--text-inverse-muted)', fontSize: '0.75rem' }}>
                        {loc.type}
                      </div>
                    </div>
                    {loc.isHQ && (
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--border-accent)', color: '#ffffff' }}>
                        HQ
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <button
                onClick={() => onOpenConsultation('Global Delivery Network')}
                className="btn btn-outline-white"
                style={{ width: '100%', padding: '0.75rem', fontSize: '0.85rem' }}
              >
                <span>Connect to our experts</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .ind-global-grid { grid-template-columns: 1fr !important; }
          .ind-subgrid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
