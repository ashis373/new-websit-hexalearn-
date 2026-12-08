import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const WebAppPerformanceStrip: React.FC = () => {
  const metrics = [
    {
      value: '< 1.5s',
      title: 'Average load time',
      description: 'Lightning-fast performance for better user engagement.',
      valueColor: '#00d2d4'
    },
    {
      value: '10x+',
      title: 'Scalable architecture',
      description: 'Handles growth from thousands to millions of users.',
      valueColor: '#ffffff'
    },
    {
      value: '99.9%',
      title: 'Uptime & availability',
      description: 'Reliable systems for uninterrupted business operations.',
      valueColor: '#ffffff'
    },
    {
      value: '100%',
      title: 'Security focused',
      description: 'Rigorous industry standards and best practices.',
      valueColor: '#67C84A'
    }
  ];

  return (
    <section
      style={{
        backgroundColor: '#001238',
        padding: '4.5rem 1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        color: '#ffffff',
        position: 'relative'
      }}
    >
      <div className="container-wide" style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto',
        boxSizing: 'border-box'
      }}
      >
        <div className="perf-strip-grid">
          <style>{`
            .perf-strip-grid {
              display: grid;
              grid-template-columns: 1fr 2.5fr;
              gap: 3.5rem;
              align-items: center;
            }
            .perf-metrics-container {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 1.75rem;
            }
            .perf-metric-pillar {
              border-left: 1px solid rgba(255, 255, 255, 0.15);
              padding-left: 1.5rem;
            }

            @media (max-width: 1024px) {
              .perf-strip-grid {
                grid-template-columns: 1fr;
                gap: 2.5rem;
              }
              .perf-metrics-container {
                grid-template-columns: repeat(2, 1fr);
                gap: 2rem;
              }
            }

            @media (max-width: 540px) {
              .perf-metrics-container {
                grid-template-columns: 1fr;
                gap: 1.75rem;
              }
              .perf-metric-pillar {
                padding-left: 1rem;
              }
            }
          `}</style>

          {/* Left Heading Column */}
          <div>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem' }}>
              <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
              <span>BUILT FOR ENTERPRISE PRESSURE</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 2.5vw, 2.4rem)',
                fontWeight: 800,
                lineHeight: 1.22,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                margin: 0
              }}
            >
              Performance, scale, and security by design
            </h2>
          </div>

          {/* Right 4 Metric Pillars */}
          <div className="perf-metrics-container">
            {metrics.map((item, idx) => (
              <div key={idx} className="perf-metric-pillar">
                <div
                  style={{
                    fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
                    fontWeight: 900,
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                    color: item.valueColor,
                    marginBottom: '0.5rem'
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: '0.35rem'
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: '0.825rem',
                    color: '#94a3b8',
                    lineHeight: 1.45
                  }}
                >
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
