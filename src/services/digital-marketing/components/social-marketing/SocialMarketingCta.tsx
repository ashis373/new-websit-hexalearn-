import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface SocialMarketingCtaProps {
  onStartProject?: () => void;
}

export const SocialMarketingCta: React.FC<SocialMarketingCtaProps> = ({ onStartProject }) => {
  return (
    <section
      style={{
        padding: 'clamp(4rem, 6vw, 5.5rem) 1.5rem',
        backgroundColor: '#000c22',
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
        color: '#ffffff',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div className="badge-pill dark" style={{ display: 'inline-flex', margin: '0 auto 1.25rem' }}>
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
          Make every digital interaction count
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
          Build a more consistent and engaging digital presence with a strategy that reflects your brand and business objectives.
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
            <span>Discuss your social strategy</span>
            <ArrowRight size={16} color="#ffffff" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};

