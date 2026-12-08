import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const UatGovernanceProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Plan',
      desc: 'Agree on scope, acceptance criteria, stakeholder responsibilities, and release timelines.'
    },
    {
      num: '02',
      title: 'Validate',
      desc: 'Execute business-led scenarios and record empirical outcomes across user roles.'
    },
    {
      num: '03',
      title: 'Resolve',
      desc: 'Prioritize defects, retest fixes, and review outstanding risk profiles.'
    },
    {
      num: '04',
      title: 'Approve & document',
      desc: 'Capture stakeholder decisions and release evidence against the agreed governance process.'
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
            From business validation to release decision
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
            A four-step traceable pipeline transforming subjective approvals into verified release readiness.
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

