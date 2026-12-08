import React from 'react';
import { ShieldCheck, Crosshair, SearchCheck, FileCode2, FileBadge, ArrowRight } from 'lucide-react';

export const AccessibilityTestingProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      stage: 'STAGE 01',
      title: 'Define scope',
      desc: 'Agree on representative pages, complex workflows, assistive-tech matrix, and WCAG, ADA, and 508 compliance testing boundaries.',
      icon: Crosshair,
      color: '#00d2d4'
    },
    {
      num: '02',
      stage: 'STAGE 02',
      title: 'Run assessments',
      desc: 'Combine axe-core automated scans with thorough manual keyboard, focus, and screen reader evaluations.',
      icon: SearchCheck,
      color: '#38bdf8'
    },
    {
      num: '03',
      stage: 'STAGE 03',
      title: 'Document barriers',
      desc: 'Record verified accessibility defects, affected DOM elements, violated criteria, and code remediation snippets.',
      icon: FileCode2,
      color: '#f59e0b'
    },
    {
      num: '04',
      stage: 'STAGE 04',
      title: 'Retest fixes',
      desc: 'Validate engineering remediations and prepare formal VPAT/ACR documentation for procurement readiness.',
      icon: FileBadge,
      color: '#10b981'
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
      {/* Background Pipeline Flow Beam on Desktop */}
      <div
        style={{
          position: 'absolute',
          top: '58%',
          left: '8%',
          right: '8%',
          height: '2px',
          background: 'linear-gradient(to right, rgba(0, 210, 212, 0.4), rgba(56, 189, 248, 0.4), rgba(245, 158, 11, 0.4), rgba(16, 185, 129, 0.6))',
          pointerEvents: 'none',
          display: 'none'
        }}
        className="a11y-process-line"
      />

      <style>{`
        @media (min-width: 1024px) {
          .a11y-process-line {
            display: block !important;
          }
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box',
          position: 'relative',
          zIndex: 1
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
            A practical accessibility audit process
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
            A four-stage compliance lifecycle ensuring end-to-end conformance with WCAG, ADA, and 508 compliance standards.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.5rem',
            position: 'relative'
          }}
        >
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '2rem 1.75rem',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.25)'
                }}
              >
                {/* Step Header with Icon and Number Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem'
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: `${s.color}15`,
                      border: `1px solid ${s.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: s.color
                    }}
                  >
                    <Icon size={22} strokeWidth={1.9} />
                  </div>

                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: s.color,
                      backgroundColor: `${s.color}18`,
                      border: `1px solid ${s.color}35`,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      fontFamily: 'monospace',
                      letterSpacing: '0.06em'
                    }}
                  >
                    {s.stage}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    letterSpacing: '-0.02em',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span style={{ color: s.color, opacity: 0.9 }}>{s.num}.</span>
                  <span>{s.title}</span>
                </div>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: '#94a3b8',
                    lineHeight: 1.65,
                    margin: 0,
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {s.desc}
                </p>

                {i < steps.length - 1 && (
                  <div
                    style={{
                      position: 'absolute',
                      right: '-12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: '#021838',
                      border: '1px solid rgba(0, 210, 212, 0.4)',
                      display: 'none',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 3,
                      color: '#00d2d4'
                    }}
                    className="a11y-process-arrow"
                  >
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

