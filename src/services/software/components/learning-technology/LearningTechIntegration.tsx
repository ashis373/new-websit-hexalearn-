import React from 'react';
import { Layers } from 'lucide-react';

export const LearningTechIntegration: React.FC = () => {
  const pillars = [
    {
      step: '01',
      title: 'LMS and authoring-tool integration',
      subtitle: 'Seamless tool interoperability',
      description: 'Connect course authoring systems (Articulate Rise/Storyline, Adobe Captivate, Hexa Studio) directly into learning platforms via LTI 1.3 Advantage and automated deployment APIs.',
      specs: ['1EdTech LTI 1.3/Advantage standards', 'Automated SCORM course packaging', 'Direct publishing pipelines into LMS']
    },
    {
      step: '02',
      title: 'SCORM and xAPI workflows',
      subtitle: 'Precision activity tracking',
      description: 'Implement bi-directional data flow supporting SCORM 1.2, SCORM 2004 4th Edition, and xAPI statements, tracking micro-interactions, video seek points, and question retries.',
      specs: ['SCORM 1.2/2004 runtime validation', 'xAPI Actor-Verb-Object statement emit', 'Offline sync and bookmark recovery']
    },
    {
      step: '03',
      title: 'Learner progress and reporting',
      subtitle: 'Real-time telemetry & auditing',
      description: 'Centralize granular learning data into modern Learning Record Stores (LRS) and relational data marts with automated reconciliation against corporate compliance databases.',
      specs: ['Real-time completion webhooks', 'Automated compliance certification sync', 'CSV/JSON/PDF scheduled exports']
    },
    {
      step: '04',
      title: 'Accessible, responsive experiences',
      subtitle: 'Inclusive learning for all devices',
      description: 'Engineered from the ground up for strict WCAG, ADA, and 508 compliance, providing keyboard navigation, screen reader ARIA labels, closed captions, and fluid responsive design.',
      specs: ['WCAG, ADA, and 508 compliance validation', 'Screen reader & NVDA/JAWS tested', 'Cross-browser & mobile responsive layout']
    }
  ];

  return (
    <section
      style={{
        backgroundColor: '#f8fafc',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <div className="container-wide" style={{ maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>ECOSYSTEM INTEGRATION</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem'
            }}
          >
            Connected learning experiences
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            Bridge the gap between authoring tools, LMS platforms, corporate directories, and reporting warehouses through modern EdTech software engineering.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.5rem'
          }}
        >
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                padding: '2rem 1.5rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: '#16a34a',
                      backgroundColor: '#f0fdf4',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '6px'
                    }}
                  >
                    PHASE {pillar.step}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>
                    {pillar.subtitle}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: '#001738',
                    marginBottom: '0.75rem',
                    lineHeight: 1.3
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#64748b',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem'
                  }}
                >
                  {pillar.description}
                </p>
              </div>

              <div
                style={{
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '1rem'
                }}
              >
                {pillar.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.82rem',
                      color: '#475569',
                      marginBottom: '0.4rem'
                    }}
                  >
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#16a34a' }} />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
