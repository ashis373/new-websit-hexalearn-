import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface CustomSoftwareCtaProps {
  onStartProject?: () => void;
}

export const CustomSoftwareCta: React.FC<CustomSoftwareCtaProps> = ({ onStartProject }) => {
  return (
    <section
      id="custom-software-cta"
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

        <h2 style={{
          fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.18,
          letterSpacing: '-0.025em',
          fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
        }}>
          Ready to build software tailored to your enterprise?
        </h2>
        <p style={{
          fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
          color: '#94a3b8',
          marginTop: '1.25rem',
          lineHeight: 1.65,
          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
        }}>
          Consult directly with our solution architects to review your technical requirements, estimate timelines, and plan your architecture.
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
              fontSize: '15.2px',
              fontWeight: 700,
              padding: '0.85rem 2rem',
              borderRadius: 'var(--radius-full, 9999px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            <span>Start a project</span>
            <ArrowRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};
