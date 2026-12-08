import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export const EnterpriseSeoProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Audit',
      desc: 'Assess technical health, search visibility, indexation, and existing performance.',
      deliverable: 'Comprehensive technical crawl report & Core Web Vitals audit'
    },
    {
      num: '02',
      title: 'Identify',
      desc: 'Prioritize technical issues and opportunities based on business impact.',
      deliverable: 'Remediation backlog weighted by organic revenue impact'
    },
    {
      num: '03',
      title: 'Optimize',
      desc: 'Improve site structure, metadata, content signals, and technical implementation.',
      deliverable: 'Schema.org JSON-LD deployment & internal link re-architecture'
    },
    {
      num: '04',
      title: 'Validate',
      desc: 'Review changes, monitor indexation, and evaluate search performance.',
      deliverable: 'Google Search Console verification & live crawl re-inspection'
    },
    {
      num: '05',
      title: 'Improve',
      desc: 'Use ongoing analysis to refine the SEO strategy and identify new opportunities.',
      deliverable: 'Monthly organic performance telemetry & keyword expansion roadmap'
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
      {/* Background Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(103, 200, 74, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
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
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Our enterprise technical SEO process: from audit to optimization
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#94a3b8',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            We turn technical findings and search opportunities into an actionable optimization roadmap.
          </p>
        </div>

        {/* 5 Process Cards Horizontal Pipeline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '1.25rem'
          }}
        >
          {steps.map((s, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '14px',
                padding: '1.75rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.borderColor = '#67C84A';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: '#67C84A',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                  lineHeight: 1,
                  marginBottom: '1rem'
                }}
              >
                {s.num}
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
                {s.title}
              </h3>

              <p
                style={{
                  fontSize: '0.88rem',
                  color: '#94a3b8',
                  lineHeight: 1.55,
                  marginBottom: '1.25rem',
                  flexGrow: 1,
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {s.desc}
              </p>

              <div
                style={{
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingTop: '0.85rem',
                  fontSize: '0.78rem',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <CheckCircle2 size={13} color="#67C84A" />
                <span>{s.deliverable}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

