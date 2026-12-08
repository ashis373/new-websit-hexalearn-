import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface SaasCtaProps {
  onStartProject?: () => void;
}

export const SaasCta: React.FC<SaasCtaProps> = ({ onStartProject }) => {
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
        {/* Practice Topic Eyebrow Pill */}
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
          Have a SaaS product idea or an existing platform to scale?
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
          The right architecture helps you manage customer growth, evolve your product, and avoid technical complexity. Consult directly with our SaaS solution architects to review your technical requirements and plan your architecture.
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
              gap: '0.65rem',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <span>Start a conversation</span>
            <ArrowRight size={16} color="#ffffff" />
          </button>
        </div>
      </div>
    </section>
  );
};
