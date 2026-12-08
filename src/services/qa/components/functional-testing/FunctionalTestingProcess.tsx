import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const FunctionalTestingProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Understand',
      desc: 'Review requirements, workflows, and risk areas.',
      deliverable: 'Requirement ambiguity log & functional test strategy'
    },
    {
      num: '02',
      title: 'Plan',
      desc: 'Define test scenarios, environments, and expected outcomes.',
      deliverable: 'Comprehensive scenario catalog & test environment matrix'
    },
    {
      num: '03',
      title: 'Execute',
      desc: 'Run functional checks and exploratory sessions.',
      deliverable: 'Scripted test runs, boundary fuzzing, and charter logs'
    },
    {
      num: '04',
      title: 'Report & retest',
      desc: 'Document defects, verify fixes, and assess regression risks.',
      deliverable: 'Defect verification audit & final release readiness report'
    }
  ];

  return (
    <section
      style={{
        backgroundColor: '#000c22',
        color: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 1,
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>EXECUTION METHODOLOGY</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              margin: '0 auto 1.25rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            A structured approach to defect discovery
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'rgba(255, 255, 255, 0.78)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '750px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            A repeatable four-phase cycle engineered to catch functional regressions and edge cases before release.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.25rem'
          }}
        >
          {steps.map((st, i) => (
            <div
              key={i}
              style={{
                padding: '2rem 1.5rem',
                borderRadius: '16px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#00d2d4',
                    letterSpacing: '-0.02em',
                    marginBottom: '0.75rem'
                  }}
                >
                  {st.num}
                </div>
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: '0.65rem',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {st.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    lineHeight: 1.55,
                    marginBottom: '1.25rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {st.desc}
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.85rem' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  KEY MILESTONE:
                </div>
                <div style={{ fontSize: '0.82rem', color: '#e2e8f0', lineHeight: 1.4, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                  {st.deliverable}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

