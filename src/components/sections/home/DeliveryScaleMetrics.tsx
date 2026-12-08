import React from 'react';
import { 
  Layers, 
  RefreshCw, 
  Code, 
  Film, 
  Globe, 
  Award, 
  Sparkles 
} from 'lucide-react';
import { SCALE_METRICS } from '../../../data/content';
import { useBusinessFact } from '../../../services/businessFacts';

export const DeliveryScaleMetrics: React.FC = () => {
  const yearsFact = useBusinessFact('company.experience_years');
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers size={24} color="var(--brand-cyan-300)" />;
      case 'RefreshCw': return <RefreshCw size={24} color="var(--brand-cyan-300)" />;
      case 'Code': return <Code size={24} color="var(--brand-cyan-300)" />;
      case 'Film': return <Film size={24} color="var(--brand-cyan-300)" />;
      case 'Globe': return <Globe size={24} color="var(--brand-cyan-300)" />;
      case 'Award': return <Award size={24} color="var(--brand-cyan-300)" />;
      default: return <Sparkles size={24} color="var(--brand-cyan-300)" />;
    }
  };

  return (
    <section 
      style={{
        backgroundColor: 'var(--brand-navy-950)',
        color: '#ffffff',
        padding: 'clamp(3rem, 4.5vw, 4rem) 0',
        position: 'relative',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container-wide">
        {/* Section Title */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2rem' }}>
          <div className="badge-pill dark" style={{ marginBottom: '0.75rem' }}>
            <Award size={14} color="var(--brand-cyan-300)" />
            <span>Verified scale & heritage</span>
          </div>
          <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', marginBottom: '0.5rem' }}>
            Tangible evidence of delivery scale
          </h2>
          <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.98rem' }}>
            These verified production figures represent over {yearsFact.display ? `${yearsFact.display} years` : '15+ years'} of consistent execution, client trust, and engineering performance across international markets.
          </p>
        </div>

        {/* 6 Verified Scale Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '1.25rem'
        }} className="scale-metrics-grid">
          {SCALE_METRICS.map((metric, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.75rem 1.25rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'var(--border-accent)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: 'var(--border-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                {getIcon(metric.icon)}
              </div>

              <div>
                <div style={{
                  fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: 1.1,
                  marginBottom: '0.35rem'
                }}>
                  {metric.value}
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-cyan-300)', marginBottom: '0.35rem' }}>
                  {metric.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)', lineHeight: 1.4 }}>
                  {metric.sublabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1200px) {
          .scale-metrics-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 1.25rem !important; }
        }
        @media (max-width: 640px) {
          .scale-metrics-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
};
