import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface ModernizationCtaProps {
  onStartProject?: () => void;
}

export const ModernizationCta: React.FC<ModernizationCtaProps> = ({ onStartProject }) => {
  return (
    <section
      style={{
        padding: '5rem 1.5rem',
        backgroundColor: '#000c22',
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
        color: '#ffffff',
        textAlign: 'center',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
          <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
          <span>DIRECT PRACTICE ALIGNMENT</span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.18,
            letterSpacing: '-0.025em',
            fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
          }}
        >
          Move your software forward with confidence
        </h2>
        <p
          style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            color: '#94a3b8',
            marginTop: '1.25rem',
            lineHeight: 1.65,
            fontFamily: 'var(--font-sans, "Inter", sans-serif)'
          }}
        >
          Schedule a legacy modernization discovery session. Our principal architects evaluate your codebase, map architectural dependencies, and construct a phased, risk-free transition plan.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '2.5rem',
            flexWrap: 'wrap'
          }}
        >
          <button
            onClick={onStartProject}
            className="btn btn-primary"
            style={{
              padding: '0.85rem 2.25rem',
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: 'var(--radius-full, 9999px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            <span>Start a project</span>
            <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};
