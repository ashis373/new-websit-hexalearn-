import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export interface OutcomeMetricItem {
  value: string;
  label: string;
  context: string;
  clientRef: string;
  badge: string;
  accentColor: string;
}

export const OutcomeSignal: React.FC<{ className?: string }> = ({ className = '' }) => {
  const verifiedMetrics: OutcomeMetricItem[] = [
    {
      value: '300',
      label: 'Courses Converted',
      context: '100% on-time retail courseware conversion with zero instructional distortion.',
      clientRef: 'IKEA Europe Engagement',
      badge: 'Zero Distortion',
      accentColor: '#67C84A'
    },
    {
      value: '7,400+',
      label: 'Modules Modernized',
      context: 'Flash-to-HTML5 educational curriculum modernization across multi-tier standards.',
      clientRef: 'Major Publishing Group',
      badge: 'HTML5 Modern',
      accentColor: '#00d2d4'
    },
    {
      value: '10,000+',
      label: 'Personnel Trained',
      context: 'Multi-modal logistics simulation suite across 24 international freight hubs.',
      clientRef: 'Global Logistics Enterprise',
      badge: '24 Global Hubs',
      accentColor: '#38bdf8'
    },
    {
      value: '99.9%',
      label: 'System SLA Uptime',
      context: 'High-concurrency healthcare platform with sub-400ms page transitions.',
      clientRef: 'Digital Health Provider',
      badge: 'Sub-400ms SLA',
      accentColor: '#ffcd26'
    }
  ];

  return (
    <div
      className={`outcome-signal-section-wrapper ${className}`}
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        padding: '1.75rem 2rem',
        boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)'
      }}
    >
      {/* Compact Header Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid #f1f5f9'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              color: 'var(--brand-primary, #3E8F2A)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            VERIFIED OUTCOME BENCHMARKS
          </div>
          <span style={{ color: '#cbd5e1' }}>•</span>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, margin: 0 }}>
            Measurable impact, verified in production
          </h3>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--brand-primary, #3E8F2A)',
            backgroundColor: 'rgba(62, 143, 42, 0.08)',
            padding: '0.3rem 0.75rem',
            borderRadius: '9999px',
            border: '1px solid rgba(62, 143, 42, 0.2)'
          }}
        >
          <ShieldCheck size={14} />
          <span>PRODUCTION AUDITED</span>
        </div>
      </div>

      {/* 4-Card Compact Metric Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.25rem',
          marginTop: '1.35rem'
        }}
        className="outcome-metrics-grid"
      >
        {verifiedMetrics.map((item, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '12px',
              padding: '1.25rem 1.35rem',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 18, 56, 0.06)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.backgroundColor = '#f8fafc';
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Top Micro-Accent Bar */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: `linear-gradient(90deg, ${item.accentColor}, var(--brand-primary, #3E8F2A))`
              }}
            />

            <div>
              {/* Value and Badge Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <div
                  style={{
                    fontSize: '1.9rem',
                    fontWeight: 900,
                    color: 'var(--brand-navy-950, #001238)',
                    lineHeight: 1,
                    letterSpacing: '-0.03em'
                  }}
                >
                  {item.value}
                </div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-900, #0f172a)',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px'
                  }}
                >
                  {item.badge}
                </span>
              </div>

              {/* Metric Label */}
              <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', marginBottom: '0.35rem' }}>
                {item.label}
              </div>

              {/* Context Summary */}
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.45, margin: 0 }}>
                {item.context}
              </p>
            </div>

            {/* Bottom Client Reference */}
            <div
              style={{
                marginTop: '1rem',
                paddingTop: '0.65rem',
                borderTop: '1px solid #e2e8f0',
                fontSize: '0.72rem',
                color: 'var(--brand-primary, #3E8F2A)',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <CheckCircle2 size={12} color="var(--brand-primary, #3E8F2A)" />
              <span>{item.clientRef}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
