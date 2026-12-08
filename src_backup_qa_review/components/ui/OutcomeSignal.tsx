import React from 'react';
import { CheckCircle2, TrendingUp } from 'lucide-react';

export interface OutcomeMetricItem {
  value: string;
  label: string;
  context: string;
  clientRef?: string;
}

export const OutcomeSignal: React.FC<{ className?: string }> = ({ className = '' }) => {
  // Only authentic metrics derived from verified CASE_STUDIES_EXTENDED_DATA
  const verifiedMetrics: OutcomeMetricItem[] = [
    {
      value: '300',
      label: 'Courses Converted',
      context: '100% on-time retail courseware conversion with zero instructional distortion.',
      clientRef: 'IKEA Europe Engagement'
    },
    {
      value: '7,400+',
      label: 'Modules Modernized',
      context: 'Expansive legacy Flash-to-HTML5 educational curriculum modernization.',
      clientRef: 'Major Educational Publishing Group'
    },
    {
      value: '10,000+',
      label: 'Personnel Trained',
      context: 'Multi-modal logistics simulation suite across 24 international freight hubs.',
      clientRef: 'Global Logistics Enterprise'
    },
    {
      value: '99.9%',
      label: 'System SLA Uptime',
      context: 'High-concurrency clinical healthcare platform with sub-400ms page transitions.',
      clientRef: 'Digital Health Solutions Provider'
    }
  ];

  return (
    <div
      className={`outcome-signal-section-wrapper ${className}`}
      style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        padding: '2.75rem 2.5rem',
        boxShadow: '0 15px 35px rgba(0, 18, 56, 0.04)'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          paddingBottom: '1.25rem'
        }}
      >
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            VERIFIED OUTCOME BENCHMARKS
          </div>
          <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, margin: 0 }}>
            Measurable impact, verified in production.
          </h3>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          <CheckCircle2 size={16} color="var(--brand-primary, #49A429)" />
          <span>Derived strictly from active enterprise deliveries</span>
        </div>
      </div>

      {/* Horizontal Connected 4-Column Metrics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.75rem',
          position: 'relative'
        }}
        className="outcome-metrics-grid"
      >
        {verifiedMetrics.map((item, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: 'var(--radius-lg, 12px)',
              padding: '1.75rem 1.5rem',
              border: '1px solid var(--border-light, #e2e8f0)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 'clamp(2.2rem, 3.2vw, 2.75rem)',
                  fontWeight: 900,
                  color: 'var(--brand-navy-950, #001238)',
                  lineHeight: 1,
                  letterSpacing: '-0.03em',
                  marginBottom: '0.5rem'
                }}
              >
                {item.value}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', marginBottom: '0.5rem' }}>
                {item.label}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                {item.context}
              </p>
            </div>

            <div style={{ marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light, #e2e8f0)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {item.clientRef}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
