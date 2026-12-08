import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const UiUxTestingProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Establish the baseline',
      desc: 'Gather approved designs, Figma files, breakpoint definitions, component rules, and expected interactions.'
    },
    {
      num: '02',
      title: 'Inspect & compare',
      desc: 'Review implemented views and user journeys across selected browsers, viewports, and rendering engines.'
    },
    {
      num: '03',
      title: 'Document findings',
      desc: 'Capture pixel-level screenshots, token discrepancies, reproduction details, and usability impact ratings.'
    },
    {
      num: '04',
      title: 'Verify improvements',
      desc: 'Recheck corrected interfaces, responsive layouts, and interactive state transitions.'
    }
  ];

  return (
    <section
      style={{
        backgroundColor: '#000c22',
        color: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>EXECUTION METHODOLOGY</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.2,
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
              margin: '0 0 1rem 0'
            }}
          >
            From interface review to actionable findings
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: '#94a3b8',
              lineHeight: 1.65,
              margin: 0,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            A methodical four-phase audit verifying that production experiences reflect approved design standards.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1.5rem'
          }}
        >
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '1.75rem',
                position: 'relative'
              }}
            >
              <div
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: '#00d2d4',
                  letterSpacing: '-0.02em',
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {s.num}
              </div>
              <h3
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  margin: '0 0 0.5rem 0',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: '#94a3b8',
                  lineHeight: 1.6,
                  margin: 0,
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

